'use server'

import { createClient } from '@/lib/supabase/server';

export async function getDashboardStats() {
  const supabase = await createClient();
  
  const { data: period, error: periodError } = await supabase
    .from('billing_periods')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  if (periodError || !period) return null;

  const { data: readings, error: readingsError } = await supabase
    .from('meter_readings')
    .select('consumption_kwh')
    .eq('billing_period_id', period.id);

  if (readingsError) throw new Error(readingsError.message);

  const totalConsumption = readings.reduce((sum, r) => sum + Number(r.consumption_kwh), 0);
  const totalBill = totalConsumption * period.rate_per_kwh;

  return {
    period,
    totalConsumption,
    totalBill,
    readingsCount: readings.length
  };
}