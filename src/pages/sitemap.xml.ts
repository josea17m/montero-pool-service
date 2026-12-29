import type { APIRoute } from "astro";
import { SITE, SERVICES, AREAS } from "../data/site";
import { PUBLISHED_GUIDES } from "../data/guides";

/**
 * Actual last-modified dates per static page (YYYY-MM-DD).
 * Update a page's date only when its substantive content changes;
 * do not bump unchanged pages on unrelated deploys.
 */
const PAGE_LASTMOD = {
  home: "2026-12-27",
  es: "2026-12-28",
  pricing: "2026-12-27",
  guidesIndex: "2026-12-28",
  gallery: "2026-12-27",
  privacyPolicy: "2026-12-27",
} as const;

export const GET: APIRoute = () => {
  const latestGuideDate = PUBLISHED_GUIDES.reduce<string>(
    (latest, g) => (g.updatedDate > latest ? g.updatedDate : latest),
    PAGE_LASTMOD.guidesIndex,
  );

  const urls: string[] = [
    `  <url>
    <loc>${SITE.url}/</loc>
    <xhtml:link rel="alternate" hreflang="en-US" href="${SITE.url}/" />
    <xhtml:link rel="alternate" hreflang="es-US" href="${SITE.url}/es/" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE.url}/" />
    <lastmod>${PAGE_LASTMOD.home}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>`,
    `  <url>
    <loc>${SITE.url}/es/</loc>
    <xhtml:link rel="alternate" hreflang="es-US" href="${SITE.url}/es/" />
    <xhtml:link rel="alternate" hreflang="en-US" href="${SITE.url}/" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE.url}/" />
    <lastmod>${PAGE_LASTMOD.es}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>`,
    ...SERVICES.map(
      (s) => `  <url>
    <loc>${SITE.url}${s.href}</loc>
    <lastmod>${s.updatedDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>`,
    ),
    ...AREAS.map(
      (a) => `  <url>
    <loc>${SITE.url}${a.href}</loc>
    <lastmod>${a.updatedDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>`,
    ),
    `  <url>
    <loc>${SITE.url}/pricing/</loc>
    <lastmod>${PAGE_LASTMOD.pricing}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
  </url>`,
    `  <url>
    <loc>${SITE.url}/guides/</loc>
    <lastmod>${latestGuideDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`,
    ...PUBLISHED_GUIDES.map(
      (g) => `  <url>
    <loc>${SITE.url}${g.href}</loc>
    <lastmod>${g.updatedDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`,
    ),
    `  <url>
    <loc>${SITE.url}/gallery/</loc>
    <lastmod>${PAGE_LASTMOD.gallery}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`,
    `  <url>
    <loc>${SITE.url}/privacy-policy/</loc>
    <lastmod>${PAGE_LASTMOD.privacyPolicy}</lastmod>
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
