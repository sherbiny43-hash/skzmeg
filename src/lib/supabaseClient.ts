import { createClient } from "@supabase/supabase-js";

/**
 * Vercel's "Connect Supabase" integration adds these environment
 * variables automatically — note they do NOT use the NEXT_PUBLIC_
 * prefix, because this client is only ever used on the server
 * (inside API routes and server components), never in the browser.
 *
 * We prefer SUPABASE_SERVICE_ROLE_KEY when available, since it has
 * full read/write access without needing extra database or storage
 * policies — safe here because it's only used server-side and never
 * sent to the browser.
 */
const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.SUPABASE_ANON_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabaseConfigured = !!supabaseUrl && !!supabaseKey;

export const supabase = supabaseConfigured
  ? createClient(supabaseUrl!, supabaseKey!)
  : null;

export const PRODUCT_IMAGE_BUCKET = "skzm-products";
