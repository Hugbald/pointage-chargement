import { useParams, useNavigate } from 'react-router-dom';
import { useLoadingDetail } from '../hooks/useLoadings';
import CheckItem from '../components/CheckItem';
import ProgressBar from '../components/ProgressBar';

export default function CheckLoadingPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const loadingId = parseInt(id!, 10);
  const { loading, items, toggleItem, validateLoading } =
    useLoadingDetail(loadingId);

  if (!loading) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-400">
        <p className="text-base">Chargement introuvable</p>
      </div>
    );
  }

  const checkedCount = items.filter((i) => i.checked).length;
  const totalCount = items.length;
  const isComplete = checkedCount === totalCount && totalCount > 0;

  async function handleValidate() {
    await validateLoading();
    navigate('/');
  }

  return (
    <div className="flex-1 flex flex-col">
      <header className="bg-primary text-white px-5 py-5">
        <div className="flex items-center gap-3 mb-3">
          <button
            onClick={() => navigate('/')}
            className="p-2 -ml-2 active:bg-white/10 rounded-xl transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <div className="flex-1 min-w-0">
            <h1 className="text-xl font-bold truncate">{loading.name}</h1>
            <p className="text-sm text-blue-200 mt-0.5">
              {loading.status === 'complete' ? 'Terminé' : 'En cours'}
            </p>
          </div>
        </div>
        <ProgressBar
          checked={checkedCount}
          total={totalCount}
          className="[&_*]:text-white [&_.bg-gray-200]:bg-white/20"
        />
      </header>

      <div className="flex-1 p-4 space-y-3 overflow-y-auto">
        {items.map((item) => (
          <CheckItem key={item.id} item={item} onToggle={toggleItem} />
        ))}
      </div>

      {isComplete && loading.status !== 'complete' && (
        <div className="p-4 pt-0">
          <button
            onClick={handleValidate}
            className="w-full bg-success text-white rounded-2xl py-4 text-base font-bold active:bg-green-700 transition-all active:scale-[0.98] flex items-center justify-center gap-2.5 shadow-md"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            Valider le chargement
          </button>
        </div>
      )}

      {loading.status === 'complete' && (
        <div className="p-4 pt-0">
          <div className="bg-success-light text-success rounded-2xl p-5 text-center">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10 mx-auto mb-2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            <p className="text-lg font-bold">Chargement complet</p>
          </div>
        </div>
      )}
    </div>
  );
}
