import { useNavigate } from 'react-router-dom';
import { useLoadings } from '../hooks/useLoadings';
import ProgressBar from '../components/ProgressBar';

export default function HomePage() {
  const navigate = useNavigate();
  const { loadings, deleteLoading } = useLoadings();

  async function handleDelete(e: React.MouseEvent, id: number) {
    e.stopPropagation();
    if (confirm('Supprimer ce chargement ?')) {
      await deleteLoading(id);
    }
  }

  const inProgress = loadings.filter((l) => l.status === 'in_progress');
  const completed = loadings.filter((l) => l.status === 'complete');

  return (
    <div className="flex-1 flex flex-col">
      <header className="bg-primary text-white px-5 py-5">
        <h1 className="text-xl font-bold">Pointage Chargement</h1>
        <p className="text-sm text-blue-200 mt-0.5">
          {inProgress.length} en cours · {completed.length} terminé{completed.length > 1 ? 's' : ''}
        </p>
      </header>

      <div className="flex-1 p-4 space-y-5">
        <button
          onClick={() => navigate('/loading/new')}
          className="w-full bg-primary text-white rounded-2xl py-4 text-base font-bold active:bg-primary-dark transition-colors flex items-center justify-center gap-2.5 shadow-md"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
            <line x1="12" x2="12" y1="5" y2="19" />
            <line x1="5" x2="19" y1="12" y2="12" />
          </svg>
          Nouveau chargement
        </button>

        {inProgress.length > 0 && (
          <section>
            <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wide mb-3">
              En cours
            </h2>
            <div className="space-y-3">
              {inProgress.map((loading) => (
                <div
                  key={loading.id}
                  onClick={() => navigate(`/loading/${loading.id}`)}
                  className="bg-white rounded-2xl p-4 border-2 border-gray-200 shadow-sm cursor-pointer active:bg-gray-50 transition-colors"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1 min-w-0 pr-2">
                      <p className="text-base font-bold text-gray-800 truncate">
                        {loading.name}
                      </p>
                      <p className="text-sm text-gray-500 mt-0.5">
                        {new Date(loading.createdAt).toLocaleDateString('fr-FR', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                    <button
                      onClick={(e) => handleDelete(e, loading.id!)}
                      className="p-2.5 -mr-1 text-gray-400 active:text-danger transition-colors rounded-xl"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                        <path d="M3 6h18" />
                        <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                        <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                      </svg>
                    </button>
                  </div>
                  <ProgressBar
                    checked={loading.checkedItems}
                    total={loading.totalItems}
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        {completed.length > 0 && (
          <section>
            <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wide mb-3">
              Terminés
            </h2>
            <div className="space-y-3">
              {completed.map((loading) => (
                <div
                  key={loading.id}
                  onClick={() => navigate(`/loading/${loading.id}`)}
                  className="bg-white rounded-2xl p-4 border-2 border-success/20 shadow-sm cursor-pointer active:bg-green-50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-success-light flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-success">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </div>
                      <div className="min-w-0">
                        <p className="text-base font-bold text-gray-800 truncate">
                          {loading.name}
                        </p>
                        <p className="text-sm text-gray-500">
                          {loading.totalItems} matériel(s) · {new Date(loading.createdAt).toLocaleDateString('fr-FR')}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={(e) => handleDelete(e, loading.id!)}
                      className="p-2.5 -mr-1 text-gray-400 active:text-danger transition-colors rounded-xl"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                        <path d="M3 6h18" />
                        <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                        <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {loadings.length === 0 && (
          <div className="text-center py-16 text-gray-400">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-20 h-20 mx-auto mb-4">
              <path d="M9 5H2v7l6.29 6.29c.94.94 2.48.94 3.42 0l3.58-3.58c.94-.94.94-2.48 0-3.42L9 5Z" />
              <path d="M6 9.01V9" />
              <path d="m15 5 6.3 6.3a2.4 2.4 0 0 1 0 3.4L17 19" />
            </svg>
            <p className="text-lg font-semibold text-gray-500">Aucun chargement</p>
            <p className="text-base mt-1">
              Commencez par ajouter du matériel puis créez votre premier chargement
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
