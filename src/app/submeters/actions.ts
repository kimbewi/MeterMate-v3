'use server'

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation'; 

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
  const name = formData.get('name')?.toString() || 'Unnamed Submeter';
  const description = formData.get('description')?.toString().trim() || null;
  const location = formData.get('location')?.toString().trim() || null;
  const meterIdentifier = formData.get('meter_identifier')?.toString().trim() || null;
  const email = formData.get('email')?.toString().trim() || null;

  const { error } = await supabase.from('submeters').insert({
    name,
    description,
    location,
    meter_identifier: meterIdentifier,
    email, 
  });

  if (error) throw new Error(error.message);
  revalidatePath('/submeters');
  redirect('/submeters');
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

export async function getSubmeter(id: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('submeters')
    .select('*')
    .eq('id', id)
    .single();

  if (error) throw new Error(error.message);
  return data;
}

export async function updateSubmeter(id: string, formData: FormData) {
  const supabase = await createClient();
  const name = formData.get('name')?.toString() || 'Unnamed Submeter';
  const description = formData.get('description')?.toString().trim() || null;
  const location = formData.get('location')?.toString().trim() || null;
  const meterIdentifier = formData.get('meter_identifier')?.toString().trim() || null;
  // NEW: Capture optional email
  const email = formData.get('email')?.toString().trim() || null;

  const { error } = await supabase.from('submeters').update({
    name,
    description,
    location,
    meter_identifier: meterIdentifier,
    email, // <-- Added here
    updated_at: new Date().toISOString(),
  }).eq('id', id);

  if (error) throw new Error(error.message);
  revalidatePath('/submeters');
  redirect('/submeters');
}

export async function deleteSubmeter(id: string) {
  const supabase = await createClient();
  
  const { error } = await supabase
    .from('submeters')
    .delete()
    .eq('id', id);

  if (error) {
    if (error.code === '23503') {
      throw new Error("Cannot delete this submeter because it has historical readings. Please deactivate it instead to preserve financial records.");
    }
    throw new Error(error.message);
  }
  
  revalidatePath('/submeters');
}