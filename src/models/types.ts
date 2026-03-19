export interface Material {
  id?: number;
  reference: string;
  designation: string;
  category: string;
}

export type LoadingStatus = 'in_progress' | 'complete';

export interface Loading {
  id?: number;
  name: string;
  createdAt: Date;
  status: LoadingStatus;
}

export interface LoadingItem {
  id?: number;
  loadingId: number;
  materialId: number;
  expectedQty: number;
  checkedQty: number;
  checked: boolean;
}

export interface LoadingWithProgress extends Loading {
  totalItems: number;
  checkedItems: number;
}
