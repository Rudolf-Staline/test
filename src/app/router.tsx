import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useSettingsStore } from '@/hooks/useSettingsStore';
import { useEffect } from 'react';
import { Layout } from '@/components/layout/Layout';

// Features
import { Onboarding } from '@/features/onboarding/Onboarding';
import { Home } from '@/features/home/Home';
import { Reader } from '@/features/bible/Reader';
import { Search } from '@/features/search/Search';
import { SavedItems } from '@/features/notes/SavedItems';
import { HistoryView } from '@/features/history/HistoryView';
import { ReadingPlans } from '@/features/reading-plans/ReadingPlans';
import { Settings } from '@/features/settings/Settings';

export const AppRouter = () => {
  const { settings, isLoading, loadSettings } = useSettingsStore();

  useEffect(() => {
    loadSettings();
  }, [loadSettings]);

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center bg-[var(--bg-primary)]">Chargement...</div>;
  }

  return (
    <Router>
      <Routes>
        <Route path="/onboarding" element={
          settings.onboardingCompleted ? <Navigate to="/" replace /> : <Onboarding />
        } />

        {/* Protected routes */}
        <Route path="/*" element={
          !settings.onboardingCompleted ? <Navigate to="/onboarding" replace /> : (
            <Layout>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/reader" element={<Reader />} />
                <Route path="/search" element={<Search />} />
                <Route path="/saved" element={<SavedItems />} />
                <Route path="/history" element={<HistoryView />} />
                <Route path="/plans" element={<ReadingPlans />} />
                <Route path="/settings" element={<Settings />} />
              </Routes>
            </Layout>
          )
        } />
      </Routes>
    </Router>
  );
};
