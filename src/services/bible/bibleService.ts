import type { Translation, BookContent } from '@/types';
import { db } from '../storage/db';

class BibleService {
  async getTranslationIndex(translationId: string): Promise<Translation | null> {
    const cacheKey = `index_${translationId}`;
    try {
      const cached = await db.bibleCache.get(cacheKey);
      if (cached) return cached.data as Translation;
    } catch {
      // Ignore cache read errors
    }

    try {
      const response = await fetch(`/bibles/${translationId}/index.json`);
      if (!response.ok) throw new Error('Translation not found');

      const data: Translation = await response.json();

      try {
        await db.bibleCache.put({ id: cacheKey, data });
      } catch {
        // Ignore cache write errors
      }

      return data;
    } catch {
      console.error(`Error loading index for ${translationId}`);
      return null;
    }
  }

  async getBookContent(translationId: string, bookId: string): Promise<BookContent | null> {
    const cacheKey = `book_${translationId}_${bookId}`;
    try {
      const cached = await db.bibleCache.get(cacheKey);
      if (cached) return cached.data as BookContent;
    } catch {
       // Ignore
    }

    try {
      const response = await fetch(`/bibles/${translationId}/${bookId}.json`);
      if (!response.ok) throw new Error('Book not found');

      const data: BookContent = await response.json();

      try {
        await db.bibleCache.put({ id: cacheKey, data });
      } catch {
         // Ignore
      }

      return data;
    } catch {
      console.error(`Error loading book ${bookId} for ${translationId}`);
      return null;
    }
  }
}

export const bibleService = new BibleService();
