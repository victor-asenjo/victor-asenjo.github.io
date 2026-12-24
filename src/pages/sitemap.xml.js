// The address the old site gave to Google and Bing. It points at the generated sitemap, so both keep working.
export const GET = ({ site }) =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><sitemap><loc>${new URL("sitemap-0.xml", site).href}</loc></sitemap></sitemapindex>\n`,
    { headers: { "Content-Type": "application/xml" } }
  );
