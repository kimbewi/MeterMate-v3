import { getDashboardStats } from './actions';
import { Zap, Activity, FileText } from 'lucide-react';
import Link from 'next/link';

export default async function DashboardPage() {
  const stats = await getDashboardStats();

  return (
    <main className="max-w-4xl mx-auto p-6 pb-20 bg-gray-50 min-h-screen">
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Overview of your current billing cycle.</p>
      </div>

      {!stats ? (
        <div className="text-center p-10 text-gray-400 border border-dashed border-gray-300 rounded-2xl bg-transparent">
          No active billing periods. Wait for an email or start one manually!
        </div>
      ) : (
        <div className="space-y-6">
          {/* Main Summary Card */}
          <div className="bg-black text-white p-6 rounded-3xl shadow-lg relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-10">
              <Zap size={100} />
            </div>
            
            <div className="relative z-10">
              
              <div className="mb-6">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                    Billing Period
                  </span>
                  <span className={`text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-full ${stats.period.status === 'Draft' ? 'bg-amber-500/20 text-amber-400' : 'bg-green-500/20 text-green-400'}`}>
                    {stats.period.status}
                  </span>
                </div>
                <span className="text-sm font-medium text-gray-100 block">
                  {stats.period.period}
                </span>
              </div>

              {/* Meralco Bill vs Submeter Total */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <p className="text-sm text-gray-400 mb-1">Meralco Bill</p>
                  <p className="text-3xl font-semibold tracking-tight text-white">
                    <span className="text-xl text-gray-400 font-medium mr-1">₱</span>
                    {stats.period.provider_bill_amount ? stats.period.provider_bill_amount.toFixed(2) : '0.00'}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-400 mb-1">Submeter Total</p>
                  <p className="text-3xl font-semibold tracking-tight text-green-400">
                    <span className="text-xl text-green-700 font-medium mr-1">₱</span>
                    {stats.totalBill.toFixed(2)}
                  </p>
                </div>
              </div>

              {/* Remaining Total & Rate */}
              <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/15">
                <div>
                  <p className="text-xs text-gray-400 mb-1">Remaining Total</p>
                  <p className="text-xl font-medium text-green-400">
                    <span className="text-sm text-green-700 font-normal mr-0.5">₱</span>
                    {stats.remainingTotal.toFixed(2)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-1">Rate / kWh</p>
                  <p className="text-xl font-medium text-white">
                    <span className="text-sm text-gray-400 font-normal mr-0.5">₱</span>
                    {stats.period.rate_per_kwh}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 gap-4">
            <Link href="/readings" className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center justify-center gap-2 hover:border-gray-300 transition-all">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-full">
                <Activity size={24} />
              </div>
              <span className="text-sm font-medium text-gray-900">Manage Readings</span>
              <span className="text-xs text-gray-500">{stats.readingsCount} recorded</span>
            </Link>

            <Link href={`/billing/${stats.period.id}`} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center justify-center gap-2 hover:border-gray-300 transition-all">
              <div className="p-3 bg-purple-50 text-purple-600 rounded-full">
                <FileText size={24} />
              </div>
              <span className="text-sm font-medium text-gray-900">View Details</span>
              <span className="text-xs text-gray-500">Full breakdown</span>
            </Link>
          </div>
        </div>
      )}
    </main>
  );
}