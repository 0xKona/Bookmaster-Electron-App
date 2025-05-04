import { contextBridge, ipcRenderer } from 'electron';
import { electronAPI } from '@electron-toolkit/preload';
import { BookData, SettingName, UpdateSettingPayload } from '../main/database';

// Custom APIs for renderer
const api = {
  getBooks: () => ipcRenderer.invoke('get-books'),
  upsertBook: (book: BookData) => ipcRenderer.invoke('upsert-book', book),
  removeBook: (bookKey: string) => ipcRenderer.invoke('remove-book', bookKey),
  updateSetting: (payload: UpdateSettingPayload) => ipcRenderer.invoke('update-setting', payload),
  getSetting: (payload: SettingName) => ipcRenderer.invoke('get-setting', payload),
};

// Use `contextBridge` APIs to expose Electron APIs to
// renderer only if context isolation is enabled, otherwise
// just add to the DOM global.
if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electron', electronAPI);
    contextBridge.exposeInMainWorld('api', api);
  } catch (error) {
    console.error(error);
  }
} else {
  // @ts-ignore (define in dts)
  window.electron = electronAPI;
  // @ts-ignore (define in dts)
  window.api = api;
}