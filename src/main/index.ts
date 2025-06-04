import { app, shell, BrowserWindow, ipcMain, session } from 'electron'
import { join } from 'path'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'
import icon from '../../resources/icon.png?asset'
import {
  BookData,
  getBooks,
  initDb,
  removeBook,
  upsertBook,
  UpdateSettingPayload,
  updateSetting,
  getSetting,
  SettingName
} from './database'

function createWindow(): void {
  const mainWindow = new BrowserWindow({
    width: 900,
    height: 670,
    show: false,
    autoHideMenuBar: true,
    ...(process.platform === 'linux' ? { icon } : {}),
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false
    }
  })

  mainWindow.on('ready-to-show', () => {
    mainWindow.show()
  })

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

app.whenReady().then(async () => {
  initDb()
  electronApp.setAppUserModelId('com.electron')

  // Modify CSP headers safely for production
  if (!is.dev) {
    session.defaultSession.webRequest.onHeadersReceived((details, callback) => {
      const csp = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src * data:; connect-src 'self' https://openlibrary.org https://archive.org https://*.archive.org file:;";
      callback({
        responseHeaders: {
          ...details.responseHeaders,
          'Content-Security-Policy': [csp]
        }
      })
    })
  }

  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })

  ipcMain.on('ping', () => console.log('pong'))

  ipcMain.handle('get-books', () => getBooks())

  ipcMain.handle('upsert-book', (_, book: BookData) =>
    upsertBook(
      book.key,
      book.title,
      book.author_name,
      book.cover_edition,
      book.status,
      book.favorite,
      book.rated,
      book.review,
      book.custom
    )
  )

  ipcMain.handle('remove-book', (_, bookKey: string) => removeBook(bookKey))

  ipcMain.handle('update-setting', (_, payload: UpdateSettingPayload) =>
    updateSetting(payload)
  )

  ipcMain.handle('get-setting', (_, payload: SettingName) =>
    getSetting(payload)
  )

  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})