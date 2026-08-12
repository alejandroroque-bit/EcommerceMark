import type { SupabaseClient } from "@supabase/supabase-js";
import { getSupabaseAdmin } from "./supabaseClient";

export const STORAGE_BUCKET = "productos";

export function getStorageAdmin(): SupabaseClient {
  return getSupabaseAdmin();
}