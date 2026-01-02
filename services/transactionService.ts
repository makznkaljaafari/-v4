import { supabase } from './supabaseClient';

// Generic soft delete (adds is_deleted flag and deleted_at)
export async function softDelete(table: string, id: string) {
  const { data, error } = await supabase
    .from(table)
    .update({ is_deleted: true, deleted_at: new Date().toISOString() })
    .eq('id', id);

  if (error) throw error;
  return data;
}

// Hard delete (use with caution)
export async function hardDelete(table: string, id: string) {
  const { error } = await supabase
    .from(table)
    .delete()
    .eq('id', id);

  if (error) throw error;
  return true;
}

// Mark item as returned (generic for sales/purchases/waste)
export async function markAsReturned(table: string, id: string, extra: Record<string, any> = {}) {
  const payload = {
    is_returned: true,
    returned_at: new Date().toISOString(),
    ...extra,
  };
  const { data, error } = await supabase
    .from(table)
    .update(payload)
    .eq('id', id);

  if (error) throw error;
  return data;
}
