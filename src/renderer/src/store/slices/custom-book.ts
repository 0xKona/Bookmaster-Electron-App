import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { loadBooks } from "./library";
import { BookData } from "@renderer/types/book";


export interface CustomBookState {
    open: boolean;
    newBookData: BookData;
    error: null | string;
    loading: boolean;
}

const initialState: CustomBookState = {
    open: false,
    newBookData: {
        key: undefined,
        title: "",
        author_name: "",
        cover_edition: "",
        status: "UNREAD",
        favorite: false,
        rated: null,
        review: ""
    },
    error: null,
    loading: false
};

const submitNewCustomBook = createAsyncThunk(
    'customBook/addBook',
    async (book: BookData, { dispatch, rejectWithValue }) => {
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

const customBookSlice = createSlice({
    name: "CUSTOM_BOOKS",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
       // Add Book
               builder.addCase(submitNewCustomBook.pending, (state) => {
                   state.error = null;
               });
               builder.addCase(submitNewCustomBook.fulfilled, (state) => {
                   state.loading = false;
                   state.error = null;
               });
               builder.addCase(submitNewCustomBook.rejected, (state, action) => {
                   state.loading = false;
                   state.error = action.payload as string || "Error adding book";
               });
    }
});

export const { } = customBookSlice.actions;
export default customBookSlice.reducer;