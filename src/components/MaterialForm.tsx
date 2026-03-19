import { useState, useEffect } from 'react';
import type { Material } from '../models/types';

interface Props {
  material?: Material;
  onSave: (data: Omit<Material, 'id'>) => void;
  onCancel: () => void;
}

export default function MaterialForm({ material, onSave, onCancel }: Props) {
  const [reference, setReference] = useState('');
  const [designation, setDesignation] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    if (material) {
      setReference(material.reference);
      setDesignation(material.designation);
      setCategory(material.category);
    }
  }, [material]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!reference.trim() || !designation.trim()) return;
    onSave({
      reference: reference.trim(),
      designation: designation.trim(),
      category: category.trim(),
    });
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-5 shadow-sm space-y-4">
      <h3 className="text-lg font-bold text-gray-800">
        {material ? 'Modifier le matériel' : 'Ajouter du matériel'}
      </h3>

      <div>
        <label className="block text-sm font-semibold text-gray-600 mb-1.5">
          Référence *
        </label>
        <input
          type="text"
          value={reference}
          onChange={(e) => setReference(e.target.value)}
          className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          placeholder="REF-001"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-600 mb-1.5">
          Désignation *
        </label>
        <input
          type="text"
          value={designation}
          onChange={(e) => setDesignation(e.target.value)}
          className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          placeholder="Nom du matériel"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-600 mb-1.5">
          Catégorie
        </label>
        <input
          type="text"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          placeholder="Catégorie"
        />
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          className="flex-1 bg-primary text-white rounded-xl py-3.5 text-base font-bold active:bg-primary-dark transition-colors"
        >
          {material ? 'Modifier' : 'Ajouter'}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 bg-gray-100 text-gray-700 rounded-xl py-3.5 text-base font-bold active:bg-gray-200 transition-colors"
        >
          Annuler
        </button>
      </div>
    </form>
  );
}
