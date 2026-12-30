import type { APIRoute } from "astro";
import { SITE, SERVICES, AREAS } from "../data/site";
import { PUBLISHED_GUIDES } from "../data/guides";
import { localize } from "../lib/i18n";

/**
 * Actual last-modified dates per static page (YYYY-MM-DD).
 * Update a page's date only when its substantive content changes;
 * do not bump unchanged pages on unrelated deploys.
 */
const PAGE_LASTMOD = {
  home: "2026-12-27",
  es: "2026-12-30",
  pricing: "2026-12-27",
  guidesIndex: "2026-12-28",
  gallery: "2026-12-27",
  privacyPolicy: "2026-12-27",
} as const;

/** Every page exists in both languages, so each path yields an English and a Spanish entry. */
function entries(path: string, lastmod: string, changefreq: string, priority: string): string[] {
  const en = `${SITE.url}${path}`;
  const es = `${SITE.url}${localize(path, "es")}`;
  const later = lastmod > PAGE_LASTMOD.es ? lastmod : PAGE_LASTMOD.es;
  return [
    { loc: en, modified: lastmod },
    { loc: es, modified: later },
  ].map(
    ({ loc, modified }) => `  <url>
    <loc>${loc}</loc>
    <xhtml:link rel="alternate" hreflang="en-US" href="${en}" />
    <xhtml:link rel="alternate" hreflang="es-US" href="${es}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${en}" />
    <lastmod>${modified}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`,
  );
}

export const GET: APIRoute = () => {
  const latestGuideDate = PUBLISHED_GUIDES.reduce<string>(
    (latest, g) => (g.updatedDate > latest ? g.updatedDate : latest),
    PAGE_LASTMOD.guidesIndex,
  );

  const urls: string[] = [
    ...entries("/", PAGE_LASTMOD.home, "weekly", "1.0"),
    ...SERVICES.flatMap((s) => entries(s.href, s.updatedDate, "monthly", "0.9")),
    ...AREAS.flatMap((a) => entries(a.href, a.updatedDate, "monthly", "0.9")),
    ...entries("/pricing/", PAGE_LASTMOD.pricing, "monthly", "0.9"),
    ...entries("/guides/", latestGuideDate, "weekly", "0.8"),
    ...PUBLISHED_GUIDES.flatMap((g) => entries(g.href, g.updatedDate, "monthly", "0.8")),
    ...entries("/gallery/", PAGE_LASTMOD.gallery, "monthly", "0.7"),
    ...entries("/privacy-policy/", PAGE_LASTMOD.privacyPolicy, "yearly", "0.3"),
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
