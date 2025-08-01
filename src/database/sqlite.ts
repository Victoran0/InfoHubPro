import { enablePromise, openDatabase, SQLiteDatabase } from 'react-native-sqlite-storage';
import { Category, Entry } from './types';

enablePromise(true);

const DATABASE_NAME = 'infohub-pro.db';

export const getDBConnection = async () => {
  return openDatabase({ name: DATABASE_NAME, location: 'default' });
};

export const createTables = async (db: SQLiteDatabase) => {
  const categoryTableQuery = `
    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT,
      icon TEXT,
      color TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now', 'localtime'))
    );`;

  const entryTableQuery = `
    CREATE TABLE IF NOT EXISTS entries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      category_id INTEGER,
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      tags TEXT,
      priority TEXT CHECK(priority IN ('low', 'medium', 'high')) NOT NULL DEFAULT 'medium',
      created_at TEXT NOT NULL DEFAULT (datetime('now', 'localtime')),
      sync_status TEXT NOT NULL DEFAULT 'pending',
      FOREIGN KEY (category_id) REFERENCES categories (id) ON DELETE CASCADE
    );`;

  await db.executeSql(categoryTableQuery);
  await db.executeSql(entryTableQuery);
};

// --- Category CRUD ---
export const getCategories = async (db: SQLiteDatabase): Promise<Category[]> => {
  const results = await db.executeSql('SELECT * FROM categories ORDER BY created_at DESC');
  return results[0].rows.raw();
};

export const addCategory = async (db: SQLiteDatabase, category: Omit<Category, 'id' | 'created_at'>) => {
  const query = 'INSERT INTO categories (name, description, icon, color) VALUES (?, ?, ?, ?)';
  await db.executeSql(query, [category.name, category.description, category.icon, category.color]);
};

// --- Entry CRUD ---
export const getEntriesForCategory = async (db: SQLiteDatabase, categoryId: number): Promise<Entry[]> => {
  const results = await db.executeSql('SELECT * FROM entries WHERE category_id = ? ORDER BY created_at DESC', [categoryId]);
  return results[0].rows.raw();
};

export const addEntry = async (db: SQLiteDatabase, entry: Omit<Entry, 'id' | 'created_at' | 'sync_status'>) => {
  const query = 'INSERT INTO entries (category_id, title, content, tags, priority) VALUES (?, ?, ?, ?, ?)';
  await db.executeSql(query, [entry.category_id, entry.title, entry.content, entry.tags, entry.priority]);
};

export const updateEntry = async (db: SQLiteDatabase, entry: Entry) => {
    const query = 'UPDATE entries SET title = ?, content = ?, tags = ?, priority = ?, sync_status = "pending" WHERE id = ?';
    await db.executeSql(query, [entry.title, entry.content, entry.tags, entry.priority, entry.id]);
};