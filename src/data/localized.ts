import { AREAS, SERVICES, type AreaItem, type ServiceItem } from "./site";
import { GUIDE_CATEGORIES, PUBLISHED_GUIDES, getVisibleGuides, type GuideItem } from "./guides";
import { AREAS_ES, SERVICES_ES } from "./es/site";
import { CATEGORIES_ES, GUIDES_ES } from "./es/guides";
import { localize, type Lang } from "../lib/i18n";

// Slugs, dates, photos and sources come from the English data; only the text changes.

export function getServices(lang: Lang): ServiceItem[] {
  if (lang === "en") return SERVICES;
  return SERVICES.map((service) => ({
    ...service,
    ...SERVICES_ES[service.slug],
    href: localize(service.href, lang),
  }));
}

export function getAreas(lang: Lang): AreaItem[] {
  if (lang === "en") return AREAS;
  return AREAS.map((area) => ({ ...area, ...AREAS_ES[area.slug], href: localize(area.href, lang) }));
}

function translateGuide(guide: GuideItem): GuideItem {
  const text = GUIDES_ES[guide.slug];
  if (!text) throw new Error(`Missing Spanish translation: src/data/es/guides/${guide.slug}.json`);
  return {
    ...guide,
    ...text,
    href: localize(guide.href, "es"),
    readTime: guide.readTime.replace("min read", "min de lectura"),
  };
}

export function getGuides(lang: Lang): GuideItem[] {
  return lang === "en" ? PUBLISHED_GUIDES : PUBLISHED_GUIDES.map(translateGuide);
}

/** Includes drafts during local preview, like getVisibleGuides() */
export function getVisibleGuidesIn(lang: Lang): GuideItem[] {
  const guides = getVisibleGuides();
  return lang === "en" ? guides : guides.map(translateGuide);
}

export function getGuideCategories(lang: Lang) {
  return GUIDE_CATEGORIES.map((category) => ({
    key: category.name,
    ...(lang === "en" ? category : CATEGORIES_ES[category.name]),
  }));
}
