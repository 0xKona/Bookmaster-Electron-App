import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit'
import openLibraryApiHeaders from '@renderer/constants/ol-api-header'

export interface FetchedBookData {
  author_name: string
  title: string
  cover_edition: string
  key: string
}

export interface SearchState {
  searchQuery: string
  loading: boolean
  error: string | null
  books: FetchedBookData[]
}

const initialState: SearchState = {
  searchQuery: '',
  loading: false,
  error: null,
  books: []
}

export const fetchBooks = createAsyncThunk<
  FetchedBookData[] // Return type
>('books/fetchBooks', async (_, { rejectWithValue, getState }) => {
  try {
    const state = getState()
    const {
      search: { searchQuery }
    } = state as any
    console.log('Search Query: ', searchQuery)
    const response = await fetch(`https://openlibrary.org/search.json?q=${searchQuery}`, {
      headers: openLibraryApiHeaders
    })
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`)
    }

    const json = await response.json()

    const books: FetchedBookData[] = json.docs.map((doc: any) => ({
      author_name: doc.author_name?.[0] || 'Unknown Author',
      title: doc.title,
      cover_edition: doc.cover_edition_key || doc.edition_key?.[0] || '',
      key: doc.key
    }))

    return books
  } catch (error: any) {
    return rejectWithValue(error.message || 'Something went wrong')
  }
})

export const searchSlice = createSlice({
  name: 'Search',
  initialState,
  reducers: {
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload
    }
  },
  extraReducers: (builder) => {
    builder.addCase(fetchBooks.pending, (state) => {
      state.loading = true
      state.error = null
    })
    builder.addCase(fetchBooks.fulfilled, (state, action: PayloadAction<FetchedBookData[]>) => {
      state.loading = false
      state.books = action.payload
    })
    builder.addCase(fetchBooks.rejected, (state, action) => {
      state.loading = false
      state.error = (action.payload as string) || 'Something went wrong'
    })
  }
})

export const { setSearchQuery } = searchSlice.actions
export default searchSlice.reducer
