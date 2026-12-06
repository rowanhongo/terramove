import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

/**
 * Supabase client, or null when the env vars aren't set (then the site falls
 * back to the sample trips and /admin explains what's missing).
 */
export const supabase = url && key ? createClient(url, key) : null;

/** Public bucket for photos uploaded from the admin page. */
export const TRIP_IMAGES_BUCKET = "trip-images";
