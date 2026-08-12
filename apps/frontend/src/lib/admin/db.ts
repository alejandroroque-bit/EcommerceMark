import type { SupabaseClient } from "@supabase/supabase-js";
import { getSupabaseAdmin } from "./supabaseClient";

export function getAdminDb(): SupabaseClient {
  return getSupabaseAdmin();
}