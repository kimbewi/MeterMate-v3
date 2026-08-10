import { getSubmeters, toggleSubmeterStatus } from './actions';
import { Submeter } from '@/types/submeter';
import { BadgeCheck, PowerOff, Plus } from 'lucide-react';
import Link from 'next/link';

export default async function SubmetersPage() {
  const submeters = await getSubmeters();

  return (
    <main className="max-w-md mx-auto p-6 pb-20 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">Submeters</h1>
        <Link 
          href="/submeters/new" 
          className="bg-black text-white p-2 rounded-full hover:bg-gray-800 transition-colors shadow-sm"
        >
          <Plus size={20} />
        </Link>
      </div>

      <div className="space-y-3">
        {submeters.map((submeter: Submeter) => (
          <div 
            key={submeter.id} 
            className={`p-5 rounded-2xl border transition-all ${submeter.is_active ? 'bg-white border-gray-100 shadow-sm' : 'bg-transparent border-gray-200 opacity-60'}`}
          >
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-lg font-medium text-gray-900">{submeter.name}</h2>
                {submeter.location && (
                  <p className="text-sm text-gray-500 mt-1">{submeter.location}</p>
                )}
                {submeter.meter_identifier && (
                  <div className="mt-3 text-xs font-mono bg-gray-100 text-gray-600 inline-block px-2 py-1 rounded-md">
                    ID: {submeter.meter_identifier}
                  </div>
                )}
              </div>
              
              <form action={async () => {
                'use server';
                await toggleSubmeterStatus(submeter.id, submeter.is_active);
              }}>
                <button 
                  type="submit"
                  className={`p-2.5 rounded-full transition-colors ${submeter.is_active ? 'text-green-700 bg-green-50 hover:bg-green-100' : 'text-gray-400 bg-gray-100 hover:bg-gray-200'}`}
                >
                  {submeter.is_active ? <BadgeCheck size={20} /> : <PowerOff size={20} />}
                </button>
              </form>
            </div>
          </div>
        ))}

        {submeters.length === 0 && (
          <div className="text-center p-10 text-gray-400 border border-dashed border-gray-300 rounded-2xl bg-transparent">
            No submeters found. Tap the + button to add one.
          </div>
        )}
      </div>
    </main>
  );
}