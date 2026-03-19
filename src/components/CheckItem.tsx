import type { LoadingItem, Material } from '../models/types';

interface Props {
  item: LoadingItem & { material?: Material };
  onToggle: (itemId: number, checked: boolean, checkedQty: number) => void;
}

export default function CheckItem({ item, onToggle }: Props) {
  const isComplete = item.checked;

  function handleCheck() {
    if (isComplete) {
      onToggle(item.id!, false, 0);
    } else {
      onToggle(item.id!, true, item.expectedQty);
    }
  }

  function handleQtyChange(value: string) {
    const qty = Math.max(0, parseInt(value) || 0);
    const checked = qty >= item.expectedQty;
    onToggle(item.id!, checked, qty);
  }

  return (
    <div
      className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-colors ${
        isComplete
          ? 'bg-success-light/30 border-success/30'
          : 'bg-white border-gray-200'
      }`}
    >
      <button
        onClick={handleCheck}
        className={`flex-shrink-0 w-11 h-11 rounded-full border-[3px] flex items-center justify-center transition-all active:scale-90 ${
          isComplete
            ? 'bg-success border-success text-white'
            : 'border-gray-300 active:border-primary'
        }`}
      >
        {isComplete && (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        )}
      </button>

      <div className="flex-1 min-w-0">
        <p className={`text-base font-semibold truncate ${isComplete ? 'text-success' : 'text-gray-800'}`}>
          {item.material?.designation ?? `Matériel #${item.materialId}`}
        </p>
        <p className="text-sm text-gray-500 mt-0.5">
          {item.material?.reference} {item.material?.category ? `· ${item.material.category}` : ''}
        </p>
      </div>

      <div className="flex items-center gap-1.5 flex-shrink-0">
        <input
          type="number"
          min={0}
          value={item.checkedQty}
          onChange={(e) => handleQtyChange(e.target.value)}
          className={`w-14 h-11 text-center text-base font-semibold border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary ${
            isComplete ? 'border-success/30 bg-success-light/20' : 'border-gray-300'
          }`}
        />
        <span className="text-sm text-gray-400 font-medium">/ {item.expectedQty}</span>
      </div>
    </div>
  );
}
