import type { GuideItem, GuideSection, RichText, TextSegment } from "../guides";

type Source = { label: string; href: string };

const COVERS = {
  shadeTrees: { heroImage: "/pool.webp", heroImageWidth: 540, heroImageHeight: 960, heroAlt: "Clear rectangular backyard pool beside tall shade trees" },
  darkBlue: { heroImage: "/pool2.webp", heroImageWidth: 540, heroImageHeight: 960, heroAlt: "Dark blue freeform backyard pool with a wooden fence behind it" },
  waterfall: { heroImage: "/pool3.webp", heroImageWidth: 540, heroImageHeight: 960, heroAlt: "Backyard pool with a stone wall spilling water into the pool" },
  curved: { heroImage: "/pool4.webp", heroImageWidth: 540, heroImageHeight: 960, heroAlt: "Clear curved backyard pool next to a raised spa" },
  openSky: { heroImage: "/pool5.webp", heroImageWidth: 540, heroImageHeight: 960, heroAlt: "Clear backyard pool in full sun under a blue sky" },
  raisedSpa: { heroImage: "/pool6.webp", heroImageWidth: 540, heroImageHeight: 960, heroAlt: "Backyard pool with a raised spa and a submerged tile platform under a cloudy sky" },
  shallow: { heroImage: "/pool8.webp", heroImageWidth: 540, heroImageHeight: 960, heroAlt: "Shallow entry of a clear backyard pool in bright sun" },
  screened: { heroImage: "/pool9.webp", heroImageWidth: 540, heroImageHeight: 960, heroAlt: "Clear blue pool and spa inside a screened enclosure" },
  ripples: { heroImage: "/pool10.webp", heroImageWidth: 540, heroImageHeight: 960, heroAlt: "Close view of clear pool water with sunlight across the surface" },
  pebble: { heroImage: "/pool11.webp", heroImageWidth: 540, heroImageHeight: 960, heroAlt: "Clear dark-bottom pool with sunlight reaching the floor" },
  filter: { heroImage: "/filter-beforeafter.webp", heroImageWidth: 720, heroImageHeight: 960, heroAlt: "Pool filter cartridge with clean white pleats standing against a wall" },
  tile: { heroImage: "/photos/blue-tile-pool.webp", heroImageWidth: 916, heroImageHeight: 908, heroAlt: "Clear pool with blue waterline tile" },
  waterline: { heroImage: "/photos/waterline-tile.webp", heroImageWidth: 1000, heroImageHeight: 1000, heroAlt: "Pool wall with blue mosaic tile meeting clear water" },
  modern: { heroImage: "/presentation-image.webp", heroImageWidth: 810, heroImageHeight: 1080, heroAlt: "Clear pool and spa behind a modern two-story home" },
  greenScreened: { heroImage: "/photos/screened-pool-before.webp", heroImageWidth: 760, heroImageHeight: 1146, heroAlt: "Dark green pool water inside a screened enclosure before treatment" },
  greenFenced: { heroImage: "/photos/fenced-pool-before.webp", heroImageWidth: 606, heroImageHeight: 914, heroAlt: "Bright green pool water in a fenced backyard before treatment" },
} as const;

