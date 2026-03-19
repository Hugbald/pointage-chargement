import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db';
import type {
  LoadingItem,
  LoadingWithProgress,
} from '../models/types';

export function useLoadings() {
  const loadingsWithProgress = useLiveQuery(async () => {
    const loadings = await db.loadings.orderBy('createdAt').reverse().toArray();
    const results: LoadingWithProgress[] = [];

    for (const loading of loadings) {
      const items = await db.loadingItems
        .where('loadingId')
        .equals(loading.id!)
        .toArray();
      results.push({
        ...loading,
        totalItems: items.length,
        checkedItems: items.filter((i) => i.checked).length,
      });
    }
    return results;
  });

  async function createLoading(
    name: string,
    items: { materialId: number; expectedQty: number }[],
  ) {
    const loadingId = await db.loadings.add({
      name,
      createdAt: new Date(),
      status: 'in_progress',
    });

    const loadingItems: Omit<LoadingItem, 'id'>[] = items.map((item) => ({
      loadingId: loadingId as number,
      materialId: item.materialId,
      expectedQty: item.expectedQty,
      checkedQty: 0,
      checked: false,
    }));

    await db.loadingItems.bulkAdd(loadingItems);
    return loadingId;
  }

  async function deleteLoading(id: number) {
    await db.loadingItems.where('loadingId').equals(id).delete();
    await db.loadings.delete(id);
  }

  return {
    loadings: loadingsWithProgress ?? [],
    createLoading,
    deleteLoading,
  };
}

export function useLoadingDetail(loadingId: number) {
  const loading = useLiveQuery(
    () => db.loadings.get(loadingId),
    [loadingId],
  );

  const items = useLiveQuery(async () => {
    const loadingItems = await db.loadingItems
      .where('loadingId')
      .equals(loadingId)
      .toArray();

    const materialIds = loadingItems.map((i) => i.materialId);
    const materials = await db.materials
      .where('id')
      .anyOf(materialIds)
      .toArray();
    const materialMap = new Map(materials.map((m) => [m.id!, m]));

    return loadingItems.map((item) => ({
      ...item,
      material: materialMap.get(item.materialId),
    }));
  }, [loadingId]);

  async function toggleItem(itemId: number, checked: boolean, checkedQty: number) {
    await db.loadingItems.update(itemId, { checked, checkedQty });

    const allItems = await db.loadingItems
      .where('loadingId')
      .equals(loadingId)
      .toArray();
    const allChecked = allItems.every((i) => i.checked);

    if (allChecked) {
      await db.loadings.update(loadingId, { status: 'complete' });
    } else {
      await db.loadings.update(loadingId, { status: 'in_progress' });
    }
  }

  async function validateLoading() {
    await db.loadings.update(loadingId, { status: 'complete' });
  }

  return {
    loading,
    items: items ?? [],
    toggleItem,
    validateLoading,
  };
}
