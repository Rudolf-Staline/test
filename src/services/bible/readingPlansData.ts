import type { ReadingPlan } from '@/types';

export const predefinedPlans: ReadingPlan[] = [
  {
    id: 'plan-jean-21',
    name: 'Évangile selon Jean',
    description: "Lisez l'Évangile de Jean en 21 jours pour découvrir la vie de Jésus.",
    durationDays: 21,
    days: Array.from({ length: 21 }, (_, i) => ({
      dayNumber: i + 1,
      references: [
        { translationId: 'lsg', bookId: 'jhn', chapter: i + 1, verse: 1 } // Approximated for demo
      ]
    }))
  },
  {
    id: 'plan-sagesse-7',
    name: 'La Sagesse',
    description: 'Un plan de 7 jours sur les Proverbes et la sagesse.',
    durationDays: 7,
    days: Array.from({ length: 7 }, (_, i) => ({
      dayNumber: i + 1,
      references: [
        { translationId: 'lsg', bookId: 'pro', chapter: (i * 4) + 1, verse: 1 } // Approximated
      ]
    }))
  }
];
