'use client';

import { useState } from 'react';
import { calculateConsumption } from '@/lib/billing/calculator';
import { saveReading, updateReading } from './actions';
import { CheckCircle2, Pencil } from 'lucide-react';

export default function ReadingForm({ submeter, periodId }: { submeter: any, periodId: string }) {
  const hasExistingReading = !!submeter.existing_reading;
  const [isEditing, setIsEditing] = useState(!hasExistingReading);
  const [current, setCurrent] = useState<string>(
    hasExistingReading ? submeter.existing_reading.current_reading.toString() : ''
  );
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const currentNum = parseFloat(current);
  const consumption = !isNaN(currentNum) && currentNum >= submeter.previous_reading 
    ? calculateConsumption(submeter.previous_reading, currentNum) 
    : 0;

  async function handleSubmit(formData: FormData) {
    setError(null);
    setIsLoading(true);
    try {
      const currentVal = parseFloat(formData.get('current_reading') as string);
      if (currentVal < submeter.previous_reading) {
        throw new Error("Current reading cannot be lower than previous.");
      }
      
      if (hasExistingReading) {
        await updateReading(formData);
      } else {
        await saveReading(formData);
      }
      
      setIsEditing(false);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }

  if (hasExistingReading && !isEditing) {
    return (
      <div className="p-5 rounded-2xl bg-white border border-gray-200 shadow-sm transition-all hover:border-gray-300">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-medium text-gray-900">{submeter.name}</h2>
            <CheckCircle2 className="text-green-500" size={18} />
          </div>
          <button 
            onClick={() => setIsEditing(true)}
            className="p-2 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors"
          >
            <Pencil size={18} />
          </button>
        </div>

        <div className="flex justify-between items-end">
          <div className="flex gap-6">
            <div>
              <p className="text-[10px] uppercase tracking-wider font-semibold text-gray-400 mb-1">Previous</p>
              <p className="font-mono text-sm text-gray-600">{submeter.previous_reading}</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wider font-semibold text-gray-400 mb-1">Current</p>
              <p className="font-mono text-sm font-medium text-gray-900">{submeter.existing_reading.current_reading}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-[10px] uppercase tracking-wider font-semibold text-gray-400 mb-1">Consumption</p>
            <p className="font-mono font-bold text-lg text-black">{submeter.existing_reading.consumption_kwh} <span className="text-sm font-normal text-gray-500">kWh</span></p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form action={handleSubmit} className="p-5 rounded-2xl bg-white border border-blue-100 shadow-md ring-1 ring-blue-50 transition-all">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-medium text-gray-900">{submeter.name}</h2>
        {hasExistingReading && (
          <button 
            type="button" 
            onClick={() => {
              setIsEditing(false);
              setCurrent(submeter.existing_reading.current_reading.toString());
              setError(null);
            }}
            className="text-sm text-gray-500 hover:text-black font-medium"
          >
            Cancel
          </button>
        )}
      </div>
      
      <input type="hidden" name="submeter_id" value={submeter.id} />
      <input type="hidden" name="billing_period_id" value={periodId} />
      <input type="hidden" name="previous_reading" value={submeter.previous_reading} />
      {hasExistingReading && (
        <input type="hidden" name="reading_id" value={submeter.existing_reading.id} />
      )}

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-gray-50 p-3 rounded-xl border border-gray-200 opacity-70">
          <p className="text-xs font-medium text-gray-500 mb-1">Previous Reading</p>
          <p className="font-mono text-gray-900">{submeter.previous_reading}</p>
        </div>
        
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">Current Reading</label>
          <input 
            type="number"
            name="current_reading"
            step="0.01"
            value={current}
            onChange={(e) => setCurrent(e.target.value)}
            required
            autoFocus={hasExistingReading}
            className="block w-full font-mono rounded-xl border-gray-300 bg-white p-2.5 text-gray-900 focus:border-blue-600 focus:ring-blue-600 outline-none border transition-colors shadow-sm"
            placeholder="0.00"
          />
        </div>
      </div>

      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
        <div>
          <p className="text-xs font-medium text-gray-500">Calculated Consumption</p>
          <p className="font-mono font-semibold text-xl text-black">
            {consumption} <span className="text-sm font-normal text-gray-500">kWh</span>
          </p>
        </div>
        <button 
          type="submit"
          disabled={isLoading}
          className="bg-black text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-800 transition-colors disabled:bg-gray-400"
        >
          {isLoading ? 'Saving...' : (hasExistingReading ? 'Update' : 'Save')}
        </button>
      </div>
      
      {error && (
        <div className="mt-3 p-3 bg-red-50 border border-red-100 rounded-lg">
          <p className="text-red-600 text-sm">{error}</p>
        </div>
      )}
    </form>
  );
}