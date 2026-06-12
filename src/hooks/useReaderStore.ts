import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface ReaderState {
  currentTranslation: string;
  currentBook: string;
  currentChapter: number;
  setTranslation: (translationId: string) => void;
  setBook: (bookId: string) => void;
  setChapter: (chapterNumber: number) => void;
  navigateChapter: (direction: 'prev' | 'next') => void;
}

export const useReaderStore = create<ReaderState>()(
  persist(
    (set, get) => ({
      currentTranslation: 'lsg',
      currentBook: 'gen',
      currentChapter: 1,

      setTranslation: (translationId) => set({ currentTranslation: translationId }),
      setBook: (bookId) => set({ currentBook: bookId, currentChapter: 1 }), // Reset to chapter 1 on book change
      setChapter: (chapterNumber) => set({ currentChapter: chapterNumber }),

      navigateChapter: (direction) => {
        const { currentChapter } = get();
        if (direction === 'next') {
          set({ currentChapter: currentChapter + 1 });
        } else if (direction === 'prev' && currentChapter > 1) {
          set({ currentChapter: currentChapter - 1 });
        }
      }
    }),
    {
      name: 'reader-storage',
    }
  )
);
