import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db';
import type { Material } from '../models/types';

export function useMaterials(searchTerm = '') {
  const materials = useLiveQuery(() => {
    if (!searchTerm) {
      return db.materials.orderBy('designation').toArray();
    }
    const lower = searchTerm.toLowerCase();
    return db.materials
      .orderBy('designation')
      .filter(
        (m) =>
          m.designation.toLowerCase().includes(lower) ||
          m.reference.toLowerCase().includes(lower) ||
          m.category.toLowerCase().includes(lower),
      )
      .toArray();
  }, [searchTerm]);

  async function addMaterial(material: Omit<Material, 'id'>) {
    return db.materials.add(material);
  }

  async function updateMaterial(id: number, changes: Partial<Material>) {
    return db.materials.update(id, changes);
  }

  async function deleteMaterial(id: number) {
    return db.materials.delete(id);
  }

  async function bulkAddMaterials(materials: Omit<Material, 'id'>[]) {
    return db.materials.bulkAdd(materials);
  }

  return {
    materials: materials ?? [],
    addMaterial,
    updateMaterial,
    deleteMaterial,
    bulkAddMaterials,
  };
}
