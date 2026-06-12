import { useState } from 'react';
import { db } from '@/services/storage/db';
import { useLiveQuery } from 'dexie-react-hooks';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { useReaderStore } from '@/hooks/useReaderStore';
import { useNavigate } from 'react-router-dom';
import { Search as SearchIcon } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export const SavedItems = () => {
  const [activeTab, setActiveTab] = useState<'notes' | 'favorites' | 'highlights'>('notes');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [editNoteText, setEditNoteText] = useState('');

  const navigate = useNavigate();
  const { setBook, setChapter } = useReaderStore();

  const allNotes = useLiveQuery(() => db.notes.orderBy('updatedAt').reverse().toArray()) || [];
  const allFavorites = useLiveQuery(() => db.favorites.orderBy('createdAt').reverse().toArray()) || [];
  const allHighlights = useLiveQuery(() => db.highlights.orderBy('createdAt').reverse().toArray()) || [];

  const notes = allNotes.filter(n => n.text.toLowerCase().includes(searchQuery.toLowerCase()) || n.reference.bookId.includes(searchQuery.toLowerCase()));
  const favorites = allFavorites.filter(f => f.text.toLowerCase().includes(searchQuery.toLowerCase()) || f.reference.bookId.includes(searchQuery.toLowerCase()));
  const highlights = allHighlights.filter(h => h.reference.bookId.includes(searchQuery.toLowerCase()));

  const handleDeleteNote = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    await db.notes.delete(id);
  };

  const handleDeleteFavorite = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    await db.favorites.delete(id);
  };

  const handleDeleteHighlight = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    await db.highlights.delete(id);
  };

  const handleNavigate = (bookId: string, chapter: number) => {
    setBook(bookId);
    setChapter(chapter);
    navigate('/reader');
  };

  const startEditNote = (noteId: string, text: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingNoteId(noteId);
    setEditNoteText(text);
  };

  const saveEditNote = async (noteId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    await db.notes.update(noteId, { text: editNoteText, updatedAt: Date.now() });
    setEditingNoteId(null);
  };

  return (
    <div className="max-w-3xl mx-auto p-4 space-y-6">
      <h1 className="text-2xl font-serif">Annotations</h1>

      <div className="relative">
        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]" size={20} />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Rechercher..."
          className="w-full pl-10 pr-4 py-2 rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)] focus:outline-none focus:border-[var(--accent)]"
        />
      </div>

      <div className="flex gap-4 border-b border-[var(--border)] overflow-x-auto pb-1">
        <button
          className={`whitespace-nowrap pb-2 px-1 font-medium text-sm transition-colors ${activeTab === 'notes' ? 'border-b-2 border-[var(--accent)] text-[var(--text-primary)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}
          onClick={() => setActiveTab('notes')}
        >
          Notes ({allNotes.length})
        </button>
        <button
          className={`whitespace-nowrap pb-2 px-1 font-medium text-sm transition-colors ${activeTab === 'favorites' ? 'border-b-2 border-[var(--accent)] text-[var(--text-primary)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}
          onClick={() => setActiveTab('favorites')}
        >
          Favoris ({allFavorites.length})
        </button>
        <button
          className={`whitespace-nowrap pb-2 px-1 font-medium text-sm transition-colors ${activeTab === 'highlights' ? 'border-b-2 border-[var(--accent)] text-[var(--text-primary)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'}`}
          onClick={() => setActiveTab('highlights')}
        >
          Surlignages ({allHighlights.length})
        </button>
      </div>

      <div className="space-y-4">
        {activeTab === 'notes' && (
          notes.length === 0 ? (
            <div className="text-center p-8 text-[var(--text-secondary)]">
              Aucune note trouvée.
            </div>
          ) : (
            notes.map(note => (
              <div
                key={note.id}
                className="p-4 border border-[var(--border)] rounded-lg bg-[var(--bg-secondary)] relative cursor-pointer hover:border-[var(--accent)] transition-colors"
                onClick={() => handleNavigate(note.reference.bookId, note.reference.chapter)}
              >
                <div className="text-xs text-[var(--text-secondary)] mb-2 font-medium">
                  {note.reference.bookId.toUpperCase()} {note.reference.chapter}:{note.reference.verse}
                  <span className="mx-2">•</span>
                  {format(new Date(note.updatedAt), 'dd MMM yyyy', { locale: fr })}
                </div>

                {editingNoteId === note.id ? (
                  <div className="mt-2" onClick={e => e.stopPropagation()}>
                    <textarea
                      className="w-full p-2 border border-[var(--border)] rounded-lg bg-[var(--bg-primary)] mb-2"
                      value={editNoteText}
                      onChange={e => setEditNoteText(e.target.value)}
                      rows={3}
                    />
                    <div className="flex justify-end gap-2">
                      <Button size="sm" variant="ghost" onClick={(e) => { e.stopPropagation(); setEditingNoteId(null); }}>Annuler</Button>
                      <Button size="sm" onClick={(e) => saveEditNote(note.id, e)}>Enregistrer</Button>
                    </div>
                  </div>
                ) : (
                  <div className="text-[var(--text-primary)] whitespace-pre-wrap mt-2">
                    {note.text}
                  </div>
                )}

                <div className="absolute top-2 right-2 flex gap-2">
                  <button
                    onClick={(e) => startEditNote(note.id, note.text, e)}
                    className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] px-2"
                  >
                    ✎
                  </button>
                  <button
                    onClick={(e) => handleDeleteNote(note.id, e)}
                    className="text-[var(--text-secondary)] hover:text-red-500 px-2"
                  >
                    ×
                  </button>
                </div>
              </div>
            ))
          )
        )}

        {activeTab === 'favorites' && (
          favorites.length === 0 ? (
            <div className="text-center p-8 text-[var(--text-secondary)]">
              Aucun favori trouvé.
            </div>
          ) : (
            favorites.map(fav => (
               <div
                key={fav.id}
                className="p-4 border border-[var(--border)] rounded-lg bg-[var(--bg-secondary)] relative cursor-pointer hover:border-[var(--accent)] transition-colors"
                onClick={() => handleNavigate(fav.reference.bookId, fav.reference.chapter)}
              >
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
                  onClick={(e) => handleDeleteFavorite(fav.id, e)}
                  className="absolute top-4 right-4 text-[var(--text-secondary)] hover:text-red-500 px-2"
                >
                  ×
                </button>
              </div>
            ))
          )
        )}

        {activeTab === 'highlights' && (
          highlights.length === 0 ? (
            <div className="text-center p-8 text-[var(--text-secondary)]">
              Aucun surlignage trouvé.
            </div>
          ) : (
            highlights.map(highlight => (
              <div
                key={highlight.id}
                className="p-4 border border-[var(--border)] rounded-lg bg-[var(--bg-secondary)] relative cursor-pointer hover:border-[var(--accent)] transition-colors flex justify-between items-center"
                onClick={() => handleNavigate(highlight.reference.bookId, highlight.reference.chapter)}
              >
                <div>
                  <div className="text-xs text-[var(--text-secondary)] font-medium">
                    {highlight.reference.bookId.toUpperCase()} {highlight.reference.chapter}:{highlight.reference.verse}
                  </div>
                  <div className="text-xs text-[var(--text-secondary)] mt-1">
                    Ajouté le {format(new Date(highlight.createdAt), 'dd MMM yyyy', { locale: fr })}
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-4 h-4 rounded-full" style={{ backgroundColor: highlight.color }}></div>
                  <button
                    onClick={(e) => handleDeleteHighlight(highlight.id, e)}
                    className="text-[var(--text-secondary)] hover:text-red-500 px-2"
                  >
                    ×
                  </button>
                </div>
              </div>
            ))
          )
        )}
      </div>
    </div>
  );
};
