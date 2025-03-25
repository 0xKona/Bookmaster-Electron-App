import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type NavOptionType = 'search' | 'library' | 'read' | 'bad' | 'favorites';

export interface NavState {
    currentNav: NavOptionType;
}

const initialState: NavState = {
    currentNav: 'library'
}

export const navSlice = createSlice({
    name: 'Nav',
    initialState,
    reducers: {
        setNav(state, action: PayloadAction<NavOptionType>) {
            state.currentNav = action.payload
        }
    }
});

export const { setNav } = navSlice.actions;
export default navSlice.reducer;