import { db } from '@/services/storage/db';
import { useLiveQuery } from 'dexie-react-hooks';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { useReaderStore } from '@/hooks/useReaderStore';
import { useNavigate } from 'react-router-dom';

export const HistoryView = () => {
  const history = useLiveQuery(() => db.history.orderBy('viewedAt').reverse().limit(50).toArray()) || [];
  const navigate = useNavigate();
  const { setBook, setChapter } = useReaderStore();

  const handleClearHistory = async () => {
    if (window.confirm('Effacer tout l\'historique ?')) {
      await db.history.clear();
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-4 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-serif">Historique</h1>
        {history.length > 0 && (
          <button onClick={handleClearHistory} className="text-sm text-red-500 hover:underline">
            Effacer
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="text-center p-8 text-[var(--text-secondary)]">
          Votre historique de lecture est vide.
        </div>
      ) : (
        <div className="space-y-2">
          {history.map(item => (
            <div
              key={item.id}
              className="p-3 border-b border-[var(--border)] flex justify-between items-center hover:bg-[var(--bg-secondary)] cursor-pointer"
              onClick={() => {
                setBook(item.reference.bookId);
                setChapter(item.reference.chapter);
                navigate('/reader');
              }}
            >
              <div className="font-medium text-[var(--text-primary)]">
                {item.reference.bookId.toUpperCase()} {item.reference.chapter}
              </div>
              <div className="text-xs text-[var(--text-secondary)]">
                {format(new Date(item.viewedAt), 'dd MMM yyyy HH:mm', { locale: fr })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
