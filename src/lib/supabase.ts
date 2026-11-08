import { createClient } from '@supabase/supabase-js';
import type { Database } from './database.types';

function buildSupabaseClient() {
  const url =
    process.env.SUPABASE_PROJECT_URL ??
    process.env.NEXT_PUBLIC_SUPABASE_URL ??
    process.env.SUPABASE_URL;

  const key =
    process.env.SUPABASE_SERVICE_KEY ??
    process.env.SUPABASE_ANON_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    return null;
  }

  // Do not build this client with credentials that would be usable from
  // browser code. This module is imported only from server actions and other
  // server-only code, and the env names chosen above are not expected to be
  // re-exported or used in client components.
  return createClient<Database>(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
    db: {
      schema: 'public',
    },
  });
}

// Lazy-initialize so missing configuration does not crash during module
// evaluation. The contact form action checks this value and returns a safe
// configuration error before touching the database.
let _client: ReturnType<typeof createClient<Database>> | null = null;

function supabaseClient() {
  if (!_client) {
    _client = buildSupabaseClient();
  }
  return _client;
}

export function getSupabaseClient() {
  return supabaseClient();
}

export function hasSupabaseConfiguration() {
  const url =
    process.env.SUPABASE_PROJECT_URL ??
    process.env.NEXT_PUBLIC_SUPABASE_URL ??
    process.env.SUPABASE_URL;

  const key =
    process.env.SUPABASE_SERVICE_KEY ??
    process.env.SUPABASE_ANON_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  return Boolean(url && key);
}
