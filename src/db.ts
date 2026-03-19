import Dexie, { type Table } from 'dexie';
import type { Material, Loading, LoadingItem } from './models/types';

class LogistiqueDB extends Dexie {
  materials!: Table<Material, number>;
  loadings!: Table<Loading, number>;
  loadingItems!: Table<LoadingItem, number>;

  constructor() {
    super('LogistiqueDB');

    this.version(1).stores({
      materials: '++id, reference, designation, category',
      loadings: '++id, name, createdAt, status',
      loadingItems: '++id, loadingId, materialId',
    });
  }
}

export const db = new LogistiqueDB();
