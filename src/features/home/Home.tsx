import { Link } from 'react-router-dom';
import { useReaderStore } from '@/hooks/useReaderStore';
import { BookOpen, Search, Bookmark, Settings, CheckSquare } from 'lucide-react';
import { db } from '@/services/storage/db';
import { useLiveQuery } from 'dexie-react-hooks';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { useEffect, useState } from 'react';
import { bibleService } from '@/services/bible/bibleService';

export const Home = () => {
  const { currentTranslation, currentBook, currentChapter } = useReaderStore();
  const [verseOfTheDay, setVerseOfTheDay] = useState<{ text: string, ref: string } | null>(null);

  const recentHistory = useLiveQuery(() => db.history.orderBy('viewedAt').reverse().limit(3).toArray()) || [];
  const recentFavorites = useLiveQuery(() => db.favorites.orderBy('createdAt').reverse().limit(3).toArray()) || [];

  useEffect(() => {
    const loadVotd = async () => {
      // Very naive implementation to get *a* verse from Genesis 1 to simulate a dynamic Votd.
      // In a real app, this would be daily rotated based on date, maybe fetched from an API or a specific Votd list.
      try {
        const content = await bibleService.getBookContent(currentTranslation, 'gen');
        if (content && content.chapters[0] && content.chapters[0].verses[2]) {
          setVerseOfTheDay({
            text: content.chapters[0].verses[2].text, // Genesis 1:3 "Dieu dit..."
            ref: 'Genèse 1:3'
          });
        } else {
          setVerseOfTheDay({
            text: "Ta parole est une lampe à mes pieds, Et une lumière sur mon sentier.",
            ref: "Psaumes 119:105"
          });
        }
      } catch (e) {
        setVerseOfTheDay({
          text: "Ta parole est une lampe à mes pieds, Et une lumière sur mon sentier.",
          ref: "Psaumes 119:105"
        });
      }
    };
    loadVotd();
  }, [currentTranslation]);

  return (
    <div className="max-w-3xl mx-auto p-4 space-y-8 pb-20">
      <header className="pt-6 pb-2">
        <h1 className="text-3xl font-serif text-[var(--text-primary)]">Omed</h1>
        <p className="text-[var(--text-secondary)] mt-1">Étude et méditation biblique</p>
      </header>

      {/* Verset du jour */}
      <section className="p-6 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border)] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--accent)]/5 rounded-bl-full -z-0"></div>
        <h2 className="text-sm font-medium text-[var(--accent)] mb-3 uppercase tracking-wider relative z-10">Verset du jour</h2>
        <blockquote className="font-serif text-lg text-[var(--text-primary)] italic relative z-10">
          "{verseOfTheDay?.text || '...'}"
        </blockquote>
        <p className="text-sm text-[var(--text-secondary)] mt-4 font-medium relative z-10">— {verseOfTheDay?.ref}</p>
      </section>

      {/* Continuer la lecture */}
      <section>
        <h2 className="text-lg font-medium mb-3">Continuer la lecture</h2>
        <Link to="/reader" className="block p-4 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] hover:border-[var(--accent)] transition-colors">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[var(--accent)]/10 flex items-center justify-center text-[var(--accent)]">
              <BookOpen size={20} />
            </div>
            <div>
              <div className="font-medium text-[var(--text-primary)]">
                {currentBook === 'gen' ? 'Genèse' : currentBook} {currentChapter}
              </div>
              <div className="text-sm text-[var(--text-secondary)]">Reprendre où vous en étiez</div>
            </div>
          </div>
        </Link>
      </section>

      {/* Récents */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section>
          <div className="flex justify-between items-end mb-3">
            <h2 className="text-lg font-medium">Favoris récents</h2>
            <Link to="/saved" className="text-sm text-[var(--accent)] hover:underline">Voir tout</Link>
          </div>
          <div className="space-y-3">
            {recentFavorites.length === 0 ? (
              <div className="p-4 rounded-lg border border-[var(--border)] border-dashed text-center text-sm text-[var(--text-secondary)]">
                Aucun favori pour le moment.
              </div>
            ) : (
              recentFavorites.map(fav => (
                <div key={fav.id} className="p-3 rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)]">
                  <div className="text-xs font-medium text-[var(--accent)] mb-1">
                    {fav.reference.bookId.toUpperCase()} {fav.reference.chapter}:{fav.reference.verse}
                  </div>
                  <div className="text-sm text-[var(--text-primary)] truncate italic">
                    "{fav.text}"
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        <section>
          <div className="flex justify-between items-end mb-3">
            <h2 className="text-lg font-medium">Historique récent</h2>
            <Link to="/history" className="text-sm text-[var(--accent)] hover:underline">Voir tout</Link>
          </div>
          <div className="space-y-3">
            {recentHistory.length === 0 ? (
              <div className="p-4 rounded-lg border border-[var(--border)] border-dashed text-center text-sm text-[var(--text-secondary)]">
                Aucun historique récent.
              </div>
            ) : (
              recentHistory.map(item => (
                <div key={item.id} className="p-3 rounded-lg border border-[var(--border)] bg-[var(--bg-secondary)] flex justify-between items-center">
                  <div className="font-medium text-sm">
                    {item.reference.bookId.toUpperCase()} {item.reference.chapter}
                  </div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    {format(new Date(item.viewedAt), 'dd MMM', { locale: fr })}
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>

      {/* Actions rapides */}
      <section>
        <h2 className="text-lg font-medium mb-3">Navigation rapide</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <QuickLink to="/search" icon={<Search size={20} />} label="Recherche" />
          <QuickLink to="/plans" icon={<CheckSquare size={20} />} label="Plans" />
          <QuickLink to="/saved" icon={<Bookmark size={20} />} label="Notes & Favoris" />
          <QuickLink to="/settings" icon={<Settings size={20} />} label="Paramètres" />
        </div>
      </section>
    </div>
  );
};

const QuickLink = ({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) => (
  <Link to={to} className="p-4 flex flex-col items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-secondary)] hover:bg-[var(--bg-primary)] hover:border-[var(--accent)] transition-colors text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
    {icon}
    <span className="text-sm font-medium">{label}</span>
  </Link>
);
