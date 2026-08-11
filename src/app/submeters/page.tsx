import { getSubmeters } from './actions';
import { Plus } from 'lucide-react';
import Link from 'next/link';
import SubmeterCard from './SubmeterCard';

export default async function SubmetersPage() {
  const submeters = await getSubmeters();

  return (
    <main className="max-w-4xl mx-auto p-6 pb-20 bg-gray-50 min-h-screen">
      {/* Header Section */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">Submeters</h1>
        <Link 
          href="/submeters/new" 
          className="bg-black text-white p-2 rounded-full hover:bg-gray-800 transition-colors shadow-sm"
        >
          <Plus size={20} />
        </Link>
      </div>

      {submeters.length === 0 ? (
        <div className="w-full text-center p-12 text-gray-400 border border-dashed border-gray-300 rounded-2xl bg-transparent">
          No submeters found. Tap the + button to add one.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {submeters.map((submeter) => (
            <SubmeterCard key={submeter.id} submeter={submeter} />
          ))}
        </div>
      )}
    </main>
  );
}