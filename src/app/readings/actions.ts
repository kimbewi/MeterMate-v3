'use server'

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';

export async function getDraftBillingPeriod() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('billing_periods')
    .select('*')
    .eq('status', 'Draft')
    .order('created_at', { ascending: false }) 
    .limit(1)
    .maybeSingle();

  if (error) throw new Error(error.message);
  return data;
}

export async function createBillingPeriod(formData: FormData) {
  const supabase = await createClient();
  const period = formData.get('period') as string;
  const rate = parseFloat(formData.get('rate') as string);

  const { error } = await supabase.from('billing_periods').insert({
    period,
    rate_per_kwh: rate,
    status: 'Draft'
  });

  if (error) throw new Error(error.message);
  revalidatePath('/readings');
}

export async function getSubmetersForReading(periodId: string) {
  const supabase = await createClient();
  
  const { data: submeters, error: subError } = await supabase
    .from('submeters')
    .select('*')
    .eq('is_active', true)
    .order('name');

  if (subError) throw new Error(subError.message);

  const submetersWithReadings = await Promise.all(
    submeters.map(async (submeter) => {
      const { data: currentReading } = await supabase
        .from('meter_readings')
        .select('*')
        .eq('submeter_id', submeter.id)
        .eq('billing_period_id', periodId)
        .maybeSingle();

      let previousReadingValue = 0;
      const { data: pastReadings } = await supabase
        .from('meter_readings')
        .select('current_reading')
        .eq('submeter_id', submeter.id)
        .neq('billing_period_id', periodId)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      if (pastReadings) {
        previousReadingValue = pastReadings.current_reading;
      }

      return {
        ...submeter,
        previous_reading: previousReadingValue,
        existing_reading: currentReading || null
      };
    })
  );

  return submetersWithReadings;
}

export async function updateReading(formData: FormData) {
  const supabase = await createClient();
  const reading_id = formData.get('reading_id') as string;
  const current_reading = parseFloat(formData.get('current_reading') as string);
  const previous_reading = parseFloat(formData.get('previous_reading') as string);

  if (current_reading < previous_reading) {
    throw new Error("Current reading cannot be lower than the previous reading.");
  }

  const { error } = await supabase
    .from('meter_readings')
    .update({ current_reading })
    .eq('id', reading_id);

  if (error) throw new Error(error.message);
  revalidatePath('/readings');
}

export async function saveReading(formData: FormData) {
  const supabase = await createClient();
  const submeter_id = formData.get('submeter_id') as string;
  const billing_period_id = formData.get('billing_period_id') as string;
  const previous_reading = parseFloat(formData.get('previous_reading') as string);
  const current_reading = parseFloat(formData.get('current_reading') as string);

  const { error } = await supabase.from('meter_readings').insert({
    submeter_id,
    billing_period_id,
    previous_reading,
    current_reading
  });

  if (error) {
    if (error.code === '23505') {
      throw new Error('A reading for this submeter has already been recorded this period.');
    }
    throw new Error(error.message);
  }

  revalidatePath('/readings');
}


export async function updateBillingRate(formData: FormData) {
  const supabase = await createClient();
  const id = formData.get('period_id') as string;
  const rate = parseFloat(formData.get('rate') as string);

  const { error } = await supabase
    .from('billing_periods')
    .update({ rate_per_kwh: rate })
    .eq('id', id)
    .eq('status', 'Draft'); 

  if (error) throw new Error(error.message);
  
  revalidatePath('/readings');
  revalidatePath('/billing');
  revalidatePath(`/billing/${id}`);
}

export async function getAllBillingPeriods() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from('billing_periods')
    .select('id, period, status, rate_per_kwh')
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);
  return data || [];
}

export async function getSelectedBillingPeriod(periodId?: string) {
  const supabase = await createClient();

  let query = supabase.from('billing_periods').select('*');

  if (periodId) {
    query = query.eq('id', periodId);
  } else {
    query = query.order('created_at', { ascending: false });
  }

  const { data, error } = await query.limit(1);

  if (error) throw new Error(error.message);
  return data?.[0] || null;
}