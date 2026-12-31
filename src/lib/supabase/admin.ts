import { createClient } from "@supabase/supabase-js";

/**
 * Server-only Supabase client using the Service Role / Secret key.
 * NEVER import this file in Client Components or expose SUPABASE_SERVICE_ROLE_KEY
 * via a NEXT_PUBLIC_ variable.
 *
 * Use strictly for trusted server-side operations:
 * - Payment gateway webhooks & confirmation
 * - Evaluation engine runs & verdict writes
 * - Certificate issuance & revocation
 * - Email delivery logs & admin audit logs
 */
export function createAdminSupabaseClient() {
  if (typeof window !== "undefined") {
    throw new Error("createAdminSupabaseClient() must only be called on the server.");
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceKey) {
    throw new Error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in server environment."
    );
  }

  return createClient(url, serviceKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
