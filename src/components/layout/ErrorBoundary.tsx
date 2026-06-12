import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[var(--bg-primary)] text-center space-y-4">
          <h1 className="text-2xl font-serif text-[var(--text-primary)]">Une erreur est survenue</h1>
          <p className="text-[var(--text-secondary)]">
            Désolé, l'application a rencontré un problème inattendu.
          </p>
          <div className="p-4 bg-[var(--bg-secondary)] border border-[var(--border)] rounded text-left overflow-auto max-w-full text-xs text-red-600">
            {this.state.error?.message}
          </div>
          <button
            className="px-4 py-2 bg-[var(--accent)] text-white rounded font-medium"
            onClick={() => window.location.reload()}
          >
            Recharger l'application
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
