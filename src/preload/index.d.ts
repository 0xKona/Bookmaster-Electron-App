import { ElectronAPI } from '@electron-toolkit/preload'
import { BookData } from '@renderer/types/book';

export interface Api {
  getBooks: () => Promise<BookData[]>;
  upsertBook: (book: BookData) => Promise<void>;
  removeBook: (bookKey: string) => Promise<void>;
}

declare global {
  interface Window {
    electron: ElectronAPI
    api: Api
  }
}
