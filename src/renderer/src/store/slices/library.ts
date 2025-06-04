import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { BookData } from "@renderer/types/book";
import { FetchedBookData } from "./search";

export interface LibraryState {
    loading: boolean;
    books: BookData[];
    error: null | string;
}

const initialState: LibraryState = {
    loading: false,
    books: [],
    error: null
}

export const addNewBook = createAsyncThunk(
    'books/addBook',
    async (book: FetchedBookData, { dispatch, rejectWithValue }) => {
        try {
            const bookData: BookData = {
                key: book.key,
                title: book.title,
                author_name: book.author_name,
                cover_edition: book.cover_edition,
                status: "UNREAD",
                favorite: false,
                rated: null,
                review: ""
            }

            await window.api.upsertBook(bookData);
            dispatch(loadBooks())
        } catch (error: any) {
            rejectWithValue(`Error adding ${book.title}`)
        }
    }
);

export const updateBook = createAsyncThunk(
    'books/updateBook',
    async (book: BookData, { dispatch, rejectWithValue }) => {
        try {
            await window.api.upsertBook(book);
            dispatch(loadBooks())
        } catch (error: any) {
            rejectWithValue(`Error adding ${book.title}`)
        }
    }
);

export const loadBooks = createAsyncThunk<BookData[]>(
    'books/loadBooks',
    async (_, { rejectWithValue }) => {
        try {
            const books: BookData[] = await window.api.getBooks();
            for (let book of books) {
                console.log(`BOOK NAME: ${book.title}, KEY: ${book.key}`)
            }
            return books;
        } catch (error: any) {
            return rejectWithValue("Failed to load library")
        }
    }
);

export const removeBook = createAsyncThunk(
    'books/removeBook',
    async (bookKey: string, { dispatch, rejectWithValue }) => {
        try {
            await window.api.removeBook(bookKey);
            dispatch(loadBooks())
        } catch (error: any) {
            rejectWithValue(`Error removing book`)
        }
    }
)

const librarySlice = createSlice({
    name: "Library",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        // Remove Book
        builder.addCase(removeBook.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        builder.addCase(removeBook.fulfilled, (state) => {
            state.loading = false;
        });
        builder.addCase(removeBook.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string || "Error removing book"
        })
        // Add Book
        builder.addCase(addNewBook.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        builder.addCase(addNewBook.fulfilled, (state) => {
            state.loading = false;
            state.error = null;
        });
        builder.addCase(addNewBook.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string || "Error adding book";
        });
        // Load books
        builder.addCase(loadBooks.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        builder.addCase(loadBooks.fulfilled, (state, action: PayloadAction<BookData[]>) => {
            state.loading = false;
            state.books = action.payload;
        });
        builder.addCase(loadBooks.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string || "Error loading books"
        });
        // Update Book
        builder.addCase(updateBook.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        builder.addCase(updateBook.fulfilled, (state) => {
            state.loading = false;
            state.error = null;

            loadBooks();
        });
        builder.addCase(updateBook.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string || "Error updating book";
        });
    },
});

export const { } = librarySlice.actions;
export default librarySlice.reducer;