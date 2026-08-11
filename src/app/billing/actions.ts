'use server'

import { createClient } from '@/lib/supabase/server';

export async function getAllBillingPeriods() {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('billing_periods')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);
  return data;
}

// Add to the bottom of src/app/billing/actions.ts

export async function getBillingPeriodDetails(id: string) {
  const supabase = await createClient();
  
  // 1. Fetch the specific period
  const { data: period, error: periodError } = await supabase
    .from('billing_periods')
    .select('*')
    .eq('id', id)
    .single();

  if (periodError) throw new Error(periodError.message);

  // 2. Fetch all readings for this period, and join the submeter name
  const { data: readings, error: readingsError } = await supabase
    .from('meter_readings')
    .select(`
      *,
      submeters (
        name
      )
    `)
    .eq('billing_period_id', id)
    .order('created_at', { ascending: true });

  if (readingsError) throw new Error(readingsError.message);

  return { period, readings };
}

// Add to the bottom of src/app/billing/actions.ts
import { revalidatePath } from 'next/cache';

export async function finalizeBillingPeriod(id: string) {
  const supabase = await createClient();
  
  const { error } = await supabase
    .from('billing_periods')
    .update({ 
      status: 'Finalized', 
      finalized_at: new Date().toISOString() 
    })
    .eq('id', id);

  if (error) throw new Error(error.message);
  
  // Refresh the data on all relevant pages
  revalidatePath('/billing');
  revalidatePath(`/billing/${id}`);
  revalidatePath('/readings');
}