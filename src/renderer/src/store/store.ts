import { configureStore } from '@reduxjs/toolkit';
import searchReducer from './slices/search';
import navReducer from './slices/nav'

export const store = configureStore({
  reducer: {
    search: searchReducer,
    nav: navReducer
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;