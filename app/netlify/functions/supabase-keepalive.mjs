/**
 * Netlify scheduled function: makes one tiny read from Supabase every day so
 * the free-plan project is never paused for inactivity (Supabase pauses free
 * projects after about a week without requests).
 * Uses the same env vars as the site; set them in Netlify for "Functions" too.
 */
export default async () => {
  const url = process.env.VITE_SUPABASE_URL;
  const key = process.env.VITE_SUPABASE_ANON_KEY;
  if (!url || !key) return new Response("Supabase env vars not set", { status: 200 });

  const res = await fetch(`${url}/rest/v1/trips?select=id&limit=1`, {
    headers: { apikey: key, Authorization: `Bearer ${key}` },
  });
  console.log(`[keepalive] Supabase responded ${res.status}`);
  return new Response(`Supabase ${res.status}`);
};

export const config = { schedule: "@daily" };
