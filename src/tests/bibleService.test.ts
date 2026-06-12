import { describe, it, expect, vi, beforeEach } from 'vitest';
import { bibleService } from '@/services/bible/bibleService';
import { db } from '@/services/storage/db';

// Mock fetch globally
globalThis.fetch = vi.fn();

describe('Bible Service', () => {
  beforeEach(async () => {
    await db.bibleCache.clear();
    vi.resetAllMocks();
  });

  it('should fetch and cache translation index', async () => {
    const mockIndex = {
      translationId: 'test',
      name: 'Test Bible',
      books: []
    };

    (globalThis.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => mockIndex
    });

    // 1. Fetch from network
    const index1 = await bibleService.getTranslationIndex('test');
    expect(index1).toEqual(mockIndex);
    expect(globalThis.fetch).toHaveBeenCalledTimes(1);
    expect(globalThis.fetch).toHaveBeenCalledWith('/bibles/test/index.json');

    // 2. Fetch from IndexedDB cache
    const index2 = await bibleService.getTranslationIndex('test');
    expect(index2).toEqual(mockIndex);
    // Fetch should NOT be called again
    expect(globalThis.fetch).toHaveBeenCalledTimes(1);
  });

  it('should fetch and cache book content', async () => {
    const mockContent = {
      bookId: 'gen',
      chapters: []
    };

    (globalThis.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => mockContent
    });

    // 1. Fetch from network
    const content1 = await bibleService.getBookContent('test', 'gen');
    expect(content1).toEqual(mockContent);
    expect(globalThis.fetch).toHaveBeenCalledTimes(1);
    expect(globalThis.fetch).toHaveBeenCalledWith('/bibles/test/gen.json');

    // 2. Fetch from IndexedDB cache
    const content2 = await bibleService.getBookContent('test', 'gen');
    expect(content2).toEqual(mockContent);
    // Fetch should NOT be called again
    expect(globalThis.fetch).toHaveBeenCalledTimes(1);
  });
});
