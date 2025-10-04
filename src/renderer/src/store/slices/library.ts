import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'
import { BookData } from '@renderer/types/book'
import { FetchedBookData } from './search'
import ApiController from '@renderer/api/controller'

export interface LibraryState {
  loading: boolean
  books: BookData[]
  error: null | string
}

const initialState: LibraryState = {
  loading: false,
  books: [],
  error: null
}

export const refreshBookImage = createAsyncThunk<BookData, BookData>(
  'book/refreshBook',
  async (book: BookData, { dispatch, rejectWithValue }) => {
    console.log('Refresh Book Thunk Started')
    try {
      if (!book.key) {
        throw new Error('No Book Key!')
      }
      const fetchedBookData: FetchedBookData = await ApiController.fetchBookByKey(book.key)
      const updatedBook = { ...book }

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const anyFetched: any = fetchedBookData as any
      const coverEdition =
        anyFetched.cover_edition ||
        anyFetched.cover_edition_key ||
        (Array.isArray(anyFetched.edition_key) && anyFetched.edition_key[0]) ||
        (Array.isArray(anyFetched.covers) && anyFetched.covers[0]
          ? String(anyFetched.covers[0])
          : null)

      if (coverEdition) {
        // BookImage expects an OLID (edition OLID) in cover_edition
        updatedBook.cover_edition = coverEdition
      }

      // dispatch the updateBook thunk so it runs through redux and wait for it
      await dispatch(updateBook(updatedBook))
      return updatedBook
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Something went wrong'
      return rejectWithValue(errorMessage)
    }
  }
)

export const addNewBook = createAsyncThunk(
  'books/addBook',
  async (book: FetchedBookData, { dispatch, rejectWithValue }) => {
    try {
      const bookData: BookData = {
        key: book.key,
        title: book.title,
        author_name: book.author_name,
        cover_edition: book.cover_edition,
        status: 'UNREAD',
        favorite: false,
        rated: null,
        review: ''
      }

      await window.api.upsertBook(bookData)
      dispatch(loadBooks())
    } catch {
      rejectWithValue(`Error adding ${book.title}`)
    }
  }
)

export const updateBook = createAsyncThunk(
  'books/updateBook',
  async (book: BookData, { dispatch, rejectWithValue }) => {
    try {
      await window.api.upsertBook(book)
      dispatch(loadBooks())
    } catch {
      rejectWithValue(`Error adding ${book.title}`)
    }
  }
)

export const loadBooks = createAsyncThunk<BookData[]>(
  'books/loadBooks',
  async (_, { rejectWithValue }) => {
    try {
      const books: BookData[] = await window.api.getBooks()
      return books
    } catch {
      return rejectWithValue('Failed to load library')
    }
  }
)

export const removeBook = createAsyncThunk(
  'books/removeBook',
  async (bookKey: string, { dispatch, rejectWithValue }) => {
    try {
      await window.api.removeBook(bookKey)
      dispatch(loadBooks())
    } catch {
      rejectWithValue(`Error removing book`)
    }
  }
)

const librarySlice = createSlice({
  name: 'Library',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    // Remove Book
    builder.addCase(removeBook.pending, (state) => {
      state.loading = true
      state.error = null
    })
    builder.addCase(removeBook.fulfilled, (state) => {
      state.loading = false
    })
    builder.addCase(removeBook.rejected, (state, action) => {
      state.loading = false
      state.error = (action.payload as string) || 'Error removing book'
    })
    // Add Book
    builder.addCase(addNewBook.pending, (state) => {
      state.loading = true
      state.error = null
    })
    builder.addCase(addNewBook.fulfilled, (state) => {
      state.loading = false
      state.error = null
    })
    builder.addCase(addNewBook.rejected, (state, action) => {
      state.loading = false
      state.error = (action.payload as string) || 'Error adding book'
    })
    // Load books
    builder.addCase(loadBooks.pending, (state) => {
      state.loading = true
      state.error = null
    })
    builder.addCase(loadBooks.fulfilled, (state, action: PayloadAction<BookData[]>) => {
      state.loading = false
      state.books = action.payload
    })
    builder.addCase(loadBooks.rejected, (state, action) => {
      state.loading = false
      state.error = (action.payload as string) || 'Error loading books'
    })
    // Update Book
    builder.addCase(updateBook.pending, (state) => {
      state.loading = true
      state.error = null
    })
    builder.addCase(updateBook.fulfilled, (state) => {
      state.loading = false
      state.error = null

      loadBooks()
    })
    builder.addCase(updateBook.rejected, (state, action) => {
      state.loading = false
      state.error = (action.payload as string) || 'Error updating book'
    })
    // Refresh Book Image
    builder.addCase(refreshBookImage.pending, (state) => {
      state.loading = true
      state.error = null
    })
    builder.addCase(refreshBookImage.fulfilled, (state) => {
      state.loading = false
      state.error = null
    })
    builder.addCase(refreshBookImage.rejected, (state, action) => {
      state.loading = false
      state.error = (action.payload as string) || 'Error updating book'
    })
  }
})

// eslint-disable-next-line no-empty-pattern
export const {} = librarySlice.actions
export default librarySlice.reducer