export const SRC = {
  cdcHome: { label: "CDC: Home Pool and Hot Tub Water Treatment and Testing", href: "https://www.cdc.gov/healthy-swimming/about/home-pool-and-hot-tub-water-treatment-and-testing.html" },
  cdcEyes: { label: "CDC: Preventing Eye Irritation from Pool Chemicals", href: "https://www.cdc.gov/healthy-swimming/prevention/preventing-eye-irritation-from-pool-chemicals.html" },
  cdcPoop: { label: "CDC: What to Do When There is Poop in the Pool", href: "https://www.cdc.gov/healthy-swimming/response/what-to-do-when-there-is-poop-in-the-pool.html" },
  cdcVomit: { label: "CDC: What to Do When There is Blood or Vomit in the Pool", href: "https://www.cdc.gov/healthy-swimming/response/responding-to-blood-and-vomit-in-the-pool.html" },
  cdcAnimal: { label: "CDC: Responding to a Dead Animal in the Pool", href: "https://www.cdc.gov/healthy-swimming/response/responding-to-a-dead-animal-in-the-pool.html" },
  cdcRaccoon: { label: "CDC: Responding to Raccoons in and around the Pool", href: "https://www.cdc.gov/healthy-swimming/response/responding-to-raccoons-in-and-near-the-pool.html" },
  cdcBirds: { label: "CDC: Responding to Birds in and around the Pool", href: "https://www.cdc.gov/healthy-swimming/response/responding-to-birds-in-and-around-the-pool.html" },
  cyaStudy: { label: "Effect of Cyanuric Acid on the Inactivation of Cryptosporidium (Environmental Science & Technology, 2015)", href: "https://doi.org/10.1021/acs.est.5b00962" },
  cornea: { label: "Deleterious Effects of Swimming Pool Chlorine on the Corneal Epithelium (Cornea, 2008)", href: "https://doi.org/10.1097/ico.0b013e318156d200" },
  algaecides: { label: "Laboratory Comparison of Several Algicides on Swimming Pool Algae (Applied and Environmental Microbiology, 1980)", href: "https://doi.org/10.1128/aem.39.2.348-353.1980" },
  blackAlgae: { label: "Black Algae Biofilms in Recreational Swimming Pools (Environmental Technology & Innovation, 2025)", href: "https://doi.org/10.1016/j.eti.2025.104664" },
  filterStudy: { label: "Removal of Cryptosporidium from Pool Water with Sand, Cartridge, and Precoat Filters (Journal of Water and Health, 2011)", href: "https://doi.org/10.2166/wh.2011.062" },
  pwtag: { label: "Pool Water Treatment Advisory Group: Cloudy Water (TN34)", href: "https://www.pwtag.org/cloudy-water-technical-note/" },
  multnomah: { label: "Multnomah County Environmental Health: Pool Troubleshooting (PDF)", href: "https://multco.us/file/52715/download" },
  minnesota: { label: "Minnesota Department of Health: Operating a Pool (PDF)", href: "https://www.health.mn.gov/communities/environment/recreation/pools/docs/operatingpool.pdf" },
  nsw: { label: "NSW Health: Cyanuric Acid Stabiliser", href: "https://www.health.nsw.gov.au/environment/factsheets/Pages/stabiliser-cyanurate.aspx" },
  waterSense: { label: "EPA WaterSense: Outdoor Pool Guide (PDF)", href: "https://www.epa.gov/system/files/documents/2022-09/ws-outdoor-pool-guide.pdf" },
  hthLabel: { label: "EPA-registered label: HTH Dry Chlorinator Granular (PDF)", href: "https://www3.epa.gov/pesticides/chem_search/ppls/001258-01069-20241009.pdf" },
  cpsc: { label: "CPSC: Electrical Safety In and Around Pools, Spas and Hot Tubs", href: "https://www.cpsc.gov/safety-education/safety-guides/pools-and-spas/dont-swim-shocks-electrical-safety-and-around-pools" },
  txElectric: { label: "Texas Occupations Code, Chapter 1305: Electricians", href: "https://statutes.capitol.texas.gov/Docs/OC/htm/OC.1305.htm" },
  pentairFilter: { label: "Pentair: Clean & Clear Filter Support", href: "https://www.pentair.com/en-us/pool-spa/education-support/homeowner-support/pool-filter-product-safety-help-center/clean-clear-product-support.html" },
  swimClear: { label: "Hayward: SwimClear Owner's Manual (PDF)", href: "https://hayward.com/media/akeneo_connector/asset_files/S/w/SwimClear_Cxx30_8c81.pdf" },
  haywardDe: { label: "Hayward: How Do I Backwash My DE Filter?", href: "https://www.hayward.com/knowledge-base/how-do-i-backwash-my-de-filter/" },
  intelliFlo: { label: "Pentair: IntelliFlo Variable Speed Pump User's Guide (PDF)", href: "https://a.storyblok.com/f/97589/3f2e019fc3/intelliflo_variable_speed_installation_and_users_guide_english.pdf" },
  masterTemp: { label: "Pentair: MasterTemp 125 Heater User's Guide (PDF)", href: "https://a.storyblok.com/f/97589/x/165341edff/installation-and-users-guide-english.pdf" },
  doePumps: { label: "U.S. Department of Energy: Pool Pump Standards, 2017 (PDF)", href: "https://www.govinfo.gov/content/pkg/FR-2017-01-18/pdf/2016-31666.pdf" },
  doeHeaters: { label: "U.S. Department of Energy: Pool Heater Standards, 2023 (PDF)", href: "https://www.energy.gov/sites/default/files/2023-03/ph-ecs-fr.pdf" },
  houstonCode: { label: "City of Houston Code of Ordinances, Chapter 43: Pool and Spa Safety", href: "https://library.municode.com/tx/houston/codes/code_of_ordinances?nodeId=COOR_CH43POSPSA" },
  sugarLand: { label: "City of Sugar Land: Swimming Pool Drainage Guidelines (PDF)", href: "https://www.sugarlandtx.gov/DocumentCenter/View/24746/Swimming-Pools-Drainage-Brochures-2020" },
  fulshear: { label: "City of Fulshear: Pool & Spa Water Drainage Regulations (PDF)", href: "https://www.fulsheartexas.gov/home/showpublisheddocument/5799/638941487472030000" },
  evaporation: { label: "Texas Water Development Board: Lake Evaporation and Precipitation", href: "https://waterdatafortexas.org/lake-evaporation-rainfall" },
  pollenDaily: { label: "Houston Health Department: Pollen and Mold Reports", href: "https://www.houstonhealth.org/services/pollen-mold" },
  pollenSeason: { label: "Houston Health Department: Daily Count with Season Notes", href: "https://www.houstonhealth.org/services/pollen-mold/houston-pollen-mold-count-monday-may-5-2025" },
  liveOak: { label: "Texas A&M Plant Clinic: Live Oak Dropping Leaves in Early Spring", href: "https://plantclinic.tamu.edu/factsheets/live-oak/" },
  indianaDogs: { label: "Indiana Department of Health: Dog Swims at Public Swimming Pools (PDF)", href: "https://secure.iot.in.gov/health/eph/files/Dog_swims_at_public_swimming_pools.pdf" },
} satisfies Record<string, Source>;

