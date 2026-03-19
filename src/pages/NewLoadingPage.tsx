import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMaterials } from '../hooks/useMaterials';
import { useLoadings } from '../hooks/useLoadings';

interface SelectedItem {
  materialId: number;
  expectedQty: number;
}

export default function NewLoadingPage() {
  const navigate = useNavigate();
  const { materials } = useMaterials();
  const { createLoading } = useLoadings();
  const [name, setName] = useState('');
  const [selected, setSelected] = useState<Map<number, SelectedItem>>(new Map());
  const [search, setSearch] = useState('');

  function toggleMaterial(materialId: number) {
    const next = new Map(selected);
    if (next.has(materialId)) {
      next.delete(materialId);
    } else {
      next.set(materialId, { materialId, expectedQty: 1 });
    }
    setSelected(next);
  }

  function setQty(materialId: number, qty: number) {
    const next = new Map(selected);
    const item = next.get(materialId);
    if (item) {
      next.set(materialId, { ...item, expectedQty: Math.max(1, qty) });
      setSelected(next);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || selected.size === 0) return;

    const items = Array.from(selected.values());
    await createLoading(name.trim(), items);
    navigate('/');
  }

  const filteredMaterials = search
    ? materials.filter(
        (m) =>
          m.designation.toLowerCase().includes(search.toLowerCase()) ||
          m.reference.toLowerCase().includes(search.toLowerCase()),
      )
    : materials;

  return (
    <div className="flex-1 flex flex-col">
      <header className="bg-primary text-white px-5 py-5">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/')}
            className="p-2 -ml-2 active:bg-white/10 rounded-xl transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <h1 className="text-xl font-bold">Nouveau chargement</h1>
        </div>
      </header>

      <form onSubmit={handleSubmit} className="flex-1 flex flex-col p-4 space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-600 mb-1.5">
            Nom du chargement *
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="Ex: Chargement camion A"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-600 mb-1.5">
            Sélectionner le matériel ({selected.size} sélectionné{selected.size > 1 ? 's' : ''})
          </label>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filtrer le matériel..."
            className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>

        <div className="flex-1 space-y-2.5 overflow-y-auto -mx-1 px-1">
          {filteredMaterials.map((mat) => {
            const isSelected = selected.has(mat.id!);
            const item = selected.get(mat.id!);

            return (
              <div
                key={mat.id}
                onClick={() => toggleMaterial(mat.id!)}
                className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-colors cursor-pointer active:scale-[0.98] ${
                  isSelected
                    ? 'bg-blue-50 border-primary/40'
                    : 'bg-white border-gray-200'
                }`}
              >
                <div
                  className={`flex-shrink-0 w-8 h-8 rounded-lg border-[3px] flex items-center justify-center transition-colors ${
                    isSelected
                      ? 'bg-primary border-primary text-white'
                      : 'border-gray-300'
                  }`}
                >
                  {isSelected && (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-base font-semibold text-gray-800 truncate">
                    {mat.designation}
                  </p>
                  <p className="text-sm text-gray-500">
                    {mat.reference}
                    {mat.category ? ` · ${mat.category}` : ''}
                  </p>
                </div>

                {isSelected && (
                  <div
                    className="flex items-center gap-2 flex-shrink-0"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      onClick={() => setQty(mat.id!, (item?.expectedQty ?? 1) - 1)}
                      className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-lg font-bold text-gray-600 active:bg-gray-200"
                    >
                      -
                    </button>
                    <input
                      type="number"
                      min={1}
                      value={item!.expectedQty}
                      onChange={(e) =>
                        setQty(mat.id!, parseInt(e.target.value) || 1)
                      }
                      className="w-14 h-10 text-center text-base font-bold border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <button
                      type="button"
                      onClick={() => setQty(mat.id!, (item?.expectedQty ?? 1) + 1)}
                      className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-lg font-bold text-gray-600 active:bg-gray-200"
                    >
                      +
                    </button>
                  </div>
                )}
              </div>
            );
          })}

          {filteredMaterials.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              <p className="text-base">Aucun matériel trouvé</p>
              <p className="text-sm mt-1">
                Ajoutez du matériel depuis l'onglet Matériel
              </p>
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={!name.trim() || selected.size === 0}
          className="w-full bg-primary text-white rounded-2xl py-4 text-base font-bold active:bg-primary-dark transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Créer le chargement ({selected.size} matériel{selected.size > 1 ? 's' : ''})
        </button>
      </form>
    </div>
  );
}
