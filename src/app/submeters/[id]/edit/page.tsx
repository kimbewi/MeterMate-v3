import { getSubmeter, updateSubmeter } from '../../actions';
import Link from 'next/link';

export default async function EditSubmeterPage({ params }: { params: { id: string } }) {
  const resolvedParams = await params; 
  
  let submeter;
  try {
    submeter = await getSubmeter(resolvedParams.id);
  } catch (error: any) {
    console.error("FAILED TO FETCH SUBMETER:", error.message);
    return (
      <div className="p-8 text-center text-red-600">
        Error loading submeter. Check your VS Code terminal for details!
      </div>
    );
  }

  const updateAction = updateSubmeter.bind(null, submeter.id);

  return (
    <main className="max-w-md mx-auto p-6 pb-20 min-h-screen bg-gray-50">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">Edit Submeter</h1>
        <Link href="/submeters" className="text-sm text-gray-500 hover:text-black transition-colors font-medium">
          Cancel
        </Link>
      </div>

      <form action={updateAction} className="space-y-6 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1.5">Submeter Name *</label>
          <input type="text" id="name" name="name" required defaultValue={submeter.name} className="block w-full rounded-xl border-gray-200 bg-gray-50 p-3.5 text-gray-900 focus:border-black outline-none border" />
        </div>
        <div>
          <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-1.5">Location (Optional)</label>
          <input type="text" id="location" name="location" defaultValue={submeter.location || ''} className="block w-full rounded-xl border-gray-200 bg-gray-50 p-3.5 text-gray-900 focus:border-black outline-none border" />
        </div>
        <div>
          <label htmlFor="meter_identifier" className="block text-sm font-medium text-gray-700 mb-1.5">Meter ID (Optional)</label>
          <input type="text" id="meter_identifier" name="meter_identifier" defaultValue={submeter.meter_identifier || ''} className="block w-full rounded-xl border-gray-200 bg-gray-50 p-3.5 text-gray-900 focus:border-black outline-none border" />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
            Tenant Email (Optional)
          </label>
          <input
            type="email"
            id="email"
            name="email"
            defaultValue={submeter?.email || ''} // Use defaultValue="" for new/page.tsx
            className="block w-full rounded-xl border-gray-200 bg-gray-50 p-3.5 text-gray-900 focus:border-black focus:ring-black focus:bg-white transition-colors outline-none border"
            placeholder="tenant@example.com"
          />
        </div>
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1.5">Description (Optional)</label>
          <textarea id="description" name="description" rows={3} defaultValue={submeter.description || ''} className="block w-full rounded-xl border-gray-200 bg-gray-50 p-3.5 text-gray-900 focus:border-black outline-none border resize-none"></textarea>
        </div>
        <button type="submit" className="w-full bg-black text-white p-4 rounded-xl font-medium mt-2">Update Submeter</button>
      </form>
    </main>
  );
}