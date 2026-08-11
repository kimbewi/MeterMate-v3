'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  BadgeCheck, 
  PowerOff, 
  Pencil, 
  Trash2, 
  AlertTriangle, 
  Zap, 
  MapPin, 
  Hash 
} from 'lucide-react';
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
      {/* Main Card Container */}
      <div 
        className={`group relative p-5 rounded-2xl border transition-all duration-200 ${
          submeter.is_active 
            ? 'bg-white border-gray-200/80 shadow-sm hover:shadow-md hover:border-gray-300' 
            : 'bg-gray-50/50 border-gray-200 opacity-75 hover:opacity-100'
        }`}
      >
        <div className="flex items-start justify-between gap-4">
          
          <div className="flex items-start gap-3.5 min-w-0">
            
            <div 
              className={`p-2.5 rounded-xl shrink-0 transition-colors mt-0.5 ${
                submeter.is_active 
                  ? 'bg-amber-500/10 text-amber-600' 
                  : 'bg-gray-200/70 text-gray-400'
              }`}
            >
              <Zap size={20} className={submeter.is_active ? 'fill-amber-500/20' : ''} />
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2.5 flex-wrap">
                <h2 className="text-base font-semibold text-gray-900 truncate">
                  {submeter.name}
                </h2>
                
                <span 
                  className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    submeter.is_active 
                      ? 'bg-green-50 text-green-700 border border-green-200/60' 
                      : 'bg-gray-200/60 text-gray-500 border border-gray-300/60'
                  }`}
                >
                  {submeter.is_active ? 'Active' : 'Inactive'}
                </span>
              </div>

              {submeter.location && (
                <div className="flex items-center gap-1.5 text-xs text-gray-500 mt-1">
                  <MapPin size={13} className="text-gray-400 shrink-0" />
                  <span className="truncate">{submeter.location}</span>
                </div>
              )}

              {submeter.meter_identifier && (
                <div className="mt-2.5 inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-gray-100 text-gray-600 text-[11px] font-mono border border-gray-200/60">
                  <Hash size={11} className="text-gray-400 shrink-0" />
                  <span>{submeter.meter_identifier}</span>
                </div>
              )}
            </div>
          </div>
          
          <div className="flex items-center gap-1.5 shrink-0">
            
            <form action={async () => { await toggleSubmeterStatus(submeter.id, submeter.is_active); }}>
              <button 
                type="submit"
                title={submeter.is_active ? 'Deactivate Submeter' : 'Activate Submeter'}
                className={`p-2 rounded-xl border transition-all ${
                  submeter.is_active 
                    ? 'border-green-200/80 bg-green-50/50 text-green-600 hover:bg-green-100/70' 
                    : 'border-gray-200 bg-gray-100 text-gray-400 hover:bg-gray-200 hover:text-gray-600'
                }`}
              >
                {submeter.is_active ? <BadgeCheck size={17} /> : <PowerOff size={17} />}
              </button>
            </form>

            <Link 
              href={`/submeters/${submeter.id}/edit`}
              title="Edit Submeter"
              className="p-2 rounded-xl border border-gray-200 bg-gray-50 text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-all"
            >
              <Pencil size={17} />
            </Link>

            <button 
              onClick={() => setIsModalOpen(true)}
              title="Delete Submeter"
              className="p-2 rounded-xl border border-red-100 bg-red-50/50 text-red-500 hover:bg-red-100 hover:text-red-600 transition-all"
            >
              <Trash2 size={17} />
            </button>
          </div>
        </div>

        {error && (
          <div className="mt-4 p-3 bg-red-50 border border-red-100 rounded-xl text-xs text-red-600 flex items-start gap-2">
            <AlertTriangle size={15} className="mt-0.5 shrink-0" />
            <p className="font-medium">{error}</p>
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-xl border border-gray-100 animate-in zoom-in-95 duration-150">
            <div className="w-10 h-10 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center mb-4">
              <Trash2 size={20} />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-1.5">Delete Submeter?</h3>
            <p className="text-sm text-gray-500 mb-6 leading-relaxed">
              Are you sure you want to permanently remove <strong className="text-gray-800">{submeter.name}</strong>? This action cannot be undone.
            </p>
            
            <div className="flex gap-2.5">
              <button 
                onClick={() => setIsModalOpen(false)}
                disabled={isDeleting}
                className="flex-1 px-4 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-200 transition-colors disabled:opacity-50"
              >
                Cancel
              </button>
              <button 
                onClick={handleDelete}
                disabled={isDeleting}
                className="flex-1 px-4 py-2.5 bg-red-600 text-white rounded-xl text-sm font-medium hover:bg-red-700 transition-colors disabled:opacity-50"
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