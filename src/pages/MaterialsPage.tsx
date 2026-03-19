import { useState } from 'react';
import { useMaterials } from '../hooks/useMaterials';
import MaterialForm from '../components/MaterialForm';
import CSVImport from '../components/CSVImport';
import type { Material } from '../models/types';

export default function MaterialsPage() {
  const [search, setSearch] = useState('');
  const { materials, addMaterial, updateMaterial, deleteMaterial, bulkAddMaterials } =
    useMaterials(search);
  const [editing, setEditing] = useState<Material | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [importCount, setImportCount] = useState<number | null>(null);

  async function handleSave(data: Omit<Material, 'id'>) {
    if (editing?.id) {
      await updateMaterial(editing.id, data);
    } else {
      await addMaterial(data);
    }
    setShowForm(false);
    setEditing(null);
  }

  async function handleDelete(id: number) {
    if (confirm('Supprimer ce matériel ?')) {
      await deleteMaterial(id);
    }
  }

  async function handleImport(imported: Omit<Material, 'id'>[]) {
    await bulkAddMaterials(imported);
    setImportCount(imported.length);
    setTimeout(() => setImportCount(null), 3000);
  }

  return (
    <div className="flex-1 flex flex-col">
      <header className="bg-primary text-white px-5 py-5">
        <h1 className="text-xl font-bold">Gestion du matériel</h1>
        <p className="text-sm text-blue-200 mt-0.5">{materials.length} référence(s)</p>
      </header>

      <div className="p-4 space-y-3 flex-1">
        <div className="flex gap-2">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher..."
            className="flex-1 border-2 border-gray-300 rounded-xl px-4 min-h-[48px] text-base focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
          <CSVImport onImport={handleImport} />
        </div>

        {importCount !== null && (
          <div className="bg-success-light text-success rounded-xl px-4 py-3 text-base font-semibold">
            {importCount} matériel(s) importé(s)
          </div>
        )}

        {!showForm && (
          <button
            onClick={() => {
              setEditing(null);
              setShowForm(true);
            }}
            className="w-full bg-primary text-white rounded-xl py-3.5 text-base font-bold active:bg-primary-dark transition-colors flex items-center justify-center gap-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
              <line x1="12" x2="12" y1="5" y2="19" />
              <line x1="5" x2="19" y1="12" y2="12" />
            </svg>
            Ajouter du matériel
          </button>
        )}

        {showForm && (
          <MaterialForm
            material={editing ?? undefined}
            onSave={handleSave}
            onCancel={() => {
              setShowForm(false);
              setEditing(null);
            }}
          />
        )}

        <div className="space-y-2.5">
          {materials.map((mat) => (
            <div
              key={mat.id}
              className="bg-white rounded-2xl p-4 border-2 border-gray-200 flex items-center gap-3"
            >
              <div className="flex-1 min-w-0">
                <p className="text-base font-semibold text-gray-800 truncate">
                  {mat.designation}
                </p>
                <p className="text-sm text-gray-500 mt-0.5">
                  {mat.reference}
                  {mat.category ? ` · ${mat.category}` : ''}
                </p>
              </div>
              <div className="flex gap-1 flex-shrink-0">
                <button
                  onClick={() => {
                    setEditing(mat);
                    setShowForm(true);
                  }}
                  className="p-3 text-gray-400 active:text-primary active:bg-blue-50 transition-colors rounded-xl"
                  title="Modifier"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                    <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
                    <path d="m15 5 4 4" />
                  </svg>
                </button>
                <button
                  onClick={() => handleDelete(mat.id!)}
                  className="p-3 text-gray-400 active:text-danger active:bg-red-50 transition-colors rounded-xl"
                  title="Supprimer"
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

          {materials.length === 0 && !showForm && (
            <div className="text-center py-16 text-gray-400">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-16 h-16 mx-auto mb-3">
                <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                <path d="m3.3 7 8.7 5 8.7-5" />
                <path d="M12 22V12" />
              </svg>
              <p className="text-base font-medium">Aucun matériel</p>
              <p className="text-sm mt-1">Ajoutez du matériel ou importez un CSV</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
