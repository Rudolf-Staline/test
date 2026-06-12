import React from 'react';
import { AppRouter } from './router';
import '../i18n/config';

export const App = () => {
  return (
    <React.StrictMode>
      <AppRouter />
    </React.StrictMode>
  );
};
