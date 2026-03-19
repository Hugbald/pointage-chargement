interface Props {
  checked: number;
  total: number;
  className?: string;
}

export default function ProgressBar({ checked, total, className = '' }: Props) {
  const percent = total === 0 ? 0 : Math.round((checked / total) * 100);
  const isComplete = checked === total && total > 0;

  return (
    <div className={className}>
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm font-semibold text-gray-600">
          {checked}/{total} pointés
        </span>
        <span
          className={`text-sm font-bold ${
            isComplete ? 'text-success' : 'text-primary'
          }`}
        >
          {percent}%
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3.5">
        <div
          className={`h-3.5 rounded-full transition-all duration-300 ${
            isComplete ? 'bg-success' : 'bg-primary-light'
          }`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
