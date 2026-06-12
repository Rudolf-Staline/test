import { describe, it, expect, beforeEach } from 'vitest';
import { db } from '@/services/storage/db';
import { storageService } from '@/services/storage/storageService';

describe('Storage Service', () => {
  beforeEach(async () => {
    await db.favorites.clear();
    await db.notes.clear();
    await db.highlights.clear();
    await db.history.clear();
    await db.planProgress.clear();
  });

  it('should export and import data correctly', async () => {
    // 1. Add some data
    await db.favorites.add({
      id: 'test-fav',
      reference: { translationId: 'lsg', bookId: 'gen', chapter: 1, verse: 1 },
      text: 'Test verse',
      createdAt: 1000
    });

    await db.notes.add({
      id: 'test-note',
      reference: { translationId: 'lsg', bookId: 'gen', chapter: 1, verse: 2 },
      text: 'Test note',
      createdAt: 1000,
      updatedAt: 1000
    });

    // 2. Export
    const exported = await storageService.exportData();
    expect(exported.version).toBe(1);
    expect(exported.favorites).toHaveLength(1);
    expect(exported.notes).toHaveLength(1);
    expect(exported.favorites[0].id).toBe('test-fav');

    // 3. Clear DB to simulate fresh install
    await db.favorites.clear();
    await db.notes.clear();

    expect(await db.favorites.count()).toBe(0);

    // 4. Import
    await storageService.importData(exported);

    // 5. Verify
    const importedFavs = await db.favorites.toArray();
    const importedNotes = await db.notes.toArray();

    expect(importedFavs).toHaveLength(1);
    expect(importedFavs[0].text).toBe('Test verse');
    expect(importedNotes).toHaveLength(1);
  });

  it('should clear all user data', async () => {
    await db.favorites.add({
      id: 'test-fav',
      reference: { translationId: 'lsg', bookId: 'gen', chapter: 1, verse: 1 },
      text: 'Test verse',
      createdAt: 1000
    });

    expect(await db.favorites.count()).toBe(1);

    await storageService.clearAllData();

    expect(await db.favorites.count()).toBe(0);
  });
});
