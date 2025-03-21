import Database from 'better-sqlite3';
import path from 'path';
import { app } from 'electron';

const dbPath = path.join(app.getPath('appData'), 'bookmaster/bookmaster.db');
const db = new Database(dbPath);

// Initialize the database
const initDb = () => {
  db.prepare(`
    CREATE TABLE IF NOT EXISTS books (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      author TEXT NOT NULL
    )
  `).run();
};

// Function to fetch all books
const getBooks = () => {
  return db.prepare('SELECT * FROM books').all();
};

// Function to add a book
const addBook = (title: string, author: string) => {
  return db
    .prepare('INSERT INTO books (title, author) VALUES (?, ?)')
    .run(title, author);
};

export { initDb, getBooks, addBook };