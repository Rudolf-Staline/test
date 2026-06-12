import Dexie, { type Table } from 'dexie';
import type { Favorite, Note, Highlight, ReadingHistoryItem, ReadingPlanProgress, UserSettings } from '@/types';

export class AppDatabase extends Dexie {
  favorites!: Table<Favorite, string>;
  notes!: Table<Note, string>;
  highlights!: Table<Highlight, string>;
  history!: Table<ReadingHistoryItem, string>;
  planProgress!: Table<ReadingPlanProgress, string>;
  settings!: Table<UserSettings, string>;
  bibleCache!: Table<{ id: string, data: any }, string>;

  constructor() {
    super('OmedScriptureDB');
    this.version(2).stores({
      favorites: 'id, reference.bookId, createdAt',
      notes: 'id, reference.bookId, createdAt, updatedAt',
      highlights: 'id, reference.bookId, color, createdAt',
      history: 'id, reference.bookId, viewedAt',
      planProgress: 'planId, lastReadAt',
      settings: '++id',
      bibleCache: 'id'
    });
  }
}

export const db = new AppDatabase();
