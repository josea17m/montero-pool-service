export type Lang = "en" | "es";

/** Home page sections whose anchors differ between languages */
const ES_ANCHORS: Record<string, string> = {
  "/#services": "/es/#servicios",
  "/#service-areas": "/es/#areas",
  "/#contact-us": "/es/#contacto",
};

/** Spanish pages mirror the English paths under /es/. External links pass through. */
export function localize(href: string, lang: Lang): string {
  if (lang === "en" || !href.startsWith("/") || href.startsWith("/es/")) return href;
  return ES_ANCHORS[href] ?? `/es${href}`;
}

/** English and Spanish paths of the page being rendered */
export function pathPair(pathname: string): { en: string; es: string } {
  const path = pathname.endsWith("/") ? pathname : `${pathname}/`;
  const en = path.startsWith("/es/") ? path.slice(3) : path;
  return { en, es: `/es${en}` };
}
