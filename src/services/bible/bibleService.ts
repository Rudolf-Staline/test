import type { Translation, BookContent } from '@/types';

class BibleService {
  private cache: Map<string, any> = new Map();

  async getTranslationIndex(translationId: string): Promise<Translation | null> {
    const cacheKey = `index_${translationId}`;
    if (this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey);
    }

    try {
      const response = await fetch(`/bibles/${translationId}/index.json`);
      if (!response.ok) throw new Error('Translation not found');

      const data: Translation = await response.json();
      this.cache.set(cacheKey, data);
      return data;
    } catch (e) {
      console.error(`Error loading index for ${translationId}`, e);
      return null;
    }
  }

  async getBookContent(translationId: string, bookId: string): Promise<BookContent | null> {
    const cacheKey = `book_${translationId}_${bookId}`;
    if (this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey);
    }

    try {
      const response = await fetch(`/bibles/${translationId}/${bookId}.json`);
      if (!response.ok) throw new Error('Book not found');

      const data: BookContent = await response.json();
      this.cache.set(cacheKey, data);
      return data;
    } catch (e) {
      console.error(`Error loading book ${bookId} for ${translationId}`, e);
      return null;
    }
  }
}

export const bibleService = new BibleService();
