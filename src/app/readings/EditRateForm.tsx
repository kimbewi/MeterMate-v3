'use client';

import { useState } from 'react';
import { Pencil, Check, X } from 'lucide-react';
import { updateBillingRate } from './actions';

export default function EditRateForm({ periodId, periodName, initialRate }: { periodId: string, periodName: string, initialRate: number }) {
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSave(formData: FormData) {
    setIsLoading(true);
    try {
      await updateBillingRate(formData);
      setIsEditing(false);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }

  if (!isEditing) {
    return (
      <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
        <p>Period: {periodName} @ ₱{initialRate}/kWh</p>
        <button 
          onClick={() => setIsEditing(true)} 
          className="p-1 text-gray-400 hover:text-black hover:bg-gray-200 rounded transition-colors"
        >
          <Pencil size={14} />
        </button>
      </div>
    );
  }

  return (
    <form action={handleSave} className="flex items-center gap-2 mt-1">
      <input type="hidden" name="period_id" value={periodId} />
      <p className="text-sm text-gray-500">Period: {periodName} @ ₱</p>
      
      <input
        type="number"
        name="rate"
        step="0.0001"
        defaultValue={initialRate}
        required
        autoFocus
        className="w-20 px-2 py-0.5 text-sm border border-gray-300 rounded-md outline-none focus:border-black font-mono bg-white text-black shadow-sm"
      />
      
      <p className="text-sm text-gray-500">/kWh</p>
      
      <button 
        type="submit" 
        disabled={isLoading} 
        className="p-1 text-green-600 hover:bg-green-50 rounded-md transition-colors disabled:opacity-50"
      >
        <Check size={16} strokeWidth={3} />
      </button>
      
      <button 
        type="button" 
        onClick={() => setIsEditing(false)} 
        className="p-1 text-gray-400 hover:bg-gray-100 rounded-md transition-colors"
      >
        <X size={16} strokeWidth={3} />
      </button>
    </form>
  );
}