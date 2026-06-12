import { CheckSquare } from 'lucide-react';
import { db } from '@/services/storage/db';
import { useLiveQuery } from 'dexie-react-hooks';
import { predefinedPlans } from '@/services/bible/readingPlansData';
import { Button } from '@/components/ui/Button';

export const ReadingPlans = () => {
  const progresses = useLiveQuery(() => db.planProgress.toArray()) || [];

  const handleToggleDay = async (planId: string, dayNumber: number) => {
    const existing = progresses.find(p => p.planId === planId);

    if (existing) {
      const isCompleted = existing.completedDays.includes(dayNumber);
      const newCompletedDays = isCompleted
        ? existing.completedDays.filter(d => d !== dayNumber)
        : [...existing.completedDays, dayNumber];

      await db.planProgress.update(planId, {
        completedDays: newCompletedDays,
        lastReadAt: Date.now()
      });
    } else {
      await db.planProgress.add({
        planId,
        completedDays: [dayNumber],
        startedAt: Date.now(),
        lastReadAt: Date.now()
      });
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-4 space-y-6">
      <h1 className="text-2xl font-serif">Plans de lecture</h1>

      <div className="grid gap-4 md:grid-cols-2">
        {predefinedPlans.map(plan => {
          const progress = progresses.find(p => p.planId === plan.id);
          const completedCount = progress?.completedDays.length || 0;
          const percentage = Math.round((completedCount / plan.durationDays) * 100);

          return (
            <div key={plan.id} className="p-4 border border-[var(--border)] rounded-lg bg-[var(--bg-secondary)] flex flex-col">
              <div className="flex items-center gap-2 mb-2">
                <CheckSquare className="text-[var(--accent)]" size={20} />
                <h2 className="font-medium text-lg">{plan.name}</h2>
              </div>
              <p className="text-[var(--text-secondary)] text-sm mb-4">{plan.description}</p>

              <div className="mt-auto space-y-3">
                <div>
                  <div className="w-full bg-[var(--border)] rounded-full h-2 mb-1">
                    <div className="bg-[var(--accent)] h-2 rounded-full transition-all" style={{ width: `${percentage}%` }}></div>
                  </div>
                  <div className="flex justify-between text-xs text-[var(--text-secondary)]">
                    <span>{percentage}%</span>
                    <span>{completedCount} / {plan.durationDays} jours</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="secondary"
                    className="flex-1 text-xs"
                    onClick={() => handleToggleDay(plan.id, completedCount + 1)}
                    disabled={completedCount >= plan.durationDays}
                  >
                    {completedCount >= plan.durationDays ? 'Terminé' : `Valider Jour ${completedCount + 1}`}
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="text-center p-8 text-[var(--text-secondary)] text-sm mt-8 border-t border-[var(--border)]">
        Plus de plans seront disponibles prochainement.
      </div>
    </div>
  );
};
