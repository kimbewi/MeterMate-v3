import { getBillingPeriodDetails, finalizeBillingPeriod } from '../actions';
import Link from 'next/link';
import { ArrowLeft, Zap, CheckCircle2 } from 'lucide-react';

export default async function BillingPeriodDetail({ params }: { params: { id: string } }) {
  const resolvedParams = await params;
  const { period, readings } = await getBillingPeriodDetails(resolvedParams.id);
  
  const totalConsumption = readings.reduce((sum: number, reading: any) => sum + Number(reading.consumption_kwh), 0);
  const totalCost = Number((totalConsumption * period.rate_per_kwh).toFixed(2));
  
  const finalizeAction = finalizeBillingPeriod.bind(null, period.id);

  return (
    <main className="max-w-4xl mx-auto p-6 pb-20 bg-gray-50 min-h-screen">
      {/* Top Header */}
      <div className="flex items-center gap-3 mb-8">
        <Link href="/billing" className="p-2 -ml-2 rounded-full text-gray-400 hover:text-gray-900 hover:bg-gray-200 transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">{period.period}</h1>
          <p className="text-sm text-gray-500 mt-1">Rate: ₱{period.rate_per_kwh}/kWh</p>
        </div>
      </div>

      {/* Summary Card */}
      <div className="bg-black text-white p-6 sm:p-8 rounded-3xl mb-8 shadow-md">
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-sm text-gray-400 font-medium uppercase tracking-wider">Total Period Usage</h2>
          {period.status === 'Finalized' && (
            <span className="flex items-center gap-1 text-xs font-medium bg-white/20 text-white px-2 py-1 rounded-md">
              <CheckCircle2 size={14} /> Finalized
            </span>
          )}
        </div>
        
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <p className="text-2xl sm:text-3xl font-semibold">{totalConsumption} <span className="text-sm font-normal text-gray-400">kWh</span></p>
          </div>
          <div className="text-right">
            <p className="text-2xl sm:text-3xl font-semibold text-green-400">₱{totalCost.toFixed(2)}</p>
          </div>
        </div>

        {period.status === 'Draft' && (
          <form action={finalizeAction} className="pt-4 border-t border-white/10">
            <button 
              type="submit" 
              className="w-full bg-white text-black py-3 rounded-xl font-medium hover:bg-gray-200 transition-colors"
            >
              Finalize Bill
            </button>
          </form>
        )}
      </div>

      {/* Readings List Section */}
      <div className="space-y-3">
        <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider px-1">Submeter Records</h3>
        
        {readings.length === 0 ? (
          <div className="w-full text-center p-12 text-gray-400 border border-dashed border-gray-300 rounded-2xl bg-transparent">
            No readings recorded for this period yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {readings.map((reading: any) => (
              <div key={reading.id} className="p-5 rounded-2xl bg-white border border-gray-100 shadow-sm flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-gray-50 text-gray-400 rounded-full">
                    <Zap size={18} />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{reading.submeters.name}</p>
                    <div className="flex gap-2 text-xs text-gray-500 mt-0.5">
                      <span>Prev: {reading.previous_reading}</span>
                      <span>•</span>
                      <span>Curr: {reading.current_reading}</span>
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="font-mono font-medium text-gray-900">{reading.consumption_kwh} <span className="text-xs text-gray-500 font-sans">kWh</span></p>
                  <p className="text-sm font-medium text-green-600 mt-0.5">
                    ₱{(reading.consumption_kwh * period.rate_per_kwh).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}