'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Calendar } from 'lucide-react';

interface PeriodOption {
  id: string;
  period: string;
  status: string;
}

export default function PeriodSelector({
  periods,
  currentPeriodId,
}: {
  periods: PeriodOption[];
  currentPeriodId?: string;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleSelect = (id: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('periodId', id);
    router.push(`/readings?${params.toString()}`);
  };

  return (
    <div className="relative inline-block w-full sm:w-auto mb-4">
      <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-3 py-2 shadow-sm focus-within:ring-2 focus-within:ring-black">
        <Calendar size={16} className="text-gray-400 shrink-0" />
        <select
          value={currentPeriodId || ''}
          onChange={(e) => handleSelect(e.target.value)}
          className="bg-transparent text-sm font-medium text-gray-800 focus:outline-none w-full cursor-pointer pr-4"
        >
          {periods.map((p) => (
            <option key={p.id} value={p.id}>
              {p.period} ({p.status})
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}