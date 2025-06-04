import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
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

export const submitNewCustomBook = createAsyncThunk(
    'customBook/addBook',
    async (book: BookData, { dispatch, rejectWithValue }) => {
        try {
            await window.api.upsertBook(book);
            dispatch(loadBooks())
        } catch (error: any) {
            rejectWithValue(`Error adding ${book.title}`)
        }
    }
);

const customBookSlice = createSlice({
    name: "CUSTOM_BOOKS",
    initialState,
    reducers: {
        openAddCustomBook(state) {
            state.open = true;
        },
        closeAddCustomBook(state) {
            state.open = false;
        }
    },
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

export const { openAddCustomBook, closeAddCustomBook } = customBookSlice.actions;
export default customBookSlice.reducer;