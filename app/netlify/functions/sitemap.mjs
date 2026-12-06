/**
 * Serves /sitemap.xml (see the redirect in netlify.toml). Built on request, so
 * a trip the admin publishes is listed straight away, with no redeploy.
 */
const SITE_URL = "https://terramove.netlify.app";

const PAGES = [
  { path: "/", priority: "1.0", changefreq: "weekly" },
  { path: "/trips", priority: "0.9", changefreq: "daily" },
  { path: "/services", priority: "0.8", changefreq: "monthly" },
  { path: "/gallery", priority: "0.7", changefreq: "monthly" },
  { path: "/about", priority: "0.6", changefreq: "monthly" },
  { path: "/book", priority: "0.6", changefreq: "monthly" },
  { path: "/feedback", priority: "0.3", changefreq: "yearly" },
];

async function publishedTrips() {
  const url = process.env.VITE_SUPABASE_URL;
  const key = process.env.VITE_SUPABASE_ANON_KEY;
  if (!url || !key) return [];
  try {
    const res = await fetch(
      `${url}/rest/v1/trips?select=id,updated_at&published=eq.true&order=start_date`,
      { headers: { apikey: key, Authorization: `Bearer ${key}` } }
    );
    return res.ok ? await res.json() : [];
  } catch {
    return [];
  }
}

const entry = ({ path, lastmod, changefreq, priority }) =>
  [
    "  <url>",
    `    <loc>${SITE_URL}${path}</loc>`,
    lastmod && `    <lastmod>${lastmod}</lastmod>`,
    changefreq && `    <changefreq>${changefreq}</changefreq>`,
    priority && `    <priority>${priority}</priority>`,
    "  </url>",
  ]
    .filter(Boolean)
    .join("\n");

export default async () => {
  const trips = await publishedTrips();
  const urls = [
    ...PAGES,
    ...trips.map((t) => ({
      path: `/trips/${encodeURIComponent(t.id)}`,
      lastmod: t.updated_at?.slice(0, 10),
      changefreq: "weekly",
      priority: "0.8",
    })),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(entry).join("\n")}
</urlset>
`;
  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
