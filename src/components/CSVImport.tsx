import { useRef } from 'react';
import Papa from 'papaparse';
import type { Material } from '../models/types';

interface Props {
  onImport: (materials: Omit<Material, 'id'>[]) => void;
}

export default function CSVImport({ onImport }: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    Papa.parse<Record<string, string>>(file, {
      header: true,
      delimiter: ';',
      skipEmptyLines: true,
      complete(results) {
        const materials: Omit<Material, 'id'>[] = results.data
          .filter((row) => row.reference && row.designation)
          .map((row) => ({
            reference: row.reference.trim(),
            designation: row.designation.trim(),
            category: (row.category || '').trim(),
          }));

        if (materials.length > 0) {
          onImport(materials);
        }

        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
      },
    });
  }

  return (
    <div>
      <input
        ref={fileInputRef}
        type="file"
        accept=".csv"
        onChange={handleFileChange}
        className="hidden"
        id="csv-input"
      />
      <label
        htmlFor="csv-input"
        className="inline-flex items-center gap-2 bg-white border-2 border-gray-300 text-gray-700 rounded-xl px-4 min-h-[48px] text-base font-semibold active:bg-gray-100 transition-colors cursor-pointer"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="17 8 12 3 7 8" />
          <line x1="12" x2="12" y1="3" y2="15" />
        </svg>
        CSV
      </label>
    </div>
  );
}
