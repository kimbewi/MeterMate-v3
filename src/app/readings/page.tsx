import { getDraftBillingPeriod, createBillingPeriod, getSubmetersForReading } from './actions';import ReadingForm from './ReadingForm';
import EditRateForm from './EditRateForm';

export default async function ReadingsPage() {
  const currentPeriod = await getDraftBillingPeriod();
  
  if (!currentPeriod) {
    return (
      <main className="max-w-md mx-auto p-6 pb-20 bg-gray-50 min-h-screen">
        <h1 className="text-2xl font-semibold text-gray-900 tracking-tight mb-8">Start Billing Period</h1>
        <form action={createBillingPeriod} className="space-y-6 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Period Label</label>
            <input 
              type="text" 
              name="period" 
              required 
              defaultValue="August 2026"
              className="block w-full rounded-xl border-gray-200 bg-gray-50 p-3.5 text-gray-900 focus:border-black outline-none border" 
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Rate per kWh (₱)</label>
            <input 
              type="number" 
              name="rate" 
              step="0.0001"
              required 
              defaultValue="7.50"
              className="block w-full rounded-xl border-gray-200 bg-gray-50 p-3.5 text-gray-900 focus:border-black outline-none border" 
            />
          </div>
          <button type="submit" className="w-full bg-black text-white p-4 rounded-xl font-medium mt-2 hover:bg-gray-800">
            Open Period & Enter Readings
          </button>
        </form>
      </main>
    );
  }

  const submeters = await getSubmetersForReading(currentPeriod.id);

  return (
    <main className="max-w-md mx-auto p-6 pb-20 bg-gray-50 min-h-screen">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">Meter Readings</h1>
        <EditRateForm 
          periodId={currentPeriod.id} 
          periodName={currentPeriod.period} 
          initialRate={currentPeriod.rate_per_kwh} 
        />
      </div>

      <div className="space-y-4">
        {submeters.map((submeter) => (
          <ReadingForm 
            key={submeter.id} 
            submeter={submeter} 
            periodId={currentPeriod.id} 
          />
        ))}

        {submeters.length === 0 && (
          <p className="text-center p-6 text-gray-500">No active submeters found.</p>
        )}
      </div>
    </main>
  );
}