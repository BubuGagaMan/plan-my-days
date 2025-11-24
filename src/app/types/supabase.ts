import { SupabaseClient } from "@supabase/supabase-js";

export type SupabaseInstance = SupabaseClient<any, "public", "public", any, any>