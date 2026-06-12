import { create } from 'zustand';
import { storageService } from '@/services/storage/storageService';
import type { UserSettings } from '@/types';
import i18n from '@/i18n/config';

interface SettingsState {
  settings: UserSettings;
  isLoading: boolean;
  loadSettings: () => Promise<void>;
  updateSettings: (newSettings: Partial<UserSettings>) => Promise<void>;
  completeOnboarding: () => Promise<void>;
}

export const useSettingsStore = create<SettingsState>((set, get) => ({
  settings: {
    theme: 'light',
    fontSize: 'medium',
    defaultTranslation: 'lsg',
    language: 'fr',
    immersiveMode: false,
    onboardingCompleted: false,
  },
  isLoading: true,

  loadSettings: async () => {
    set({ isLoading: true });
    try {
      const storedSettings = await storageService.getSettings();
      set({ settings: storedSettings, isLoading: false });

      // Apply theme and lang
      document.documentElement.className = `theme-${storedSettings.theme}`;
      i18n.changeLanguage(storedSettings.language);
    } catch (e) {
      console.error('Failed to load settings', e);
      set({ isLoading: false });
    }
  },

  updateSettings: async (newSettings) => {
    const currentSettings = get().settings;
    const updatedSettings = { ...currentSettings, ...newSettings };

    set({ settings: updatedSettings });

    if (newSettings.theme) {
      document.documentElement.className = `theme-${newSettings.theme}`;
    }

    if (newSettings.language) {
      i18n.changeLanguage(newSettings.language);
    }

    await storageService.saveSettings(updatedSettings);
  },

  completeOnboarding: async () => {
    await get().updateSettings({ onboardingCompleted: true });
  }
}));
