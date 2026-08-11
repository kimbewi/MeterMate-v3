'use server'

import { createClient } from '@/lib/supabase/server';

export async function getDashboardStats() {
  const supabase = await createClient();

  const { data: periods, error: periodError } = await supabase
    .from('billing_periods')
    .select('*')
    .order('created_at', { ascending: false }) 
    .limit(1);                                

  if (periodError) throw new Error(periodError.message);

  const activePeriod = periods?.[0] || null;

  if (!activePeriod) {
    return null;
  }

  const { data: readings, error: readingsError } = await supabase
    .from('meter_readings')
    .select('*')
    .eq('billing_period_id', activePeriod.id);

  if (readingsError) throw new Error(readingsError.message);

  const totalConsumption = readings?.reduce((sum, r) => {
    const kwh = 
      Number(r.consumption) || 
      Number(r.kwh_consumed) || 
      (Number(r.current_reading || 0) - Number(r.previous_reading || 0));
    return sum + (kwh > 0 ? kwh : 0);
  }, 0) || 0;

  const totalBill = readings?.reduce((sum, r) => {
    const kwh = 
      Number(r.consumption) || 
      Number(r.kwh_consumed) || 
      (Number(r.current_reading || 0) - Number(r.previous_reading || 0));
    
    const bill = 
      Number(r.total_amount) || 
      Number(r.amount_due) || 
      Number(r.amount) || 
      ((kwh > 0 ? kwh : 0) * Number(activePeriod.rate_per_kwh || 0));
      
    return sum + bill;
  }, 0) || 0;

  const providerBill = Number(activePeriod.provider_bill_amount || 0);
  const remainingTotal = providerBill - totalBill;

  return {
    period: activePeriod,
    totalConsumption: Number(totalConsumption.toFixed(2)),
    totalBill: Number(totalBill.toFixed(2)),
    remainingTotal: Number(remainingTotal.toFixed(2)), // <-- Added here
    readingsCount: readings?.length || 0,
  };
}