export const LINK = {
  maintenance: (label: string): TextSegment => ({ label, href: "/services/pool-maintenance/" }),
  filterCleaning: (label: string): TextSegment => ({ label, href: "/services/filter-cleaning/" }),
  restore: (label: string): TextSegment => ({ label, href: "/services/pool-restore/" }),
  repair: (label: string): TextSegment => ({ label, href: "/services/pool-repair/" }),
  plans: (label: string): TextSegment => ({ label, href: "/pricing/" }),
  phGuide: (label: string): TextSegment => ({ label, href: "/guides/why-pool-ph-keeps-rising/" }),
  filterGuide: (label: string): TextSegment => ({ label, href: "/guides/de-vs-cartridge-filter-cleaning-houston/" }),
  pumpGuide: (label: string): TextSegment => ({ label, href: "/guides/pool-pump-repair-vs-replace-variable-speed-texas/" }),
  saltGuide: (label: string): TextSegment => ({ label, href: "/guides/saltwater-vs-chlorine-pool-houston-tx/" }),
  greenGuide: (label: string): TextSegment => ({ label, href: "/guides/green-to-clean-after-texas-storms/" }),
  freezeGuide: (label: string): TextSegment => ({ label, href: "/guides/houston-pool-freeze-protection/" }),
};

interface QuestionInput
  extends Pick<GuideItem, "slug" | "title" | "metaDescription" | "category" | "summary" | "faqs" | "relatedServiceSlug"> {
  cover: keyof typeof COVERS;
  quickAnswer: RichText;
  sections: GuideSection[];
  sources: Source[];
  metaTitle?: string;
}

const plain = (text: RichText): string =>
  typeof text === "string" ? text : text.map((part) => (typeof part === "string" ? part : part.label)).join("");

function readTime({ quickAnswer, sections, faqs }: QuestionInput): string {
  const blocks = sections.flatMap((s) => [s, ...(s.subsections ?? [])]);
  const text = [
    plain(quickAnswer),
    ...blocks.flatMap((b) => [b.heading, ...b.paragraphs.map(plain), ...(b.bullets ?? []).map(plain)]),
    ...faqs.flatMap((f) => [f.q, f.a]),
  ].join(" ");
  return `${Math.max(2, Math.round(text.split(/\s+/).length / 220))} min read`;
}

export function questionGuide(input: QuestionInput): GuideItem {
  const { cover, ...guide } = input;
  return {
    ...guide,
    ...COVERS[cover],
    href: `/guides/${guide.slug}/`,
    metaTitle: guide.metaTitle ?? `${guide.title} | M&T Pool Service`,
    readTime: readTime(input),
    publishedDate: "2026-12-30",
    updatedDate: "2026-12-30",
  };
}
