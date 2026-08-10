'use client';

import { useState } from 'react';
import Link from 'next/link';
import { BadgeCheck, PowerOff, Pencil, Trash2, AlertTriangle } from 'lucide-react';
import { Submeter } from '@/types/submeter';
import { toggleSubmeterStatus, deleteSubmeter } from './actions';

export default function SubmeterCard({ submeter }: { submeter: Submeter }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleDelete() {
    setIsDeleting(true);
    setError(null);
    try {
      await deleteSubmeter(submeter.id);
    } catch (err: any) {
      setError(err.message);
      setIsDeleting(false);
      setIsModalOpen(false); 
    }
  }

  return (
    <>
      <div className={`p-5 rounded-2xl border transition-all ${submeter.is_active ? 'bg-white border-gray-100 shadow-sm' : 'bg-transparent border-gray-200 opacity-60'}`}>
        <div className="flex justify-between items-start">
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
          
          <div className="flex items-center gap-2 flex-wrap justify-end max-w-[120px]">
            <Link 
              href={`/submeters/${submeter.id}/edit`}
              className="p-2.5 rounded-full text-gray-400 bg-gray-100 hover:bg-gray-200 hover:text-gray-900 transition-colors"
            >
              <Pencil size={18} />
            </Link>

            <button 
              onClick={() => setIsModalOpen(true)}
              className="p-2.5 rounded-full text-red-400 bg-red-50 hover:bg-red-100 hover:text-red-600 transition-colors"
            >
              <Trash2 size={18} />
            </button>

            <form action={async () => { await toggleSubmeterStatus(submeter.id, submeter.is_active); }}>
              <button 
                type="submit"
                className={`p-2.5 rounded-full transition-colors ${submeter.is_active ? 'text-green-700 bg-green-50 hover:bg-green-100' : 'text-gray-400 bg-gray-100 hover:bg-gray-200'}`}
              >
                {submeter.is_active ? <BadgeCheck size={20} /> : <PowerOff size={20} />}
              </button>
            </form>
          </div>
        </div>

        {error && (
          <div className="mt-4 p-3 bg-red-50 border border-red-100 rounded-lg text-sm text-red-600 flex items-start gap-2">
            <AlertTriangle size={16} className="mt-0.5 shrink-0" />
            <p>{error}</p>
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-xl animate-in fade-in zoom-in duration-200">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Delete Submeter?</h3>
            <p className="text-sm text-gray-500 mb-6">
              Are you sure you want to delete <strong>{submeter.name}</strong>? This action cannot be undone.
            </p>
            
            <div className="flex gap-3">
              <button 
                onClick={() => setIsModalOpen(false)}
                disabled={isDeleting}
                className="flex-1 px-4 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors disabled:opacity-50"
              >
                Cancel
              </button>
              <button 
                onClick={handleDelete}
                disabled={isDeleting}
                className="flex-1 px-4 py-3 bg-red-600 text-white rounded-xl font-medium hover:bg-red-700 transition-colors disabled:opacity-50"
              >
                {isDeleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}