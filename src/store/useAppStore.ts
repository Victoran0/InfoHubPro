import { create } from 'zustand';
import { SQLiteDatabase } from 'react-native-sqlite-storage';
import { Category, Entry } from '../database/types';
import * as db from '../database/sqlite';

interface AppState {
  db: SQLiteDatabase | null;
  categories: Category[];
  entries: Entry[];
  isLoading: boolean;
  initDatabase: () => Promise<void>;
  fetchCategories: () => Promise<void>;
  addNewCategory: (category: Omit<Category, 'id' | 'created_at'>) => Promise<void>;
  fetchEntries: (categoryId: number) => Promise<void>;
  addNewEntry: (entry: Omit<Entry, 'id' | 'created_at' | 'sync_status'>) => Promise<void>;
}

export const useAppStore = create<AppState>((set, get) => ({
  db: null,
  categories: [],
  entries: [],
  isLoading: false,

  initDatabase: async () => {
    try {
      const database = await db.getDBConnection();
      await db.createTables(database);
      set({ db: database });
    } catch (error) {
      console.error("Database initialization failed:", error);
    }
  },

  fetchCategories: async () => {
    const { db } = get();
    if (!db) return;
    set({ isLoading: true });
    const categories = await db.getCategories(db);
    set({ categories, isLoading: false });
  },

  addNewCategory: async (category) => {
    const { db, fetchCategories } = get();
    if (!db) return;
    await db.addCategory(db, category);
    await fetchCategories(); // Refresh the list
  },

  fetchEntries: async (categoryId) => {
    const { db } = get();
    if (!db) return;
    set({ isLoading: true });
    const entries = await db.getEntriesForCategory(db, categoryId);
    set({ entries, isLoading: false });
  },

  addNewEntry: async (entry) => {
    const { db, fetchEntries } = get();
    if (!db) return;
    await db.addEntry(db, entry);
    await fetchEntries(entry.category_id); // Refresh the list
  },
}));