import type { GuideCategory, GuideItem } from "../guides";

export type GuideTranslation = Pick<
  GuideItem,
  "title" | "metaTitle" | "metaDescription" | "summary" | "heroAlt" | "quickAnswer" | "sections" | "faqs"
>;

/** One JSON file per guide, named after its English slug */
const files = import.meta.glob<{ default: GuideTranslation }>("./guides/*.json", { eager: true });

export const GUIDES_ES: Record<string, GuideTranslation> = Object.fromEntries(
  Object.entries(files).map(([path, file]) => [path.replace(/^.*\/|\.json$/g, ""), file.default]),
);

export const CATEGORIES_ES: Record<GuideCategory, { name: string; description: string }> = {
  "Water Chemistry & Clarity": {
    name: "Química y claridad del agua",
    description: "Balance del agua, sistemas de cloro y de sal, pH estable y cómo mantener la piscina clara y segura.",
  },
  "Equipment & Filtration": {
    name: "Equipo y filtración",
    description:
      "Filtros DE y de cartucho, problemas de la bomba, calentadores y cómo mantener tu equipo confiable.",
  },
  "Maintenance & Troubleshooting": {
    name: "Mantenimiento y problemas comunes",
    description: "Cuidado de cada semana, qué cambia una cotización y soluciones prácticas para tu piscina.",
  },
  "Houston Weather & Seasonal Care": {
    name: "Clima de Houston y cuidado por temporada",
    description: "Cómo proteger la piscina de las tormentas del Golfo, el polen de roble, el calor del verano y las heladas de Texas.",
  },
};
