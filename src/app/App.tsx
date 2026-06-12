import React from 'react';
import { AppRouter } from './router';
import { ErrorBoundary } from '@/components/layout/ErrorBoundary';
import '../i18n/config';

export const App = () => {
  return (
    <React.StrictMode>
      <ErrorBoundary>
        <AppRouter />
      </ErrorBoundary>
    </React.StrictMode>
  );
};
