import { createClient, SupabaseClient } from "@supabase/supabase-js";

let _client: SupabaseClient | null = null;

/** Testing switch: NEXT_PUBLIC_DISABLE_SAVES=1 stops every database write (and the Slack
 *  alerts the database sends for new scans). Leave it unset in production. */
export const savesDisabled = process.env.NEXT_PUBLIC_DISABLE_SAVES === "1";

export function getSupabase(): SupabaseClient | null {
  if (savesDisabled) return null;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  if (!_client) _client = createClient(url, key);
  return _client;
}
