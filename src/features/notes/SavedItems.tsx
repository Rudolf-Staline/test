import { useState } from 'react';
import { db } from '@/services/storage/db';
import { useLiveQuery } from 'dexie-react-hooks';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

export const SavedItems = () => {
  const [activeTab, setActiveTab] = useState<'notes' | 'favorites'>('notes');

  const notes = useLiveQuery(() => db.notes.orderBy('updatedAt').reverse().toArray()) || [];
  const favorites = useLiveQuery(() => db.favorites.orderBy('createdAt').reverse().toArray()) || [];

  const handleDeleteNote = async (id: string) => {
    await db.notes.delete(id);
  };

  const handleDeleteFavorite = async (id: string) => {
    await db.favorites.delete(id);
  };

  return (
    <div className="max-w-3xl mx-auto p-4 space-y-6">
      <h1 className="text-2xl font-serif">Notes & Favoris</h1>

      <div className="flex gap-4 border-b border-[var(--border)]">
        <button
          className={`pb-2 px-1 font-medium text-sm transition-colors ${activeTab === 'notes' ? 'border-b-2 border-[var(--accent)] text-[var(--text-primary)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}
          onClick={() => setActiveTab('notes')}
        >
          Notes ({notes.length})
        </button>
        <button
          className={`pb-2 px-1 font-medium text-sm transition-colors ${activeTab === 'favorites' ? 'border-b-2 border-[var(--accent)] text-[var(--text-primary)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}
          onClick={() => setActiveTab('favorites')}
        >
          Favoris ({favorites.length})
        </button>
      </div>

      <div className="space-y-4">
        {activeTab === 'notes' && (
          notes.length === 0 ? (
            <div className="text-center p-8 text-[var(--text-secondary)]">
              Vous n'avez pas encore de notes.
            </div>
          ) : (
            notes.map(note => (
              <div key={note.id} className="p-4 border border-[var(--border)] rounded-lg bg-[var(--bg-secondary)] relative">
                <div className="text-xs text-[var(--text-secondary)] mb-2 font-medium">
                  {note.reference.bookId.toUpperCase()} {note.reference.chapter}:{note.reference.verse}
                  <span className="mx-2">•</span>
                  {format(new Date(note.updatedAt), 'dd MMM yyyy', { locale: fr })}
                </div>
                <div className="text-[var(--text-primary)] whitespace-pre-wrap">
                  {note.text}
                </div>
                <button
                  onClick={() => handleDeleteNote(note.id)}
                  className="absolute top-4 right-4 text-[var(--text-secondary)] hover:text-red-500"
                >
                  ×
                </button>
              </div>
            ))
          )
        )}

        {activeTab === 'favorites' && (
          favorites.length === 0 ? (
            <div className="text-center p-8 text-[var(--text-secondary)]">
              Vous n'avez pas encore de favoris.
            </div>
          ) : (
            favorites.map(fav => (
              <div key={fav.id} className="p-4 border border-[var(--border)] rounded-lg bg-[var(--bg-secondary)] relative">
                <div className="text-xs text-[var(--accent)] mb-2 font-medium">
                  {fav.reference.bookId.toUpperCase()} {fav.reference.chapter}:{fav.reference.verse}
                </div>
                <div className="text-[var(--text-primary)] font-serif italic border-l-2 border-[var(--accent)] pl-3 my-2">
                  "{fav.text}"
                </div>
                <div className="text-xs text-[var(--text-secondary)] mt-2">
                  Ajouté le {format(new Date(fav.createdAt), 'dd MMM yyyy', { locale: fr })}
                </div>
                <button
                  onClick={() => handleDeleteFavorite(fav.id)}
                  className="absolute top-4 right-4 text-[var(--text-secondary)] hover:text-red-500"
                >
                  ×
                </button>
              </div>
            ))
          )
        )}
      </div>
    </div>
  );
};
