import type { APIRoute } from "astro";
import { SITE, SERVICES, AREAS } from "../data/site";
import { GUIDES } from "../data/guides";

const LASTMOD = "2026-12-26";

export const GET: APIRoute = () => {
  const urls: string[] = [
    `  <url>
    <loc>${SITE.url}/</loc>
    <xhtml:link rel="alternate" hreflang="en-US" href="${SITE.url}/" />
    <xhtml:link rel="alternate" hreflang="es-US" href="${SITE.url}/es/" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE.url}/" />
    <lastmod>${LASTMOD}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>`,
    `  <url>
    <loc>${SITE.url}/es/</loc>
    <xhtml:link rel="alternate" hreflang="es-US" href="${SITE.url}/es/" />
    <xhtml:link rel="alternate" hreflang="en-US" href="${SITE.url}/" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE.url}/" />
    <lastmod>${LASTMOD}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>`,
    ...SERVICES.map(
      (s) => `  <url>
    <loc>${SITE.url}${s.href}</loc>
    <lastmod>${LASTMOD}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>`,
    ),
    ...AREAS.map(
      (a) => `  <url>
    <loc>${SITE.url}${a.href}</loc>
    <lastmod>${LASTMOD}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>`,
    ),
    `  <url>
    <loc>${SITE.url}/pricing/</loc>
    <lastmod>2026-12-27</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>`,
    `  <url>
    <loc>${SITE.url}/guides/</loc>
    <lastmod>${LASTMOD}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`,
    ...GUIDES.map(
      (g) => `  <url>
    <loc>${SITE.url}${g.href}</loc>
    <lastmod>${g.updatedDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`,
    ),
    `  <url>
    <loc>${SITE.url}/gallery/</loc>
    <lastmod>${LASTMOD}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`,
    `  <url>
    <loc>${SITE.url}/privacy-policy/</loc>
    <lastmod>${LASTMOD}</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.3</priority>
  </url>`,
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml"
>
${urls.join("\n")}
</urlset>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
};
