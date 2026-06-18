import { createClient } from "@supabase/supabase-js";
import type { Database } from "./database.types";

// Publishable (anon) client values for the SMM Facilities project. These are
// safe to ship in the browser — access is governed by the database's RLS
// policies. Env vars override them so you can point the app at another project.
const supabaseUrl =
  (import.meta.env.VITE_SUPABASE_URL as string | undefined) ??
  "https://gsjwpkodivumhkzfoogi.supabase.co";
const supabaseKey =
  (import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined) ??
  "sb_publishable_PBLqIgeGIr8DWD5Il203QA_15EWJ_-c";

/** Shared, typed Supabase client (publishable/anon key — safe for the browser). */
export const supabase = createClient<Database>(supabaseUrl, supabaseKey);
