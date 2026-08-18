import { createClient } from "@supabase/supabase-js";

// Server-side client for use in Server Components / route handlers.
// In Step 3 this will use cookies-based auth helpers so /account and
// /admin can tell which user is logged in. For now it's a plain client.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";

export function getSupabaseServerClient() {
  return createClient(supabaseUrl, supabaseServiceKey);
}
