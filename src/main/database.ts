import fs from 'fs';
import Database from 'better-sqlite3';
import path from 'path';
import { app } from 'electron';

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
    key: string;
    title: string;
    author_name: string;
    cover_edition: string;
    status: BookStatus;
    favorite: boolean;
    rated: BookRating;
    review: string;
}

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
    key: string,
    title: string,
    author_name: string,
    cover_edition: string | null = null,
    status: BookStatus = 'UNREAD',
    favorite: boolean = false,
    rated: BookRating = null,
    review: string = ''
  ) => {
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
          review
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(key) DO UPDATE SET
          title = excluded.title,
          author_name = excluded.author_name,
          cover_edition = excluded.cover_edition,
          status = excluded.status,
          favorite = excluded.favorite,
          rated = excluded.rated,
          review = excluded.review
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
      );
  };

const removeBook = (bookKey: string) => {
  return db.prepare(`
    DELETE FROM books WHERE key=?;  
  `).run(bookKey,)
}

export { initDb, getBooks, upsertBook, removeBook };