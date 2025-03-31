import { configureStore } from '@reduxjs/toolkit';
import searchReducer from './slices/search';
import navReducer from './slices/nav';
import libraryReducer from './slices/library';
import settingsReducer from './slices/settings';

export const store = configureStore({
  reducer: {
    search: searchReducer,
    nav: navReducer,
    library: libraryReducer,
    settings: settingsReducer
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;