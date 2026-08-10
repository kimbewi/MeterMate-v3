'use server'

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';

export async function getSubmeters() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('submeters')
    .select('*')
    .order('name', { ascending: true });

  if (error) throw new Error(error.message);
  return data;
}

export async function addSubmeter(formData: FormData) {
  const supabase = await createClient();
  
  const { error } = await supabase.from('submeters').insert({
    name: formData.get('name'),
    description: formData.get('description'),
    location: formData.get('location'),
    meter_identifier: formData.get('meter_identifier'),
  });

  if (error) throw new Error(error.message);
  revalidatePath('/submeters');
}

export async function toggleSubmeterStatus(id: string, currentStatus: boolean) {
  const supabase = await createClient();
  
  const { error } = await supabase
    .from('submeters')
    .update({ is_active: !currentStatus })
    .eq('id', id);

  if (error) throw new Error(error.message);
  revalidatePath('/submeters');
}