import { WATER_QUESTIONS } from "./questions/water";
import { EQUIPMENT_QUESTIONS } from "./questions/equipment";
import { CARE_QUESTIONS } from "./questions/care";
import { HOUSTON_QUESTIONS } from "./questions/houston";

export type TextSegment = string | { label: string; href: string };
export type RichText = string | TextSegment[];

export interface GuideSectionImage {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface GuideSubsection {
  heading: string;
  paragraphs: RichText[];
  bullets?: RichText[];
}

export interface GuideSection {
  heading: string;
  paragraphs: RichText[];
  bullets?: RichText[];
  subsections?: GuideSubsection[];
  images?: GuideSectionImage[];
}

export type GuideCategory =
  | "Water Chemistry & Clarity"
  | "Equipment & Filtration"
  | "Maintenance & Troubleshooting"
  | "Houston Weather & Seasonal Care";

export const GUIDE_CATEGORIES: Array<{ name: GuideCategory; description: string }> = [
  {
    name: "Water Chemistry & Clarity",
    description:
      "Water balance, chlorine and saltwater systems, pH stability, and keeping backyard pools clear and safe.",
  },
  {
    name: "Equipment & Filtration",
    description:
      "DE and cartridge filters, pump diagnostics, variable-speed upgrades, and keeping your equipment pad reliable.",
  },
  {
    name: "Maintenance & Troubleshooting",
    description:
      "Weekly care checklists, what shapes a residential service estimate, and practical backyard troubleshooting.",
  },
  {
    name: "Houston Weather & Seasonal Care",
    description:
      "Protecting pools through Gulf Coast storms, heavy spring oak pollen, intense summer heat, and Texas freezes.",
  },
];

export interface GuideItem {
  slug: string;
  href: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: GuideCategory;
  readTime: string;
  publishedDate: string;
  updatedDate: string;
  reviewedBy?: string;
  draft?: boolean;
  heroImage: string;
  heroImageWidth: number;
  heroImageHeight: number;
  heroAlt: string;
  summary: string;
  quickAnswer?: RichText;
  sections: GuideSection[];
  faqs: Array<{ q: string; a: string }>;
  sources?: Array<{ label: string; href: string }>;
  relatedServiceSlug: string;
}

export const GUIDES: GuideItem[] = [
  {
    slug: "houston-pool-freeze-protection",
    href: "/guides/houston-pool-freeze-protection/",
    title: "Houston Pool Freeze Protection Guide: How to Prevent Cracked Pipes & Pumps",
    metaTitle: "Houston Pool Freeze Protection Guide | M&T Pool Service",
    metaDescription:
      "Protect your Richmond, Katy, Sugar Land, or Houston pool from a Texas hard freeze. Practical checklist for freeze guards, pumps, heaters, and power outages.",
    category: "Houston Weather & Seasonal Care",
    readTime: "5 min read",
    publishedDate: "2026-12-26",
    updatedDate: "2026-12-30",
    heroImage: "/pool6.webp",
    heroImageWidth: 540,
    heroImageHeight: 960,
    heroAlt: "Backyard pool with a raised spa spillway and a submerged tile platform under a cloudy sky",
    summary:
      "Every few winters, a hard Texas freeze catches Greater Houston homeowners off guard and cracks exposed PVC manifolds, pump housings, and heater headers. Here is a practical freeze-preparation guide for homeowners across Houston, Richmond, Katy, Sugar Land, and Fulshear.",
    sections: [
      {
        heading: "How Continuous Circulation Helps During a Texas Freeze",
        paragraphs: [
          "Unlike northern states, Houston-area pools are not winterized or drained for the season. Because the equipment pad sits above ground outdoors, stagnant water inside PVC pipes, filter tanks, pump volutes, and heater heat exchangers expands as it freezes — easily splitting PVC and cracking metal or polymer housings.",
          "Water still freezes at 32°F, and moving water does not significantly lower its freezing point. However, continuous circulation delays freezing by constantly pulling warmer water from the main body of the pool through exposed above-ground lines. Running your circulation pump continuously whenever air temperatures drop near freezing is your first line of defense during typical Gulf Coast cold snaps.",
        ],
      },
      {
        heading: "48-Hour Pre-Freeze Checklist for Houston Homeowners",
        paragraphs: [
          "Do not wait until midnight when temperatures drop below freezing to check your equipment pad. Complete these basic checks at least 24 to 48 hours before freezing weather arrives in Fort Bend County or Houston:",
        ],
        bullets: [
          "Check your automatic freeze-protection sensor (Pentair, Hayward, or Jandy) using your controller's manufacturer manual — confirm the pump switches on before the air reaches freezing and cycles between pool, spa, and water features.",
          "Top off the pool water level to the middle of the skimmer tile so pumps do not draw air and lose prime overnight.",
          [
            "Clean skimmer and pump baskets and verify filter pressure is normal so water flows strongly through every line — if pressure is already elevated, schedule a ",
            { label: "pool filter cleaning", href: "/services/filter-cleaning/" },
            " before freezing weather arrives.",
          ],
          "Check your automatic cleaner's manual: many homeowners remove robotic cleaners when freezing weather is forecast, and booster-pump lines should either circulate in freeze mode or be prepared per the manufacturer's instructions.",
          "Do NOT wrap a running pump motor tightly in plastic or wet blankets — motors require airflow to avoid overheating, and wet fabric can freeze solid.",
        ],
      },
      {
        heading: "What to Do If Power Goes Out Below Freezing",
        paragraphs: [
          "If a winter storm knocks out electricity in Houston, Richmond, Katy, Sugar Land, or Fulshear while temperatures are below 32°F, water stops circulating and can begin freezing inside above-ground pipes within a few hours.",
          "Because shutting off electrical breakers, relieving pressure on a filter tank, and opening drain plugs on pumps, filters, and gas heaters carry electrical, pressure, and equipment-damage risks, always follow your specific equipment manufacturer's manuals — or contact a qualified pool technician if you are unsure about any step.",
        ],
        bullets: [
          "Electrical safety first: Follow your panel and equipment manuals to disconnect pool power safely so pumps cannot restart unexpectedly when utility power returns. Never touch wet or damaged electrical panels — call a licensed electrician.",
          "Relieve filter tank pressure before touching any drain plug: A pool filter operates under pressure. Follow the filter manufacturer's instructions to verify power is off and pressure is fully relieved via the air relief valve before opening any drain plug or clamp.",
          "Equipment drain plugs: Each pump, filter tank, heater header, and salt system has specific drain locations listed in its owner's manual. If a plug is stuck, hard to reach, or part of a gas heater assembly, do not force it — call a pool professional rather than risking cracked threads or a gas/water leak.",
          "Keep removed plugs together: If you follow your manufacturer's drain-down procedure, store all plugs in one dry, labeled container (such as inside the pump strainer basket) so none go missing before restart.",
        ],
      },
      {
        heading: "Post-Freeze Inspection: Catching Hairline Leaks Early",
        paragraphs: [
          "Once temperatures stay safely above freezing (generally 40°F or higher), follow each equipment manufacturer's restart procedure — or schedule a professional post-freeze check — before restoring power. Watch the equipment pad closely for 10 minutes for spraying water at union nuts, weeping heater headers, air bubbles in the pump lid, or unusual pool water loss over the next 24 hours.",
          [
            "If you spot a cracked PVC manifold, leaking shaft seal, electrical issue, or heater error code after a ",
            { label: "Houston, TX", href: "/areas/houston-tx/" },
            " freeze, leave the system off and text a quick photo of your equipment pad to (321) 404-9902 for ",
            { label: "pool equipment repair", href: "/services/pool-repair/" },
            ". If your pump motor is noisy or failing, our ",
            { label: "pool pump repair vs. variable-speed upgrade guide", href: "/guides/pool-pump-repair-vs-replace-variable-speed-texas/" },
            " explains what to look for.",
          ],
        ],
      },
    ],
    faqs: [
      {
        q: "Should I turn my pool heater on during a Houston freeze?",
        a: "In most Houston freezes, running your pool heater is not necessary and uses a large amount of gas or electricity. Keeping water circulating continuously helps delay freezing in the plumbing, but the heater itself may need more: Pentair's MasterTemp manual, for example, says to shut the heater down and winterize it, which includes draining it, if air temperatures are expected to drop below freezing. Check your own heater's manual before a freeze — many heat pumps are not designed to operate efficiently below certain air temperatures — and ask a pool technician if you are unsure how your system should be set.",
      },
      {
        q: "What temperature should my pool freeze guard be set to in Texas?",
        a: "Follow your controller's manual, because the adjustable range varies by model, and make sure circulation starts before the air reaches 32°F. Pentair's IntelliFlo variable-speed pump, for example, can be set from 40°F to 50°F and comes set at 40°F. Its manual also warns that this built-in feature protects the pump, not the rest of the pool.",
      },
      {
        q: "Do you repair freeze-cracked pool pipes and pumps in Richmond, Katy, and Sugar Land?",
        a: "Yes. M&T Pool Service repairs freeze-damaged PVC plumbing, pump housings, valves, filters, and heaters across Houston and Fort Bend County.",
      },
    ],
    relatedServiceSlug: "pool-repair",
  },
  {
    slug: "green-to-clean-after-texas-storms",
    href: "/guides/green-to-clean-after-texas-storms/",
    title: "Green-to-Clean Pool Recovery After Heavy Houston Rain & Storms",
    metaTitle: "Green-to-Clean Pool Recovery After Houston Storms | M&T Pool Service",
    metaDescription:
      "Did a Gulf Coast rainstorm or pump outage turn your pool green? Learn how green-to-clean recovery works in Houston, Richmond, and Katy — and when acid wash is needed.",
    category: "Houston Weather & Seasonal Care",
    readTime: "5 min read",
    publishedDate: "2026-12-26",
    updatedDate: "2026-12-30",
    heroImage: "/photos/blue-tile-pool.webp",
    heroImageWidth: 916,
    heroImageHeight: 908,
    heroAlt: "Clear pool with blue waterline tile cared for in the Houston area",
    summary:
      "After a Gulf Coast thunderstorm, hurricane, or summer pump failure, a crystal-blue Houston pool can turn dark emerald green within days. Here is why it happens, how chemical green-to-clean works, and when draining is actually safe in Texas.",
    sections: [
      {
        heading: "Why Heavy Houston Rain Turns Pools Green So Fast",
        paragraphs: [
          "Rainwater itself does not contain algae, but heavy downpours in Richmond, Katy, Sugar Land, and West Houston wash massive loads of oak leaves, lawn fertilizer (phosphates), pollen, and soil straight off patios and roofs into your pool while diluting your sanitizer and cyanuric acid (stabilizer).",
          "Combine zero free chlorine with 90°F+ Texas water temperatures and direct sunlight, and microscopic algae can spread quickly — turning clear water hazy and then opaque green within days.",
        ],
      },
      {
        heading: "Chemical Green-to-Clean vs. Drain & Acid Wash",
        paragraphs: [
          "Many homeowners assume a dark green pool automatically has to be drained. In Greater Houston, draining an inground gunite/plaster pool carries real hydrostatic pressure risk when the local water table is high after heavy storms — an empty shell can literally float or crack.",
          [
            "Whenever the plaster is structurally sound and leaves can be scooped out, a structured chemical ",
            { label: "green-to-clean pool recovery", href: "/services/pool-restore/" },
            " is safer and faster:",
          ],
        ],
        bullets: [
          "Step 1 — Heavy Debris Removal: Scoop all leaves and organic sludge off the floor first; chlorine gets wasted fighting leaves instead of algae.",
          [
            "Step 2 — pH Adjustment & Hyper-Chlorination: Bring pH to the low end of the normal range, around 7.2. The ",
            { label: "CDC notes", href: "https://www.cdc.gov/healthy-swimming/about/home-pool-and-hot-tub-water-treatment-and-testing.html" },
            " that chlorine kills germs less well as pH rises, and this ",
            { label: "EPA-registered chlorine label", href: "https://www3.epa.gov/pesticides/chem_search/ppls/001258-01069-20241009.pdf" },
            " keeps pool pH between 7.2 and 7.6. Then dose liquid shock by its own label and your stabilizer (CYA) level.",
          ],
          "Step 3 — Continuous Filtration & Brushing: Run the pump 24/7 and brush walls, steps, and benches aggressively to break open algae biofilms.",
          [
            "Step 4 — Deep Filter Cleanings: As dead algae turns the water cloudy grey-blue, your DE or cartridge filter loads up rapidly and needs a ",
            { label: "professional filter cleaning", href: "/services/filter-cleaning/" },
            " so circulation stays strong (see our ",
            { label: "DE vs. cartridge filter cleaning guide", href: "/guides/de-vs-cartridge-filter-cleaning-houston/" },
            ").",
          ],
          "Step 5 — Vacuum to Waste & Final Rebalancing: Vacuum settled dead algae and fine-tune chlorine, pH, alkalinity, stabilizer, and calcium.",
        ],
      },
      {
        heading: "When an Acid Wash IS the Right Call",
        paragraphs: [
          "If a pool has sat neglected for many months with thick black algae roots, dark copper/iron mineral stains, or heavy calcium scale etched into the plaster, chemical shocking alone will clear the water but leave discolored walls behind. Once ground moisture settles, a controlled drain and acid wash strips off the top microscopic stained layer and restores bright plaster.",
          "Leave draining and acid washing to a professional. The job means working with strong acid inside an empty pool, and a shell that is drained while the ground is still wet can crack or lift. Please do not try it yourself.",
        ],
      },
      {
        heading: "How Long Does Recovery Take?",
        paragraphs: [
          [
            "In our experience, a typical green pool clears in about 3 to 5 days, and a heavy swamp-green pool in about 5 to 7 days with multiple visits and filter cleanings. The exact time depends on the condition of your pump and filter system, how many leaves fall into the pool during those days, and how much debris is on the floor. Once the water is clear, ",
            { label: "weekly pool maintenance", href: "/services/pool-maintenance/" },
            " keeps algae from returning. Want a fast quote? Text or WhatsApp a photo of your pool to (321) 404-9902 and we will tell you upfront whether chemical recovery or an acid wash makes more sense.",
          ],
        ],
      },
    ],
    faqs: [
      {
        q: "Can I swim right after shocking a green pool?",
        a: "No. Wait until the water is completely clear (you can clearly see the main drain at the deep end) and free chlorine is back within the range on your product's label. The CDC gives 1–4 ppm as the typical range, with at least 2 ppm if the pool uses stabilizer (cyanuric acid), and a pH of 7.0–7.8.",
      },
      {
        q: "Will a green-to-clean clog my pool filter?",
        a: "Yes, dead algae fills cartridge pleats and DE grids rapidly. A thorough filter cleaning during and/or right after recovery is essential to finish clearing cloudy water.",
      },
      {
        q: "How much does green-to-clean pool recovery cost in Houston or Richmond?",
        a: "Cost depends on pool gallonage, algae severity, debris load, and whether a filter tear-down or acid wash is needed. Send us a photo via text or WhatsApp at (321) 404-9902 for an honest same-day estimate.",
      },
    ],
    sources: [
      { label: "CDC: Guidelines for keeping your pool safe and healthy", href: "https://www.cdc.gov/healthy-swimming/safety/what-you-can-do-to-stay-healthy-in-swimming-pools.html" },
      { label: "CDC: Home pool water treatment and testing", href: "https://www.cdc.gov/healthy-swimming/about/home-pool-and-hot-tub-water-treatment-and-testing.html" },
      { label: "EPA-registered label: HTH granular pool chlorine", href: "https://www3.epa.gov/pesticides/chem_search/ppls/001258-01069-20241009.pdf" },
    ],
    relatedServiceSlug: "pool-restore",
  },
  {
    slug: "pool-service-cost-richmond-katy-tx",
    href: "/guides/pool-service-cost-richmond-katy-tx/",
    title: "What Affects a Weekly Pool Service Quote in Richmond, Katy & Sugar Land, TX?",
    metaTitle: "What Affects a Pool Service Quote in Richmond & Katy, TX | M&T Pool Service",
    metaDescription:
      "Learn the five factors that shape a weekly pool service quote in Richmond, Katy, Sugar Land, Fulshear, and Houston, TX — and what every weekly visit should include.",
    category: "Maintenance & Troubleshooting",
    readTime: "4 min read",
    publishedDate: "2026-12-26",
    updatedDate: "2026-12-30",
    heroImage: "/pool.webp",
    heroImageWidth: 540,
    heroImageHeight: 960,
    heroAlt: "Sparkling backyard swimming pool in Richmond and Katy, TX with weekly service",
    summary:
      "Homeowners in Aliana, Cinco Ranch, Pecan Grove, Riverstone, and Cross Creek Ranch often receive very different quotes for weekly pool maintenance. Here is what actually changes an estimate in Greater Houston — and what a reliable weekly visit should always include.",
    sections: [
      {
        heading: "How Weekly Pool Service Quotes Work in Greater Houston & Fort Bend",
        paragraphs: [
          [
            "Across ",
            { label: "Richmond, TX", href: "/areas/richmond-tx/" },
            ", Katy, Sugar Land, Fulshear, and Houston, M&T Pool Service offers three flexible ",
            { label: "weekly pool maintenance", href: "/services/pool-maintenance/" },
            " tiers with no annual lock-in contracts and a weekly digital report with pool photos — compare all ",
            { label: "pool service plans", href: "/pricing/" },
            " including Chemical-Only / Partial service (ideal for robotic cleaners), Full Weekly Maintenance, and our VIP All-Inclusive Plan with 2 deep filter cleanings per year included.",
          ],
          [
            "One-time services include ",
            { label: "DE or cartridge filter cleanings", href: "/services/filter-cleaning/" },
            " (recommended every 3–6 months), One-Time / Vacation Pool Cleanings for clear pools, green-to-clean recoveries, and equipment repairs. Because every backyard pool is different, our technician evaluates your pool or equipment pad first and provides a clear, upfront custom quote before any work begins.",
          ],
        ],
      },
      {
        heading: "5 Factors That Change Your Weekly Pool Service Estimate",
        paragraphs: [
          "Two pools on the same street can have different weekly quotes for completely legitimate reasons:",
        ],
        bullets: [
          "Pool Size & Gallonage: A 10,000-gallon cocktail pool uses far less chlorine, acid, and brushing time than a 28,000-gallon lagoon pool with a raised spa and waterfall.",
          "Tree Cover & Landscaping: Mature live oaks and crepe myrtles (common in Pecan Grove, First Colony, and Sugar Creek) drop heavy leaves and pollen that require extra netting and vacuuming.",
          [
            "Chlorine vs. Saltwater Systems: Saltwater pools produce their own chlorine via a salt cell, though they still require regular pH/acid control, stabilizer, salt checks, and periodic cell inspection (see our ",
            { label: "saltwater vs. chlorine pools comparison", href: "/guides/saltwater-vs-chlorine-pool-houston-tx/" },
            ").",
          ],
          "Attached Spas & Water Features: Raised spillways, sheer descents, and bubblers aerate water constantly, pushing pH upward faster in Houston heat.",
          "Included Routine Chemicals vs. Add-Ons: Always verify whether routine balancing chemicals (chlorine, muriatic acid, baking soda) are included or billed separately — specialty treatments like phosphate removers, stabilizer, or salt bags are typically quoted transparently when needed.",
        ],
      },
      {
        heading: "What Should Always Be Included Every Week",
        paragraphs: [
          "Be cautious of rock-bottom \"splash-and-dash\" quotes where a technician dumps chlorine and leaves in 3 minutes. Reliable weekly service should cover a full 5-point visit: water chemistry testing and balancing, surface skimming, emptying skimmer/pump/cleaner baskets, brushing walls and steps, floor vacuuming as needed, and a visual equipment and pressure check.",
          "At M&T Pool Service, we never lock homeowners into annual contracts — we earn your business week after week across Richmond, Katy, Sugar Land, Fulshear, Missouri City, Rosenberg, Stafford, and West Houston.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you require a 12-month contract for weekly pool cleaning?",
        a: "No. M&T Pool Service offers straightforward month-to-month weekly pool service with no long-term lock-in contracts.",
      },
      {
        q: "Is weekly pool service worth it in Houston winter months?",
        a: "Yes. Houston winters stay mild enough for algae to bloom between cold fronts while oak leaves drop heavily, and weekly pad checks catch freeze-protection or pump issues before expensive damage happens.",
      },
      {
        q: "How do I get an exact quote for my pool?",
        a: "Call or text (321) 404-9902, message us on WhatsApp, or submit our quote form with your city/ZIP code. We respond the same day in English or Spanish.",
      },
    ],
    relatedServiceSlug: "pool-maintenance",
  },
  {
    slug: "de-vs-cartridge-filter-cleaning-houston",
    href: "/guides/de-vs-cartridge-filter-cleaning-houston/",
    title: "DE vs. Cartridge Pool Filters in Houston: How Often Should You Clean Them?",
    metaTitle: "DE vs. Cartridge Pool Filter Cleaning Guide | Houston, TX | M&T Pool Service",
    metaDescription:
      "Learn how often to clean DE and cartridge pool filters in Houston, Richmond, and Katy, TX — plus warning signs your filter is straining your pool pump.",
    category: "Equipment & Filtration",
    readTime: "4 min read",
    publishedDate: "2026-12-26",
    updatedDate: "2026-12-30",
    heroImage: "/filter-beforeafter.webp",
    heroImageWidth: 720,
    heroImageHeight: 960,
    heroAlt: "Before and after deep cleaning of clogged pool filter cartridges in Houston, TX",
    summary:
      "Your pool filter is the lungs of your backyard pool. Between Houston spring oak pollen, sunscreen, dust, and summer storms, waiting too long between filter cleanings causes cloudy water, wasted chlorine, and premature pump failure.",
    sections: [
      {
        heading: "How DE and Cartridge Filters Differ",
        paragraphs: [
          "Nearly all modern residential pools in Richmond, Katy, Sugar Land, Fulshear, and West Houston use either a Cartridge filter (such as Pentair Clean & Clear Plus, Hayward SwimClear, or Jandy CL) or a Diatomaceous Earth (DE) filter (such as Pentair FNS Plus, Hayward Pro-Grid, or Jandy DEV).",
          "Cartridge filters trap debris down to about 10 microns (it varies by model) across four pleated polyester cartridges and require zero backwashing, making them popular in newer master-planned communities like Cross Creek Ranch, Aliana, and Harvest Green. DE filters coat internal fabric grids with diatomaceous earth powder to filter down to about 5 microns — finer filtration, with periodic backwashing plus full tear-down cleanings.",
        ],
      },
      {
        heading: "Recommended Cleaning Schedule in Greater Houston",
        paragraphs: [
          "Because Houston pools run 12 months a year under heavy pollen, dust, and long swim seasons, we recommend a full professional tear-down cleaning every 3 to 6 months. That is our own recommendation for this area. Manufacturers go by pressure instead, so clean sooner if your gauge calls for it (see the warning signs below). That means at least these two each year:",
        ],
        bullets: [
          "Spring Cleaning (April–May): Right after Texas live-oak pollen and spring storms coat pleats and DE grids.",
          "Fall Cleaning (September–October): After peak summer swim load, sunscreen oils, and algae spores accumulate.",
          [
            "Extra Cleanings Needed: Immediately after any ",
            { label: "green-to-clean algae recovery", href: "/guides/green-to-clean-after-texas-storms/" },
            ", backyard construction/landscaping dust, or heavy storm flooding.",
          ],
        ],
      },
      {
        heading: "5 Warning Signs Your Pool Filter Is Overdue",
        paragraphs: [
          "Do not wait for your calendar if you notice any of these symptoms at your pool or equipment pad:",
        ],
        bullets: [
          [
            "Filter pressure gauge reads 8–10 PSI higher than its clean starting baseline. The exact figure depends on the model: ",
            { label: "Pentair", href: "https://www.pentair.com/content/dam/extranet/nam/pentair-pool/residential/filters/clean-and-clear-family/clean-and-clear-plus/clean-and-clear-plus-guides-manuals/clean-and-clear-plus-install-guide-2025-english.pdf" },
            " says about 10 PSI for its Clean & Clear Plus, and ",
            { label: "Hayward", href: "https://hayward.com/media/akeneo_connector/asset_files/S/w/SwimClear_Cxx30_8c81.pdf" },
            " says 7 to 10 PSI for its SwimClear.",
          ],
          "Water stays dull or slightly cloudy even when chlorine and pH test in range.",
          "Weak water flow coming out of return jets or sluggish spillway waterfall.",
          "Automatic pressure-side or suction-side pool cleaner barely moves across the floor.",
          [
            "White DE powder blowing back into the pool through return jets (usually a torn DE grid or cracked manifold that needs immediate ",
            { label: "pool equipment repair", href: "/services/pool-repair/" },
            ").",
          ],
        ],
      },
      {
        heading: "Before You Open the Filter: Power Off, Pressure at Zero",
        paragraphs: [
          [
            "A pool filter holds water and air under pressure. Pentair warns in its ",
            { label: "cartridge", href: "https://www.pentair.com/content/dam/extranet/nam/pentair-pool/residential/filters/clean-and-clear-family/clean-and-clear-plus/clean-and-clear-plus-guides-manuals/clean-and-clear-plus-install-guide-2025-english.pdf" },
            " and ",
            { label: "DE", href: "https://www.pentair.com/content/dam/extranet/nam/pentair-pool/residential/filters/fns-plus/manual/fns-plus-install-guide-2025.pdf" },
            " filter manuals that trapped air can blow the lid off with deadly force. Follow your own filter's manual, and never skip these steps:",
          ],
        ],
        bullets: [
          "Shut off power to the pump and any automatic controls at the circuit breaker, so nothing can start while you work.",
          "Open the air relief valve on top of the filter, then stand clear while the pressure escapes.",
          "Wait until the gauge reads zero before you touch the clamp or lid. If it does not drop to zero, leave the filter closed: there may still be pressure inside, or the gauge may need replacing.",
          "If you are unsure about any step, stop and call a pool professional.",
        ],
      },
      {
        heading: "What a Proper Professional Filter Cleaning Includes",
        paragraphs: [
          [
            "Simply hosing off the outside of a cartridge or backwashing a DE tank leaves oils, sunscreen, and compacted debris trapped deep inside. Our 5-step ",
            { label: "pool filter cleaning", href: "/services/filter-cleaning/" },
            " process includes safe depressurization, full manifold/cartridge removal, inspection for torn pleats or cracked grids, thorough washing and degreasing, belly-band O-ring cleaning and lubrication, fresh DE recharge (for DE systems), and clean PSI verification — paired smoothly with ",
            { label: "weekly pool maintenance", href: "/services/pool-maintenance/" },
            ".",
          ],
        ],
      },
    ],
    faqs: [
      {
        q: "How long do pool filter cartridges and DE grids last?",
        a: "The EPA's WaterSense pool guide (2022) lists lifetimes of 2 to 4 years for filter cartridges and 2 to 3 years for DE grids. Actual life depends on the filter, your water chemistry, and how it is cleaned.",
      },
      {
        q: "Does backwashing a DE filter replace a full filter cleaning?",
        a: "No. Backwashing only flushes loose debris and leaves compacted DE cake and body oils stuck between the grids. A full disassembly and wash is still needed, and we recommend it every 3 to 6 months in the Houston area.",
      },
      {
        q: "Do you clean Pentair, Hayward, and Jandy filters?",
        a: "Yes — we service all major cartridge and DE pool filters across Richmond, Katy, Sugar Land, Fulshear, Missouri City, Rosenberg, Stafford, and West Houston.",
      },
    ],
    sources: [
      { label: "EPA WaterSense: Pool water efficiency guide (filter types and lifetimes)", href: "https://www.epa.gov/system/files/documents/2022-09/ws-outdoor-pool-guide.pdf" },
      { label: "Pentair: Clean & Clear Plus cartridge filter manual", href: "https://www.pentair.com/content/dam/extranet/nam/pentair-pool/residential/filters/clean-and-clear-family/clean-and-clear-plus/clean-and-clear-plus-guides-manuals/clean-and-clear-plus-install-guide-2025-english.pdf" },
      { label: "Pentair: FNS Plus DE filter manual", href: "https://www.pentair.com/content/dam/extranet/nam/pentair-pool/residential/filters/fns-plus/manual/fns-plus-install-guide-2025.pdf" },
      { label: "Hayward: SwimClear cartridge filter manual", href: "https://hayward.com/media/akeneo_connector/asset_files/S/w/SwimClear_Cxx30_8c81.pdf" },
    ],
    relatedServiceSlug: "filter-cleaning",
  },
  {
    slug: "saltwater-vs-chlorine-pool-houston-tx",
    href: "/guides/saltwater-vs-chlorine-pool-houston-tx/",
    title: "Saltwater vs. Chlorine Pools in Houston, TX: Maintenance, Corrosion & Salt Cell Care",
    metaTitle: "Saltwater vs. Chlorine Pools in Houston, TX | M&T Pool Service",
    metaDescription:
      "Comparing saltwater and traditional chlorine pools in Richmond, Katy, Sugar Land & Fulshear, TX: stone corrosion, salt cell care, weekly chemistry & long-term upkeep.",
    category: "Water Chemistry & Clarity",
    readTime: "5 min read",
    publishedDate: "2026-12-27",
    updatedDate: "2026-12-30",
    heroImage: "/pool2.webp",
    heroImageWidth: 540,
    heroImageHeight: 960,
    heroAlt: "Sparkling saltwater residential swimming pool maintained in Katy and Sugar Land, TX",
    summary:
      "Saltwater pools are hugely popular across Katy, Sugar Land, Richmond, and Fulshear — but they are not maintenance-free. Here is how saltwater and traditional chlorine pools really compare in the Greater Houston climate.",
    sections: [
      {
        heading: "How a Saltwater Pool Actually Works (Yes, It Still Uses Chlorine)",
        paragraphs: [
          [
            "The biggest myth among new Texas pool owners is that a saltwater pool is chlorine-free. In reality, a salt chlorine generator (such as Pentair IntelliChlor, Hayward AquaRite, or Jandy AquaPure) uses electrolysis to convert dissolved pool salt into chlorine sanitizer automatically as water passes through the salt cell. The right salt level depends on the model: the ",
            { label: "Pentair IntelliChlor manual", href: "https://www.pentair.com/content/dam/extranet/nam/pentair-pool/residential/sanitizers/intellichlor/intellichlor-installation-users-guide-ic15-ic20-ic40-ic60.pdf" },
            " gives 3,600 ppm as ideal, and the ",
            { label: "Hayward AquaRite manual", href: "https://hayward.com/media/akeneo_connector/asset_files/0/9/092623_RevD_53e4.pdf" },
            " gives 3,200 ppm.",
          ],
          "That steady, low-level chlorine generation produces silky-feeling water — which is why so many families in Cinco Ranch, Aliana, Cross Creek Ranch, and Riverstone prefer saltwater systems.",
        ],
      },
      {
        heading: "Houston Climate Realities: Flagstone, pH Drift & Heavy Rain",
        paragraphs: [
          "Gulf Coast heat, torrential rainstorms, and popular Texas backyard finishes create a few specific quirks for saltwater pools:",
        ],
        bullets: [
          "Constant pH Creep: Saltwater generators naturally push water pH upward every week, requiring consistent muriatic acid dosing so calcium scale does not build up on tile lines and inside the salt cell.",
          "Soft Natural Stone Coping: Porous Oklahoma flagstone and soft limestone coping can flake or pit over years of splash-out salt crystals if not properly sealed and rinsed after heavy swim days.",
          "Heavy Rain Dilution: A big Houston storm can dilute salt and cyanuric acid (stabilizer), so both should be tested afterward and rebalanced if needed.",
          [
            "Winter Cold Water Cutoff: Most salt cells automatically stop generating chlorine when pool water drops below around 50–52°F, depending on the model, so liquid chlorine may need to be added by hand during winter cold snaps (see our ",
            { label: "Houston pool freeze protection guide", href: "/guides/houston-pool-freeze-protection/" },
            ").",
          ],
        ],
      },
      {
        heading: "Handling Muriatic Acid Safely",
        paragraphs: [
          [
            "Both kinds of pool may need muriatic acid to bring pH down, and it can cause severe injuries. The ",
            { label: "CDC's pool chemical safety steps", href: "https://www.cdc.gov/mmwr/volumes/68/wr/mm6819a2.htm" },
            " and the ",
            { label: "Pentair IntelliChlor manual", href: "https://www.pentair.com/content/dam/extranet/nam/pentair-pool/residential/sanitizers/intellichlor/intellichlor-installation-users-guide-ic15-ic20-ic40-ic60.pdf" },
            " agree on the basics:",
          ],
        ],
        bullets: [
          "Read the product label before every use and follow it for how much to add and how.",
          "Wear chemical-resistant gloves and eye protection, and work where there is plenty of fresh air.",
          "Always add acid to water. Never add water to acid, because it can react violently.",
          "Never mix acid with chlorine or any other pool chemical. Acid and chlorine together can release toxic gas.",
          "Keep it locked away from children and pets.",
          "Cleaning a salt cell with acid is a separate job: power off first, and follow the cell's manual exactly, or leave it to a technician.",
        ],
      },
      {
        heading: "Long-Term Upkeep Compared in Fort Bend & West Houston",
        paragraphs: [
          [
            "M&T Pool Service maintains both chlorine and saltwater pools on month-to-month ",
            { label: "weekly pool maintenance", href: "/services/pool-maintenance/" },
            " plans with a detailed photo report after every visit (compare our ",
            { label: "pool service plans", href: "/pricing/" },
            "). Over 5 years, saltwater owners buy less bulk chlorine week to week, but should plan for periodic salt cell inspections/cleanings and eventual salt cell replacement (",
            { label: "Pentair", href: "https://www.pentair.com/content/dam/extranet/nam/pentair-pool/residential/sanitizers/intellichlor/intellichlor-installation-users-guide-ic15-ic20-ic40-ic60.pdf" },
            ", for example, designs its IntelliChlor cell for approximately 10,000 hours of operation) — and our ",
            { label: "pool equipment repair", href: "/services/pool-repair/" },
            " team handles cell and control-board diagnostics when needed.",
          ],
          "Traditional chlorine pools have lower upfront equipment cost and a lower risk of salt damage to soft stone decking, making them a great fit for older established yards in Pecan Grove, First Colony, and Mission Bend.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does a saltwater pool still need weekly pool service in Houston?",
        a: "Yes. Saltwater pools still require weekly pH and acid balancing, stabilizer checks, skimming, brushing, basket clearing, filter monitoring, and regular salt cell inspections to prevent calcium buildup and algae.",
      },
      {
        q: "How often should my salt cell be inspected and cleaned?",
        a: "We inspect salt cells every 3 months in Greater Houston and only perform gentle acid cleaning when white calcium scale is visibly forming on the titanium plates, which maximizes cell life.",
      },
      {
        q: "Can M&T Pool Service repair or replace my Pentair, Hayward, or Jandy salt system?",
        a: "Yes — we diagnose salt cell error lights, flow switches, control boards, and replacements across Richmond, Katy, Sugar Land, Fulshear, Missouri City, Rosenberg, Stafford, and West Houston.",
      },
    ],
    sources: [
      { label: "Pentair: IntelliChlor salt chlorine generator manual", href: "https://www.pentair.com/content/dam/extranet/nam/pentair-pool/residential/sanitizers/intellichlor/intellichlor-installation-users-guide-ic15-ic20-ic40-ic60.pdf" },
      { label: "Hayward: AquaRite salt chlorine generator manual", href: "https://hayward.com/media/akeneo_connector/asset_files/0/9/092623_RevD_53e4.pdf" },
      { label: "CDC: Pool chemical injuries and safety steps", href: "https://www.cdc.gov/mmwr/volumes/68/wr/mm6819a2.htm" },
      { label: "CDC: Guidelines for keeping your pool safe and healthy", href: "https://www.cdc.gov/healthy-swimming/safety/what-you-can-do-to-stay-healthy-in-swimming-pools.html" },
    ],
    relatedServiceSlug: "pool-maintenance",
  },
  {
    slug: "pool-pump-repair-vs-replace-variable-speed-texas",
    href: "/guides/pool-pump-repair-vs-replace-variable-speed-texas/",
    title: "Pool Pump Loud, Leaking, or Dead? Repair vs. Variable-Speed Upgrade in Houston, TX",
    metaTitle: "Pool Pump Repair vs. Variable-Speed Upgrade | Houston, TX | M&T Pool Service",
    metaDescription:
      "Noisy, leaking, or dead pool pump in Richmond, Katy, or Sugar Land, TX? Learn when a simple seal/motor repair makes sense vs. upgrading to a variable-speed pump.",
    category: "Equipment & Filtration",
    readTime: "5 min read",
    publishedDate: "2026-12-27",
    updatedDate: "2026-12-30",
    heroImage: "/pool4.webp",
    heroImageWidth: 540,
    heroImageHeight: 960,
    heroAlt: "Clear backyard swimming pool circulating smoothly with an energy-efficient pump in Houston, TX",
    summary:
      "When a pool pump starts screeching, dripping water under the motor, or tripping the breaker in 95°F Houston heat, you only have a few days before the water turns green. Here is how to decide honestly between repairing your pump or upgrading to a variable-speed model.",
    sections: [
      {
        heading: "4 Common Pool Pump Problems We Can Often Repair Same Week",
        paragraphs: [
          [
            "Safety first: before you open the pump lid, clear the basket, or touch anything on the motor, switch the pump off at the circuit breaker. A timer or keypad is not enough. The ",
            { label: "Pentair IntelliFlo manual", href: "https://a.storyblok.com/f/97589/3f2e019fc3/intelliflo_variable_speed_installation_and_users_guide_english.pdf" },
            " warns that working on a pump with the power connected can cause death or serious injury from electric shock. Leave wiring, capacitors, and motor work to a qualified professional.",
          ],
          [
            "Not every noisy or leaking pump needs a full replacement. Many equipment pad failures across Richmond, Katy, Sugar Land, and ",
            { label: "Houston, TX", href: "/areas/houston-tx/" },
            " are straightforward ",
            { label: "pool equipment repair", href: "/services/pool-repair/" },
            " jobs when caught early:",
          ],
        ],
        bullets: [
          "Water Dripping Between Motor & Pump Housing: Usually a worn mechanical shaft seal. Catching it early prevents water from entering the motor bearings and rusting out the shaft.",
          "Pump Hums for a Few Seconds Then Clicks Off: Frequently a failed start/run capacitor or seized impeller jammed with pine needles/pebbles — often a straightforward repair.",
          "Pump Loses Prime or Pulls Air Bubbles: Typically caused by a dry/cracked pump lid O-ring, loose union nut, low pool water level, or suction-side diverter valve seal leak.",
          "Loud Grinding or Screaming Noise: Worn motor bearings (usually caused by an old shaft seal leak). If the wet-end housing is still solid, a motor + seal swap may be cheaper than replacing the whole pump.",
        ],
      },
      {
        heading: "When Upgrading to a Variable-Speed Pump Makes Sense in Texas",
        paragraphs: [
          "Since federal DOE efficiency regulations took effect, most older high-horsepower single-speed replacement motors are phased out anyway — and running an old 2 HP single-speed pump 8–10 hours a day in Greater Houston draws heavy electricity every month.",
          [
            "Modern variable-speed pumps (such as Pentair IntelliFlo3, Hayward TriStar VS, or Jandy ePump) run more quietly at lower RPMs for longer filtration cycles. ",
            { label: "ENERGY STAR", href: "https://www.energystar.gov/products/pool_pumps" },
            " says certified in-ground pool pumps use 20% less energy than standard pool pumps. Your own savings depend on the pump you have now and on the speeds and hours you run. A new pump also has to be wired in by a licensed electrician or a qualified service professional, with the power off at the breaker. Whichever pump you have, keep up with regular ",
            { label: "DE and cartridge filter cleaning", href: "/services/filter-cleaning/" },
            ". If a failed pump already turned your water green, we can pair the fix with ",
            { label: "green-to-clean pool restoration", href: "/services/pool-restore/" },
            ".",
          ],
        ],
      },
      {
        heading: "Honest Diagnostics First — Text Us a 10-Second Video",
        paragraphs: [
          "You do not need to guess whether you need a shaft seal, capacitor, motor, or full variable-speed upgrade. Text or WhatsApp a short photo or 10-second video of your pump running (plus the label on the motor) to (321) 404-9902 and our technicians will give you an upfront repair vs. replacement recommendation across Richmond, Katy, Sugar Land, Fulshear, Missouri City, Rosenberg, Stafford, and West Houston.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long can my pool go without a running pump in Houston summer heat?",
        a: "In summer Texas temperatures (85–95°F+), stagnant pool water can start turning hazy or green within days. If your pump stops, brush daily and add liquid chlorine while waiting for fast repair.",
      },
      {
        q: "Which variable-speed pool pump brands do you install and repair?",
        a: "We diagnose, repair, and install Pentair, Hayward, and Jandy variable-speed pumps and integrate them with existing automation panels and freeze-protection sensors.",
      },
      {
        q: "Do you offer upfront repair estimates before replacing parts?",
        a: "Yes. We inspect your equipment pad, explain what failed and why, and give you a clear upfront quote before doing any work.",
      },
    ],
    sources: [
      { label: "ENERGY STAR: Pool pumps", href: "https://www.energystar.gov/products/pool_pumps" },
      { label: "Pentair: IntelliFlo variable-speed pump manual", href: "https://a.storyblok.com/f/97589/3f2e019fc3/intelliflo_variable_speed_installation_and_users_guide_english.pdf" },
    ],
    relatedServiceSlug: "pool-repair",
  },
  {
    slug: "why-pool-ph-keeps-rising",
    href: "/guides/why-pool-ph-keeps-rising/",
    title: "Why Does My Pool pH Keep Rising?",
    metaTitle: "Why Does My Pool pH Keep Rising? | M&T Pool Service",
    metaDescription:
      "Learn common reasons pool pH keeps rising, what to check in your water tests, and when to call a pool technician in Houston or Richmond.",
    category: "Water Chemistry & Clarity",
    readTime: "5 min read",
    publishedDate: "2026-12-30",
    updatedDate: "2026-12-30",
    heroImage: "/guides/why-pool-ph-keeps-rising/cover.webp",
    heroImageWidth: 1152,
    heroImageHeight: 864,
    heroAlt: "Illustration of a pool pH color comparator scale rising from 7.2 toward 8.0 above stylized blue water waves",
    summary:
      "A practical troubleshooting guide to why swimming pool pH keeps drifting upward, what to check in your test results, and when to bring in a pool technician.",
    quickAnswer:
      "Pool pH most often keeps rising because water aeration releases dissolved carbon dioxide (CO2), a saltwater chlorine generator drives off more CO2 as it runs, Total Alkalinity (TA) is running high, or new plaster and alkaline fill water are pushing water chemistry upward. The exact driver varies from pool to pool, so testing pH and Total Alkalinity together is the best first step before making any adjustment.",
    sections: [
      {
        heading: "What Causes Pool pH to Keep Rising?",
        paragraphs: [
          "In residential backyard pools across Greater Houston and Fort Bend County, rising pH is usually caused by normal physical and chemical processes rather than a single sudden failure. Knowing which factor fits your pool helps you stop chasing the same reading every week.",
        ],
        subsections: [
          {
            heading: "Aeration and surface agitation",
            paragraphs: [
              "Dissolved carbon dioxide (CO2) acts as a mild acid in pool water. Whenever water splashes or mixes vigorously with air—through raised spa spillways, rock waterfalls, deck jets, return jets pointed upward, or heavy weekend swimming—CO2 escapes into the atmosphere and pH climbs.",
              "Distinguishing clue: pH rises fastest after running water features or spa jets for several hours, while Total Alkalinity stays roughly the same.",
            ],
          },
          {
            heading: "Saltwater chlorine generators",
            paragraphs: [
              [
                "Saltwater systems such as Pentair IntelliChlor or Hayward AquaRite convert dissolved salt into chlorine through electrolysis. The cell also releases tiny hydrogen bubbles, which help carry dissolved CO2 out of the water, so pH tends to creep upward week after week (see our ",
                { label: "saltwater vs. chlorine pools comparison", href: "/guides/saltwater-vs-chlorine-pool-houston-tx/" },
                ").",
              ],
              "Distinguishing clue: Steady weekly pH drift even when water features are off, sometimes accompanied by white calcium deposits on the waterline tile or inside the salt cell.",
            ],
          },
          {
            heading: "High Total Alkalinity (TA)",
            paragraphs: [
              [
                "Total Alkalinity measures your water's ability to buffer pH changes. ",
                { label: "Pentair's IntelliChlor manual", href: "https://www.pentair.com/content/dam/extranet/nam/pentair-pool/residential/sanitizers/intellichlor/intellichlor-installation-users-guide-ic15-ic20-ic40-ic60.pdf" },
                ", for example, lists a target range of 80 to 120 ppm. When TA sits well above that range, the water resists staying at a lower pH and pulls pH back upward quickly after adjustments.",
              ],
              "Distinguishing clue: pH rebounds within a day or two of lowering it while your test shows Total Alkalinity above 120 ppm.",
            ],
          },
          {
            heading: "Curing plaster and alkaline fill water",
            paragraphs: [
              "Freshly plastered or resurfaced gunite pools leach calcium hydroxide into the water while curing, causing sharp pH and alkalinity increases during startup and the first few weeks. Topping off heavy summer evaporation with alkaline tap water can also nudge pH upward over time. Liquid chlorine (sodium hypochlorite) raises pH when you add it, but most of that rise reverses as the chlorine is used up, so it is rarely the main cause of a steady climb.",
              "Distinguishing clue: A recently resurfaced pool or frequent summer water top-offs.",
            ],
          },
        ],
        images: [
          {
            src: "/guides/why-pool-ph-keeps-rising/causes-ph-rise.webp",
            alt: "Illustration showing four common drivers of rising pool pH: aeration and splashing, salt chlorinator, high total alkalinity, and fresh plaster or fill water",
            caption: "Illustration: Four common mechanisms that push residential swimming pool pH upward.",
            width: 1200,
            height: 675,
          },
        ],
      },
      {
        heading: "Why High pH Matters for Chlorine and Pool Surfaces",
        paragraphs: [
          [
            "The ",
            { label: "CDC recommends", href: "https://www.cdc.gov/healthy-swimming/about/home-pool-and-hot-tub-water-treatment-and-testing.html" },
            " keeping swimming pool pH between 7.0 and 7.8 (",
            { label: "Pentair's IntelliChlor manual", href: "https://www.pentair.com/content/dam/extranet/nam/pentair-pool/residential/sanitizers/intellichlor/intellichlor-installation-users-guide-ic15-ic20-ic40-ic60.pdf" },
            " lists a slightly narrower 7.2 to 7.8). When pH climbs above 8.0, free chlorine becomes noticeably less effective at killing germs and preventing algae—even when your test shows chlorine is present.",
          ],
          "High pH paired with elevated calcium hardness or Total Alkalinity also pushes water into a scale-forming state, leading to hazy water, chalky white crust along waterline tile, and calcium buildup inside gas heaters and salt cells. On the other hand, letting pH fall below 7.0 makes water corrosive to plaster and metal equipment and increases eye and skin irritation.",
        ],
        images: [
          {
            src: "/guides/why-pool-ph-keeps-rising/ph-scale.webp",
            alt: "Illustration of the swimming pool pH scale from 6.8 to 8.2 highlighting the 7.2 to 7.8 target range, corrosive low pH below 7.0, and high pH above 8.0",
            caption: "Illustration: Residential swimming pool pH target range and what happens when readings drift too low or too high.",
            width: 1200,
            height: 675,
          },
        ],
      },
      {
        heading: "What You Can Safely Check First",
        paragraphs: [
          "Before adding any acid or alkalinity product, gather clean test readings and review your equipment setup. Avoid guessing chemical doses, because exact amounts depend on your pool's true gallonage, current Total Alkalinity, and product concentration.",
        ],
        bullets: [
          "Test pH and Total Alkalinity together in bright natural daylight using an unexpired drop-based test kit (such as a Taylor kit) or fresh test strips. Note that very high chlorine levels (above 10 ppm) can distort phenol red pH indicators—follow your test kit's instructions for high-chlorine interference before acting on a reading.",
          "Check your water features and return jets: note whether a raised spa spillway, waterfall, or upward-angled return jet runs for most of the day.",
          [
            "Confirm your equipment manufacturer's chemical guidelines: for example, ",
            { label: "Pentair's IntelliChlor manual", href: "https://www.pentair.com/content/dam/extranet/nam/pentair-pool/residential/sanitizers/intellichlor/intellichlor-installation-users-guide-ic15-ic20-ic40-ic60.pdf" },
            " says never to use dry acid (sodium bisulfate) to adjust pH in arid areas with heavy evaporation and little fresh water added, because its by-products can build up and damage the salt cell.",
          ],
          "Always add acid to water, never water to acid. Adding water to acid can cause a violent reaction.",
          [
            "Follow the ",
            { label: "CDC's pool chemical safety steps", href: "https://www.cdc.gov/mmwr/volumes/68/wr/mm6819a2.htm" },
            " every time: never mix muriatic acid with chlorine or any other chemical (mixing can release toxic chlorine gas or trigger a violent reaction), read the product label completely, wear eye protection and chemical-resistant gloves, and store chemicals dry and out of reach of children.",
          ],
        ],
      },
      {
        heading: "Habits That Help Keep Pool pH More Stable",
        paragraphs: [
          "Once water chemistry is balanced, a few simple operational habits reduce how quickly pH drifts upward between checks:",
        ],
        bullets: [
          "Aim return eyeball jets slightly downward so water circulates thoroughly without breaking the surface unnecessarily.",
          "Schedule waterfalls, deck jets, and spa spillways to run for shorter daily windows rather than continuously when nobody is using the backyard.",
          "Keep a brief weekly log of pH, free chlorine, and Total Alkalinity—especially after heavy Houston rainstorms or busy pool weekends—so patterns stand out early.",
          [
            "Stay on top of circulation and filtration maintenance; restricted flow makes water balance harder to hold, as outlined in our ",
            { label: "DE vs. cartridge filter cleaning guide", href: "/guides/de-vs-cartridge-filter-cleaning-houston/" },
            ".",
          ],
        ],
      },
      {
        heading: "When to Call a Pool Technician",
        paragraphs: [
          "Consider having a pool professional evaluate your water if pH climbs back above 8.0 every few days despite dialing back aeration, if Total Alkalinity stays stubbornly out of range, if chalky calcium scale is appearing on tile or salt cell plates, if water stays hazy even with chlorine present, or simply if you prefer not to handle muriatic acid yourself.",
          [
            "A technician will test the complete water balance panel (pH, free chlorine, Total Alkalinity, calcium hardness, cyanuric acid, and salt level if applicable), check circulation and ",
            { label: "pool filter cleaning", href: "/services/filter-cleaning/" },
            " status, and inspect any salt cell or heater for scale. Sharing your last two or three test readings, sanitizer type, recent plaster work, and whether your pool is in ",
            { label: "Houston, TX", href: "/areas/houston-tx/" },
            " or ",
            { label: "Richmond, TX", href: "/areas/richmond-tx/" },
            " helps speed up the visit.",
          ],
          [
            "If your pool keeps having rising pH issues, M&T Pool Service can help identify the cause and keep your water balanced through our ",
            { label: "weekly pool maintenance", href: "/services/pool-maintenance/" },
            " routes. Call or text (321) 404-9902 to request a personalized quote.",
          ],
        ],
      },
    ],
    faqs: [
      {
        q: "Can high chlorine make my pH test look higher than it really is?",
        a: "Yes. Very high free chlorine levels (generally above 10 ppm) can interfere with standard phenol red pH indicator reagents, shifting the color toward purple and making pH appear higher than it actually is. Check your test kit's instructions—many Taylor kits address high-chlorine interference—or wait until chlorine returns to normal range before adjusting pH.",
      },
      {
        q: "Should I use dry acid (sodium bisulfate) to lower pH in a saltwater pool?",
        a: "Check your salt chlorine generator's owner's manual first. Pentair's IntelliChlor manual, for example, says never to use dry acid in arid areas with heavy evaporation and little fresh water added, because its by-products can build up and damage the salt cell. It lists muriatic acid as the product for lowering pH.",
      },
      {
        q: "Does heavy Houston rain raise or lower pool pH?",
        a: "Rainwater itself is mildly acidic, but heavy rainfall also aerates the water surface and washes organic debris and patio runoff into the pool, which can push pH either way depending on your starting alkalinity. Always test pH, Total Alkalinity, and chlorine after a storm before adding chemicals.",
      },
    ],
    sources: [
      { label: "CDC: Home pool water treatment and testing", href: "https://www.cdc.gov/healthy-swimming/about/home-pool-and-hot-tub-water-treatment-and-testing.html" },
      { label: "CDC: Pool chemical injuries and safety steps", href: "https://www.cdc.gov/mmwr/volumes/68/wr/mm6819a2.htm" },
      { label: "Pentair: IntelliChlor salt chlorine generator manual", href: "https://www.pentair.com/content/dam/extranet/nam/pentair-pool/residential/sanitizers/intellichlor/intellichlor-installation-users-guide-ic15-ic20-ic40-ic60.pdf" },
    ],
    relatedServiceSlug: "pool-maintenance",
  },
  ...WATER_QUESTIONS,
  ...EQUIPMENT_QUESTIONS,
  ...CARE_QUESTIONS,
  ...HOUSTON_QUESTIONS,
];

export const PUBLISHED_GUIDES: GuideItem[] = GUIDES.filter((g) => !g.draft);

export function getVisibleGuides(includeDrafts = import.meta.env.DEV): GuideItem[] {
  return includeDrafts ? GUIDES : PUBLISHED_GUIDES;
}
