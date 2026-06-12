import { db } from './db';
import type { UserSettings, ImportExportPayload } from '@/types';

const defaultSettings: UserSettings = {
  theme: 'light',
  fontSize: 'medium',
  defaultTranslation: 'lsg',
  language: 'fr',
  immersiveMode: false,
  onboardingCompleted: false,
};

export const storageService = {
  async getSettings(): Promise<UserSettings> {
    const settings = await db.settings.toCollection().first();
    return settings || defaultSettings;
  },

  async saveSettings(settings: UserSettings): Promise<void> {
    const existing = await db.settings.toCollection().first();
    if (existing) {
      // Assuming 'id' exists on the object since it's stored, even though not in the interface
      await db.settings.update((existing as any).id, settings);
    } else {
      await db.settings.add(settings);
    }
  },

  async clearAllData(): Promise<void> {
    await Promise.all([
      db.favorites.clear(),
      db.notes.clear(),
      db.highlights.clear(),
      db.history.clear(),
      db.planProgress.clear(),
      db.settings.clear()
    ]);
  },

  async exportData(): Promise<ImportExportPayload> {
    const [favorites, notes, highlights, history, planProgress, settings] = await Promise.all([
      db.favorites.toArray(),
      db.notes.toArray(),
      db.highlights.toArray(),
      db.history.toArray(),
      db.planProgress.toArray(),
      this.getSettings()
    ]);

    return {
      version: 1,
      exportedAt: Date.now(),
      favorites,
      notes,
      highlights,
      history,
      planProgress,
      settings
    };
  },

  async importData(payload: ImportExportPayload): Promise<void> {
    if (!payload || payload.version !== 1) {
      throw new Error("Format de fichier d'importation invalide ou version non supportée.");
    }

    await db.transaction('rw', [db.favorites, db.notes, db.highlights, db.history, db.planProgress, db.settings], async () => {
      if (payload.favorites) await db.favorites.bulkPut(payload.favorites);
      if (payload.notes) await db.notes.bulkPut(payload.notes);
      if (payload.highlights) await db.highlights.bulkPut(payload.highlights);
      if (payload.history) await db.history.bulkPut(payload.history);
      if (payload.planProgress) await db.planProgress.bulkPut(payload.planProgress);
      if (payload.settings) await this.saveSettings(payload.settings);
    });
  }
};
