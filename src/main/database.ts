import fs from 'fs';
import Database from 'better-sqlite3';
import path from 'path';
import { app } from 'electron';
import crypto from 'crypto';

const dbDir = path.join(app.getPath('userData'), 'bookmaster');
const dbPath = path.join(dbDir, 'bookmaster.db');

// Ensure directory exists
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

const db = new Database(dbPath);

type BookStatus = "UNREAD" | "READ" | "BAD";

type BookRating = boolean | null;

export interface BookData {
    key: string | undefined;
    title: string;
    author_name: string;
    cover_edition: string;
    status: BookStatus;
    favorite: boolean;
    rated: BookRating;
    review: string;
    custom?: boolean;
}


type SettingName = 'sort_by'; // Add more as needed
interface UpdateSettingPayload {
  settingName: SettingName;
  settingValue: any;
}
interface Setting {
  key: SettingName;
  value: any;
}

const handleSettingsInitialization = () => {
  // Step 1: Ensure settings table exists
  db.prepare(`
    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT
    )
  `).run();

  // Step 2: Define all default settings (add new keys here over time)
  const defaultSettings = [
    { key: 'sort_by', value: 'title' },
    // Add more as needed
  ];

  // Step 3: Insert any missing settings (does NOT overwrite existing ones)
  const insert = db.prepare(`
    INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)
  `);

  const insertMany = db.transaction((settings) => {
    for (const setting of settings) {
      insert.run(setting.key, setting.value);
    }
  });

  insertMany(defaultSettings);
  console.log("Settings table checked/initialized.");
};

// Initialize the database
const initDb = () => {
    db.prepare(`
        CREATE TABLE IF NOT EXISTS books (
            key TEXT PRIMARY KEY,
            title TEXT NOT NULL,
            author_name TEXT NOT NULL,
            cover_edition TEXT,
            status TEXT NOT NULL CHECK(status IN ('UNREAD', 'READ', 'BAD')),
            favorite BOOLEAN NOT NULL CHECK(favorite IN (0, 1)),
            rated BOOLEAN,
            review TEXT
        )
    `).run();

    // Add 'custom' column if it doesn't exist
    const columnCheck = db.prepare(`
      PRAGMA table_info(books)
    `).all();
    const hasCustomColumn = columnCheck.some(col => col.name === 'custom');
    if (!hasCustomColumn) {
      db.prepare(`ALTER TABLE books ADD COLUMN custom BOOLEAN DEFAULT 0`).run();
      db.prepare(`UPDATE books SET custom = 0`).run();
      console.log("Added 'custom' column to books table and initialized to false.");
    }

    handleSettingsInitialization();
};

const updateSetting = (payload: UpdateSettingPayload) => {
  console.log("[DATABASE]: Request to update setting: ", payload)
  db.prepare(`
    INSERT INTO settings (key, value)
    VALUES (?, ?)
    ON CONFLICT(key) DO UPDATE SET value = excluded.value;
  `).run(payload.settingName, payload.settingValue);
};

const getSetting = (key: SettingName): any => {
  console.log("[DATABASE]: Request to get setting: ", key);
  const row = db.prepare('SELECT key, value FROM settings WHERE key = ?').get(key);
  console.log("Row: ", row)
  const result: Setting = {key: row?.key ?? null, value: row?.value ?? null}
  console.log("[DATABASE]: Get Setting Result: ", result)
  return result;
};

// Function to fetch all books
const getBooks = () => {
  return db.prepare('SELECT * FROM books').all();
};

/**
 * Adds a book or updates it if a book with the same key exists
 * @param key 
 * @param title 
 * @param author_name 
 * @param cover_edition 
 * @param status 
 * @param favorite 
 * @param rated 
 * @param review 
 * @returns 
 */
const upsertBook = (
  key: string | undefined,
  title: string,
  author_name: string,
  cover_edition: string | null = null,
  status: BookStatus = 'UNREAD',
  favorite: boolean = false,
  rated: BookRating = null,
  review: string = '',
  custom: boolean = false
) => {
  if (!key || key == undefined) {
    key = crypto.randomUUID();
  }

  return db
    .prepare(`
      INSERT INTO books (
        key,
        title,
        author_name,
        cover_edition,
        status,
        favorite,
        rated,
        review,
        custom
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(key) DO UPDATE SET
        title = excluded.title,
        author_name = excluded.author_name,
        cover_edition = excluded.cover_edition,
        status = excluded.status,
        favorite = excluded.favorite,
        rated = excluded.rated,
        review = excluded.review,
        custom = excluded.custom
    `)
    .run(
      key,
      title,
      author_name,
      cover_edition,
      status,
      favorite ? 1 : 0,
      rated,
      review,
      custom ? 1 : 0,
    );
};

const removeBook = (bookKey: string) => {
  return db.prepare(`
    DELETE FROM books WHERE key=?;  
  `).run(bookKey,)
}

export { initDb, getBooks, upsertBook, removeBook, updateSetting, getSetting };
export type { SettingName, UpdateSettingPayload }