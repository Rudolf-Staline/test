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
        { translationId: 'lsg', bookId: 'jhn', chapter: i + 1, verse: 1 }
      ]
    }))
  },
  {
    id: 'plan-psaumes-30',
    name: 'Les Psaumes',
    description: "Parcourez les Psaumes en 30 jours pour la prière et la méditation.",
    durationDays: 30,
    days: Array.from({ length: 30 }, (_, i) => ({
      dayNumber: i + 1,
      references: [
        { translationId: 'lsg', bookId: 'psa', chapter: (i * 5) + 1, verse: 1 }
      ]
    }))
  },
  {
    id: 'plan-sagesse-7',
    name: 'La Sagesse',
    description: 'Un plan de 7 jours sur les Proverbes.',
    durationDays: 7,
    days: Array.from({ length: 7 }, (_, i) => ({
      dayNumber: i + 1,
      references: [
        { translationId: 'lsg', bookId: 'pro', chapter: (i * 4) + 1, verse: 1 }
      ]
    }))
  },
  {
    id: 'plan-general-30',
    name: 'Lecture Générale (30 jours)',
    description: 'Un aperçu général de la Bible en 30 jours.',
    durationDays: 30,
    days: Array.from({ length: 30 }, (_, i) => ({
      dayNumber: i + 1,
      references: [
        { translationId: 'lsg', bookId: i < 15 ? 'gen' : 'mat', chapter: i + 1, verse: 1 }
      ]
    }))
  }
];
