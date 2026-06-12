import { create } from 'zustand';

interface ReaderState {
  currentTranslation: string;
  currentBook: string;
  currentChapter: number;
  setTranslation: (translationId: string) => void;
  setBook: (bookId: string) => void;
  setChapter: (chapterNumber: number) => void;
  navigateChapter: (direction: 'prev' | 'next') => void;
}

export const useReaderStore = create<ReaderState>((set, get) => ({
  currentTranslation: 'lsg',
  currentBook: 'gen',
  currentChapter: 1,

  setTranslation: (translationId) => set({ currentTranslation: translationId }),
  setBook: (bookId) => set({ currentBook: bookId, currentChapter: 1 }), // Reset to chapter 1 on book change
  setChapter: (chapterNumber) => set({ currentChapter: chapterNumber }),

  navigateChapter: (direction) => {
    const { currentChapter } = get();
    // A full implementation would check max chapters for the current book.
    // Assuming simple logic for now. Max chapter logic should be injected or handled by a service.
    if (direction === 'next') {
      set({ currentChapter: currentChapter + 1 });
    } else if (direction === 'prev' && currentChapter > 1) {
      set({ currentChapter: currentChapter - 1 });
    }
  }
}));
