import { 
  createBillingPeriod, 
  getSubmetersForReading, 
  getAllBillingPeriods, 
  getSelectedBillingPeriod 
} from './actions';
import ReadingForm from './ReadingForm';
import EditRateForm from './EditRateForm';
import PeriodSelector from './PeriodSelector';

export default async function ReadingsPage({
  searchParams,
}: {
  searchParams: Promise<{ periodId?: string }>;
}) {
  const resolvedParams = await searchParams;
  const allPeriods = await getAllBillingPeriods();
  const currentPeriod = await getSelectedBillingPeriod(resolvedParams.periodId);

  if (!currentPeriod) {
    return (
      <main className="max-w-4xl mx-auto p-6 pb-20 bg-gray-50 min-h-screen">
        <div className="max-w-md mx-auto">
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
            <button type="submit" className="w-full bg-black text-white p-4 rounded-xl font-medium mt-2 hover:bg-gray-800 transition-colors">
              Open Period & Enter Readings
            </button>
          </form>
        </div>
      </main>
    );
  }

  const submeters = await getSubmetersForReading(currentPeriod.id);

  return (
    <main className="max-w-4xl mx-auto p-6 pb-20 bg-gray-50 min-h-screen">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900 tracking-tight mb-3">Meter Readings</h1>
        
        {/* Selectable Dropdown to switch between billing periods */}
        <PeriodSelector periods={allPeriods} currentPeriodId={currentPeriod.id} />
        <EditRateForm 
          periodId={currentPeriod.id} 
          periodName={currentPeriod.period} 
          initialRate={currentPeriod.rate_per_kwh} 
        />
      </div>

      {submeters.length === 0 ? (
        <div className="w-full text-center p-12 text-gray-400 border border-dashed border-gray-300 rounded-2xl bg-transparent">
          No active submeters found.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {submeters.map((submeter) => (
            <ReadingForm 
              key={submeter.id} 
              submeter={submeter} 
              periodId={currentPeriod.id} 
            />
          ))}
        </div>
      )}
    </main>
  );
}