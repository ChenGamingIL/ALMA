"use client";
import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";

// Public project values (safe to ship to the browser). Env vars override them.
const DEFAULT_URL = "https://accvztzzrrbncdcapqym.supabase.co";
const DEFAULT_KEY = "sb_publishable_l0eDyx2emqoPA5c-f-yKog_hy1_62g7";

let client: SupabaseClient | null | undefined;

/** Returns null when Supabase env vars are not set yet, so the site still runs. */
export function supabase(): SupabaseClient | null {
  if (client !== undefined) return client;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || DEFAULT_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || DEFAULT_KEY;
  client = url && key ? createBrowserClient(url, key) : null;
  return client;
}
