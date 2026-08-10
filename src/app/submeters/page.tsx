import { getSubmeters } from './actions';
import { Plus } from 'lucide-react';
import Link from 'next/link';
import SubmeterCard from './SubmeterCard';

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
        {submeters.map((submeter) => (
          <SubmeterCard key={submeter.id} submeter={submeter} />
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