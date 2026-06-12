import { describe, it, expect, beforeEach } from 'vitest';
import { useSettingsStore } from '@/hooks/useSettingsStore';

describe('Settings Store', () => {
  beforeEach(() => {
    useSettingsStore.setState({
      settings: {
        theme: 'light',
        fontSize: 'medium',
        defaultTranslation: 'lsg',
        language: 'fr',
        immersiveMode: false,
        onboardingCompleted: false,
      },
      isLoading: false
    });
  });

  it('should complete onboarding', async () => {
    const store = useSettingsStore.getState();
    expect(store.settings.onboardingCompleted).toBe(false);

    await store.completeOnboarding();

    expect(useSettingsStore.getState().settings.onboardingCompleted).toBe(true);
  });

  it('should update theme', async () => {
    const store = useSettingsStore.getState();
    expect(store.settings.theme).toBe('light');

    await store.updateSettings({ theme: 'dark' });

    expect(useSettingsStore.getState().settings.theme).toBe('dark');
  });
});
