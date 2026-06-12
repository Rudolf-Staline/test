import { useEffect, useState } from 'react';
import { useReaderStore } from '@/hooks/useReaderStore';
import { useSettingsStore } from '@/hooks/useSettingsStore';
import { bibleService } from '@/services/bible/bibleService';
import { Button } from '@/components/ui/Button';
import { ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';
import type { BookContent, BibleVerse, Translation } from '@/types';
import { cn } from '@/utils/cn';
import { db } from '@/services/storage/db';
import { v4 as uuidv4 } from 'uuid';
import { useLiveQuery } from 'dexie-react-hooks';

export const Reader = () => {
  const { currentTranslation, currentBook, currentChapter, navigateChapter, setBook, setChapter, setTranslation } = useReaderStore();
  const { settings } = useSettingsStore();

  const [content, setContent] = useState<BookContent | null>(null);
  const [index, setIndex] = useState<Translation | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedVerses, setSelectedVerses] = useState<number[]>([]);
  const [showOptions, setShowOptions] = useState(false);
  const [noteModalOpen, setNoteModalOpen] = useState(false);
  const [noteText, setNoteText] = useState('');

  // Modals for selection
  const [selectorOpen, setSelectorOpen] = useState(false);

  const highlights = useLiveQuery(
    () => db.highlights.where({ 'reference.bookId': currentBook, 'reference.chapter': currentChapter }).toArray(),
    [currentBook, currentChapter]
  ) || [];

  useEffect(() => {
    let mounted = true;
    const loadContent = async () => {
      setLoading(true);
      const [translationIndex, data] = await Promise.all([
        bibleService.getTranslationIndex(currentTranslation),
        bibleService.getBookContent(currentTranslation, currentBook)
      ]);

      if (mounted) {
        setIndex(translationIndex);
        setContent(data);
        setLoading(false);
      }
    };
    loadContent();
    return () => { mounted = false; };
  }, [currentTranslation, currentBook]);

  // Track History when chapter changes
  useEffect(() => {
    const trackHistory = async () => {
      if (loading) return;

      const historyId = `${currentTranslation}_${currentBook}_${currentChapter}`;

      // Update or create history entry
      await db.history.put({
        id: historyId,
        reference: {
          translationId: currentTranslation,
          bookId: currentBook,
          chapter: currentChapter,
          verse: 1 // History tracks at chapter level
        },
        viewedAt: Date.now()
      });
    };

    trackHistory();
  }, [currentTranslation, currentBook, currentChapter, loading]);

  const currentChapterData = content?.chapters.find(c => c.number === currentChapter);

  const toggleVerseSelection = (verseNumber: number) => {
    setSelectedVerses(prev =>
      prev.includes(verseNumber)
        ? prev.filter(v => v !== verseNumber)
        : [...prev, verseNumber]
    );
  };

  const getSelectedText = () => {
    if (!currentChapterData) return '';
    return currentChapterData.verses
      .filter(v => selectedVerses.includes(v.number))
      .map(v => v.text)
      .join(' ');
  };

  const handleCopy = () => {
    if (!currentChapterData) return;
    const selectedTextFormatted = currentChapterData.verses
      .filter(v => selectedVerses.includes(v.number))
      .map(v => `${v.number} ${v.text}`)
      .join('\n');
    navigator.clipboard.writeText(selectedTextFormatted);
    setSelectedVerses([]);
    setShowOptions(false);
  };

  const handleAddFavorite = async () => {
    const text = getSelectedText();
    if (!text) return;

    await db.favorites.add({
      id: uuidv4(),
      reference: {
        translationId: currentTranslation,
        bookId: currentBook,
        chapter: currentChapter,
        verse: selectedVerses[0] // Taking the first verse of the selection for simplicity
      },
      text: text,
      createdAt: Date.now()
    });
    setSelectedVerses([]);
  };

  const handleAddHighlight = async () => {
    for (const verseNumber of selectedVerses) {
      await db.highlights.add({
        id: uuidv4(),
        reference: {
          translationId: currentTranslation,
          bookId: currentBook,
          chapter: currentChapter,
          verse: verseNumber
        },
        color: 'var(--accent)',
        createdAt: Date.now()
      });
    }
    setSelectedVerses([]);
  };

  const handleSaveNote = async () => {
    if (!noteText.trim()) return;

    await db.notes.add({
      id: uuidv4(),
      reference: {
        translationId: currentTranslation,
        bookId: currentBook,
        chapter: currentChapter,
        verse: selectedVerses[0]
      },
      text: noteText,
      createdAt: Date.now(),
      updatedAt: Date.now()
    });
    setNoteText('');
    setNoteModalOpen(false);
    setSelectedVerses([]);
  };

  useEffect(() => {
    if (selectedVerses.length > 0) {
      setShowOptions(true);
    } else {
      setShowOptions(false);
    }
  }, [selectedVerses]);

  // Max chapters is now dynamic based on index
  const currentBookIndex = index?.books.find(b => b.id === currentBook);
  const maxChapters = currentBookIndex?.chapterCount || 50;

  const isFirstChapter = currentChapter === 1;
  const isLastChapter = currentChapter === maxChapters;

  const fontClasses = {
    small: 'text-sm leading-relaxed',
    medium: 'text-base leading-loose',
    large: 'text-lg leading-loose',
    xlarge: 'text-xl leading-loose',
  };

  if (loading && !content) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="animate-pulse space-y-4 w-full max-w-2xl">
          <div className="h-4 bg-[var(--border)] rounded w-3/4"></div>
          <div className="h-4 bg-[var(--border)] rounded w-full"></div>
          <div className="h-4 bg-[var(--border)] rounded w-5/6"></div>
          <div className="h-4 bg-[var(--border)] rounded w-2/3"></div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn(
      "flex flex-col relative max-w-3xl mx-auto",
      settings.immersiveMode ? "min-h-screen" : "h-full"
    )}>
      {/* Reader Header */}
      {!settings.immersiveMode && (
        <div className="sticky top-0 bg-[var(--bg-primary)]/90 backdrop-blur border-b border-[var(--border)] p-3 flex justify-between items-center z-10">
          <Button
            variant="ghost"
            className="font-serif font-medium text-lg flex items-center gap-1"
            onClick={() => setSelectorOpen(true)}
          >
            {currentBookIndex?.name || currentBook} {currentChapter} <ChevronDown size={16} />
          </Button>
          <Button variant="ghost" size="sm" className="px-2" onClick={() => setTranslation('lsg')}>
            {index?.name || currentTranslation}
          </Button>
        </div>
      )}

      {/* Selector Modal */}
      {selectorOpen && index && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={(e) => {
          if(e.target === e.currentTarget) setSelectorOpen(false);
        }}>
          <div className="bg-[var(--bg-primary)] rounded-xl max-w-md w-full shadow-2xl flex flex-col max-h-[80vh] overflow-hidden">
            <div className="p-4 border-b border-[var(--border)] font-medium text-lg">Sélectionner un passage</div>
            <div className="flex flex-1 overflow-hidden">
              <div className="w-2/3 overflow-y-auto border-r border-[var(--border)]">
                {index.books.map(b => (
                  <button
                    key={b.id}
                    className={cn(
                      "w-full text-left p-3 text-sm transition-colors hover:bg-[var(--bg-secondary)]",
                      b.id === currentBook && "bg-[var(--bg-secondary)] font-medium text-[var(--accent)]"
                    )}
                    onClick={() => setBook(b.id)}
                  >
                    {b.name}
                  </button>
                ))}
              </div>
              <div className="w-1/3 overflow-y-auto p-2 grid grid-cols-3 gap-2 place-content-start">
                 {Array.from({length: currentBookIndex?.chapterCount || 1}).map((_, i) => (
                    <button
                      key={i+1}
                      className={cn(
                        "p-2 text-center rounded text-sm hover:bg-[var(--bg-secondary)]",
                        (i+1) === currentChapter && "bg-[var(--accent)] text-white"
                      )}
                      onClick={() => {
                        setChapter(i+1);
                        setSelectorOpen(false);
                      }}
                    >
                      {i+1}
                    </button>
                 ))}
              </div>
            </div>
            <div className="p-3 border-t border-[var(--border)] flex justify-end">
              <Button onClick={() => setSelectorOpen(false)}>Fermer</Button>
            </div>
          </div>
        </div>
      )}

      {/* Reader Content */}
      <div className={cn("px-4 md:px-8 py-6 pb-32 flex-1", fontClasses[settings.fontSize])}>
        <h2 className="text-3xl font-serif mb-8 text-[var(--text-primary)] text-center">
          Chapitre {currentChapter}
        </h2>

        {!currentChapterData ? (
          <div className="text-center py-10 text-[var(--text-secondary)]">Ce chapitre n'est pas disponible.</div>
        ) : (
          <div className="space-y-2">
            {currentChapterData.verses.map((verse: BibleVerse) => {
              const isSelected = selectedVerses.includes(verse.number);
              const isHighlighted = highlights.some(h => h.reference.verse === verse.number);

              return (
                <span
                  key={verse.number}
                  onClick={() => toggleVerseSelection(verse.number)}
                  className={cn(
                    "inline transition-colors cursor-pointer rounded px-1",
                    isSelected ? "bg-[var(--accent)]/20 text-[var(--text-primary)]" :
                    isHighlighted ? "bg-[var(--accent)]/30" : "hover:bg-[var(--bg-secondary)]"
                  )}
                >
                  <sup className="text-xs text-[var(--text-secondary)] font-medium mr-1 select-none">
                    {verse.number}
                  </sup>
                  <span className="text-[var(--text-primary)] font-serif">
                    {verse.text}{' '}
                  </span>
                </span>
              );
            })}
          </div>
        )}
      </div>

      {/* Chapter Navigation */}
      <div className="flex justify-between items-center p-4 border-t border-[var(--border)] bg-[var(--bg-primary)]">
        <Button
          variant="ghost"
          onClick={() => navigateChapter('prev')}
          disabled={isFirstChapter}
          className="flex items-center gap-2"
        >
          <ChevronLeft size={20} /> Précédent
        </Button>
        <span className="text-sm font-medium text-[var(--text-secondary)]">
          {currentChapter}
        </span>
        <Button
          variant="ghost"
          onClick={() => navigateChapter('next')}
          disabled={isLastChapter}
          className="flex items-center gap-2"
        >
          Suivant <ChevronRight size={20} />
        </Button>
      </div>

      {/* Selection Options Overlay */}
      {showOptions && !noteModalOpen && (
        <div className="fixed bottom-20 left-1/2 transform -translate-x-1/2 bg-[var(--bg-secondary)] border border-[var(--border)] rounded-full shadow-lg p-2 flex items-center gap-2 z-20 animate-in slide-in-from-bottom-4">
          <Button size="sm" variant="ghost" onClick={handleCopy}>Copier</Button>
          <div className="w-px h-4 bg-[var(--border)]" />
          <Button size="sm" variant="ghost" onClick={handleAddHighlight}>Surligner</Button>
          <div className="w-px h-4 bg-[var(--border)]" />
          <Button size="sm" variant="ghost" onClick={() => setNoteModalOpen(true)}>Note</Button>
          <div className="w-px h-4 bg-[var(--border)]" />
          <Button size="sm" variant="ghost" onClick={handleAddFavorite}>Favori</Button>
          <div className="w-px h-4 bg-[var(--border)]" />
          <Button size="sm" variant="ghost" onClick={() => setSelectedVerses([])} className="text-[var(--text-secondary)]">×</Button>
        </div>
      )}

      {/* Note Modal */}
      {noteModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={(e) => {
          if (e.target === e.currentTarget) setNoteModalOpen(false);
        }}>
          <div className="bg-[var(--bg-primary)] p-6 rounded-xl max-w-md w-full shadow-2xl space-y-4">
            <h3 className="text-lg font-medium text-[var(--text-primary)]">Ajouter une note</h3>
            <div className="p-3 bg-[var(--bg-secondary)] rounded border border-[var(--border)] text-sm italic text-[var(--text-secondary)]">
              "{getSelectedText()}"
            </div>
            <textarea
              autoFocus
              className="w-full h-32 p-3 border border-[var(--border)] rounded-lg bg-[var(--bg-secondary)] focus:outline-none focus:border-[var(--accent)]"
              placeholder="Vos pensées..."
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
            />
            <div className="flex justify-end gap-3 pt-2">
              <Button variant="ghost" onClick={() => setNoteModalOpen(false)}>Annuler</Button>
              <Button onClick={handleSaveNote}>Enregistrer</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
