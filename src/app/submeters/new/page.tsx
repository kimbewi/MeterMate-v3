import { addSubmeter } from '../actions';
import Link from 'next/link';

export default function NewSubmeterPage() {
  return (
    <main className="max-w-md mx-auto p-6 pb-20 min-h-screen bg-gray-50">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">Add Submeter</h1>
        <Link href="/submeters" className="text-sm text-gray-500 hover:text-black transition-colors font-medium">
          Cancel
        </Link>
      </div>

      <form 
        action={addSubmeter} 
        className="space-y-6 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm"
      >
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1.5">
            Submeter Name
          </label>
          <input 
            type="text" 
            id="name" 
            name="name" 
            required 
            className="block w-full rounded-xl border-gray-200 bg-gray-50 p-3.5 text-gray-900 focus:border-black focus:ring-black focus:bg-white transition-colors outline-none border" 
            placeholder="e.g., Room 1" 
          />
        </div>

        <div>
          <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1.5">
            Location
          </label>
          <input 
            type="text" 
            id="location" 
            name="location" 
            className="block w-full rounded-xl border-gray-200 bg-gray-50 p-3.5 text-gray-900 focus:border-black focus:ring-black focus:bg-white transition-colors outline-none border" 
            placeholder="e.g., Second Floor" 
          />
        </div>

        <div>
          <label htmlFor="meter_identifier" className="block text-sm font-medium text-gray-700 mb-1.5">
            Meter ID (Optional)
          </label>
          <input 
            type="text" 
            id="meter_identifier" 
            name="meter_identifier" 
            className="block w-full rounded-xl border-gray-200 bg-gray-50 p-3.5 text-gray-900 focus:border-black focus:ring-black focus:bg-white transition-colors outline-none border" 
            placeholder="e.g., SM-001" 
          />
        </div>

        {/* NEW: Optional Tenant Email Field (No submeter default value needed here!) */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
            Tenant Email (Optional)
          </label>
          <input 
            type="email" 
            id="email" 
            name="email" 
            className="block w-full rounded-xl border-gray-200 bg-gray-50 p-3.5 text-gray-900 focus:border-black focus:ring-black focus:bg-white transition-colors outline-none border" 
            placeholder="tenant@example.com" 
          />
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1.5">
            Description (Optional)
          </label>
          <textarea 
            id="description" 
            name="description" 
            rows={3} 
            className="block w-full rounded-xl border-gray-200 bg-gray-50 p-3.5 text-gray-900 focus:border-black focus:ring-black focus:bg-white transition-colors outline-none border resize-none" 
            placeholder="Additional details..."
          ></textarea>
        </div>

        <button 
          type="submit" 
          className="w-full bg-black text-white p-4 rounded-xl font-medium hover:bg-gray-800 transition-colors mt-2"
        >
          Save Submeter
        </button>
      </form>
    </main>
  );
}