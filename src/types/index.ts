export interface Translation {
  translationId: string;
  name: string;
  language: string;
  license: string;
  books: BibleBook[];
}

export interface BibleBook {
  id: string;
  name: string;
  abbreviation: string;
  testament: 'old' | 'new';
  chapterCount: number;
  order: number;
}

export interface BibleChapter {
  number: number;
  verses: BibleVerse[];
}

export interface BibleVerse {
  number: number;
  text: string;
}

export interface BookContent {
  bookId: string;
  chapters: BibleChapter[];
}

export interface VerseReference {
  translationId: string;
  bookId: string;
  chapter: number;
  verse: number;
}

export interface Favorite {
  id: string;
  reference: VerseReference;
  text: string;
  tags?: string[];
  createdAt: number;
}

export interface Note {
  id: string;
  reference: VerseReference;
  text: string; // Markdown supported
  createdAt: number;
  updatedAt: number;
}

export interface Highlight {
  id: string;
  reference: VerseReference;
  color: string;
  createdAt: number;
}

export interface ReadingHistoryItem {
  id: string;
  reference: VerseReference;
  viewedAt: number;
}

export interface ReadingPlan {
  id: string;
  name: string;
  description: string;
  durationDays: number;
  days: {
    dayNumber: number;
    references: VerseReference[];
  }[];
}

export interface ReadingPlanProgress {
  planId: string;
  completedDays: number[];
  startedAt: number;
  lastReadAt: number;
}

export interface UserSettings {
  theme: 'light' | 'dark' | 'sepia';
  fontSize: 'small' | 'medium' | 'large' | 'xlarge';
  defaultTranslation: string;
  language: string;
  immersiveMode: boolean;
  onboardingCompleted: boolean;
}

export interface SyncEntity {
  id: string;
  entityType: 'favorite' | 'note' | 'highlight' | 'history' | 'planProgress' | 'settings';
  data: any;
  createdAt: number;
  updatedAt: number;
  deletedAt?: number;
  syncStatus: 'synced' | 'pending' | 'conflict' | 'deleted';
}

export interface ImportExportPayload {
  version: number;
  exportedAt: number;
  favorites: Favorite[];
  notes: Note[];
  highlights: Highlight[];
  history: ReadingHistoryItem[];
  planProgress: ReadingPlanProgress[];
  settings: UserSettings;
}
