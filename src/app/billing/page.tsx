import { getAllBillingPeriods } from './actions';
import Link from 'next/link';
import { ChevronRight, FileText } from 'lucide-react';

export default async function BillingPage() {
  const periods = await getAllBillingPeriods();

  return (
    <main className="max-w-4xl mx-auto p-6 pb-20 bg-gray-50 min-h-screen">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">Billing History</h1>
        <p className="text-sm text-gray-500 mt-1">Manage and view past billing cycles.</p>
      </div>

      {periods.length === 0 ? (
        <div className="w-full text-center p-12 text-gray-400 border border-dashed border-gray-300 rounded-2xl bg-transparent">
          No billing periods found.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {periods.map((period) => (
            <Link 
              key={period.id} 
              href={`/billing/${period.id}`}
              className="block p-5 rounded-2xl bg-white border border-gray-100 shadow-sm hover:border-gray-300 transition-all"
            >
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl ${period.status === 'Draft' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'}`}>
                    <FileText size={24} />
                  </div>
                  <div>
                    <h2 className="text-lg font-medium text-gray-900">{period.period}</h2>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full ${period.status === 'Draft' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'}`}>
                        {period.status}
                      </span>
                      <span className="text-xs text-gray-500">₱{period.rate_per_kwh}/kWh</span>
                    </div>
                  </div>
                </div>
                <ChevronRight className="text-gray-400" size={20} />
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}