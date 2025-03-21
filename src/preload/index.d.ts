import { ElectronAPI } from '@electron-toolkit/preload'

export interface Api {
  getBooks: () => Promise<{ id: number; title: string; author: string }[]>;
  addBook: (title: string, author: string) => Promise<void>;
}

declare global {
  interface Window {
    electron: ElectronAPI
    api: Api
  }
}
