import { useState } from 'react';
import { bibleService } from '@/services/bible/bibleService';
import { useReaderStore } from '@/hooks/useReaderStore';
import { Button } from '@/components/ui/Button';
import { Search as SearchIcon } from 'lucide-react';
import type { BibleVerse } from '@/types';
import { useNavigate } from 'react-router-dom';

export const Search = () => {
  const { currentTranslation, setBook, setChapter } = useReaderStore();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<{ bookId: string; chapter: number; verse: BibleVerse }[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsSearching(true);
    setHasSearched(true);
    setResults([]);

    try {
      const index = await bibleService.getTranslationIndex(currentTranslation);
      if (!index) return;

      const found: typeof results = [];
      const lowerQuery = query.toLowerCase();

      // Simple implementation: search sequentially in all available books
      // For a real app, a pre-built index is required for performance.
      for (const book of index.books) {
        const content = await bibleService.getBookContent(currentTranslation, book.id);
        if (content) {
          content.chapters.forEach(chapter => {
            chapter.verses.forEach(verse => {
              if (verse.text.toLowerCase().includes(lowerQuery)) {
                found.push({
                  bookId: content.bookId,
                  chapter: chapter.number,
                  verse
                });
              }
            });
          });
        }
      }
      setResults(found);
    } catch (e) {
      console.error(e);
    } finally {
      setIsSearching(false);
    }
  };

  const handleResultClick = (bookId: string, chapter: number) => {
    setBook(bookId);
    setChapter(chapter);
    navigate('/reader');
  };

  return (
    <div className="max-w-3xl mx-auto p-4 space-y-6 h-full flex flex-col">
      <div className="sticky top-0 bg-[var(--bg-primary)] pt-2 pb-4 z-10">
        <h1 className="text-2xl font-serif mb-4">Recherche</h1>

        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative flex-1">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]" size={20} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher un mot, une phrase..."
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)] focus:outline-none focus:border-[var(--accent)]"
            />
          </div>
          <Button type="submit" disabled={isSearching || !query.trim()}>
            Chercher
          </Button>
        </form>
      </div>

      <div className="flex-1 overflow-y-auto pb-20">
        {isSearching && (
          <div className="text-center p-8 text-[var(--text-secondary)]">Recherche en cours...</div>
        )}

        {!isSearching && hasSearched && results.length === 0 && (
          <div className="text-center p-8 text-[var(--text-secondary)]">
            Aucun résultat trouvé pour "{query}".
          </div>
        )}

        {!isSearching && results.length > 0 && (
          <div className="space-y-4">
            <div className="text-sm text-[var(--text-secondary)] mb-4">
              {results.length} résultat{results.length > 1 ? 's' : ''}
            </div>

            {results.map((result, idx) => (
              <div
                key={idx}
                onClick={() => handleResultClick(result.bookId, result.chapter)}
                className="p-4 border border-[var(--border)] rounded-lg bg-[var(--bg-secondary)] hover:border-[var(--accent)] cursor-pointer transition-colors"
              >
                <div className="text-xs text-[var(--accent)] font-medium mb-1">
                  {result.bookId.toUpperCase()} {result.chapter}:{result.verse.number}
                </div>
                <div className="text-[var(--text-primary)]">
                  {/* Highlight the matching text roughly */}
                  {result.verse.text.split(new RegExp(`(${query})`, 'gi')).map((part, i) =>
                    part.toLowerCase() === query.toLowerCase() ?
                      <span key={i} className="bg-[var(--accent)]/20 text-[var(--text-primary)] font-medium">{part}</span> :
                      part
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {!hasSearched && (
          <div className="text-center mt-20 text-[var(--text-secondary)]">
            <SearchIcon size={48} className="mx-auto mb-4 opacity-20" />
            <p>Recherchez dans la Bible</p>
            <p className="text-sm mt-2 opacity-70">La recherche s'effectue actuellement sur les livres chargés (ex: Genèse).</p>
          </div>
        )}
      </div>
    </div>
  );
};
