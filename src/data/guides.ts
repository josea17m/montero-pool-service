export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface GuideItem {
  slug: string;
  href: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  readTime: string;
  publishedDate: string;
  updatedDate: string;
  heroImage: string;
  heroImageWidth: number;
  heroImageHeight: number;
  heroAlt: string;
  summary: string;
  sections: GuideSection[];
  faqs: Array<{ q: string; a: string }>;
  relatedServiceSlug: string;
}

export const GUIDES: GuideItem[] = [
  {
    slug: "houston-pool-freeze-protection",
    href: "/guides/houston-pool-freeze-protection/",
    title: "Houston Pool Freeze Protection Guide: How to Prevent Cracked Pipes & Pumps",
    metaTitle: "Houston Pool Freeze Protection Guide | M&T Pool Service",
    metaDescription:
      "Protect your Richmond, Katy, Sugar Land, or Houston pool from a Texas hard freeze. Step-by-step checklist for freeze guards, pumps, heaters, and power outages.",
    category: "Seasonal Care",
    readTime: "5 min read",
    publishedDate: "2026-12-26",
    updatedDate: "2026-12-26",
    heroImage: "/pool6.webp",
    heroImageWidth: 540,
    heroImageHeight: 960,
    heroAlt: "Residential pool equipment pad and water circulation protected for a Houston winter freeze",
    summary:
      "Every few winters, a hard Texas freeze catches Greater Houston homeowners off guard and cracks thousands of dollars in PVC manifolds, pump housings, and heater headers. Here is the exact checklist our technicians use across Richmond, Katy, Sugar Land, and Fulshear.",
    sections: [
      {
        heading: "Why Moving Water Protects Your Pool During a Texas Freeze",
        paragraphs: [
          "Unlike northern states, Houston-area pools are not winterized or drained for the season. Because the equipment pad sits above ground outdoors, stagnant water inside PVC pipes, filter tanks, pump volutes, and gas heater heat exchangers expands as it freezes — easily splitting PVC and cracking brass or cast-iron housings.",
          "Moving water freezes at a much lower temperature than standing water. Keeping your circulation pump running continuously whenever air temperatures drop to 35°F or below is your first and most reliable line of defense.",
        ],
      },
      {
        heading: "48-Hour Pre-Freeze Checklist for Houston Homeowners",
        paragraphs: [
          "Do not wait until midnight when temperatures hit 28°F to check your equipment pad. Complete these steps at least 24 to 48 hours before freezing weather arrives in Fort Bend County or West Houston:",
        ],
        bullets: [
          "Test your automatic freeze-protection sensor (Pentair, Hayward, or Jandy) — confirm the pump automatically switches on below 35–38°F and cycles between pool, spa, and water features.",
          "Top off the pool water level to the middle of the skimmer tile so pumps never suck air and lose prime overnight.",
          "Clean skimmer and pump baskets and verify filter pressure is normal so water flows strongly through every line.",
          "Remove automatic pool cleaners (Polaris, robotic cleaners) if temperatures will stay below freezing for 12+ hours, or verify the booster line circulates during freeze mode.",
          "Do NOT wrap a running pump motor tightly in plastic or wet blankets — motors need airflow to avoid overheating, and wet fabric freezes solid.",
        ],
      },
      {
        heading: "What to Do Immediately If Power Goes Out Below Freezing",
        paragraphs: [
          "If a winter storm knocks out electricity in Richmond, Katy, Sugar Land, or Fulshear while temperatures are below 32°F, water stops moving and can freeze inside above-ground pipes in as little as 2 to 4 hours. Acting quickly saves your equipment:",
        ],
        bullets: [
          "Switch off all pool breakers at the main subpanel so pumps do not restart dry when power returns.",
          "Open the air relief valve on top of your filter tank and remove the bottom drain plug on the filter.",
          "Remove the drain plugs (usually two small threaded plugs) on every pump housing — main circulation pump, booster pump, and water-feature pump.",
          "Remove the drain plug on your pool heater header and salt cell unions if accessible.",
          "Keep all removed plugs together inside your pump strainer basket so you can find them immediately after the thaw.",
        ],
      },
      {
        heading: "Post-Freeze Inspection: Catching Hairline Leaks Early",
        paragraphs: [
          "Once temperatures rise solidly above 40°F, reinstall every drain plug, prime the pump basket with a bucket of water, turn breakers back on, and watch the equipment pad closely for 10 minutes. Look for spraying water at union nuts, weeping heater headers, air bubbles in the pump lid, or rapid pool water level drop over the next 24 hours.",
          "If you spot a cracked PVC manifold, leaking shaft seal, or heater error code after a Houston freeze, shut the pump off and text a quick photo of your equipment pad to (321) 404-9902 for fast local repair.",
        ],
      },
    ],
    faqs: [
      {
        q: "Should I turn my pool heater on during a Houston freeze?",
        a: "No — heating a 15,000+ gallon pool in freezing air wastes huge amounts of gas and is unnecessary. Simply keeping water circulating through the heater bypass/header is enough unless you are actively preventing freeze damage during extreme sub-20°F winds.",
      },
      {
        q: "What temperature should my pool freeze guard be set to in Texas?",
        a: "We recommend setting automatic freeze protection to 36°F–38°F so circulation starts before exposed equipment pad pipes reach freezing.",
      },
      {
        q: "Do you repair freeze-cracked pool pipes and pumps in Richmond, Katy, and Sugar Land?",
        a: "Yes. M&T Pool Service repairs freeze-damaged PVC plumbing, pump housings, valves, filters, and heaters across Fort Bend County and West Houston.",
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
    category: "Pool Restoration",
    readTime: "5 min read",
    publishedDate: "2026-12-26",
    updatedDate: "2026-12-26",
    heroImage: "/pool-restore.webp",
    heroImageWidth: 960,
    heroImageHeight: 960,
    heroAlt: "Before and after green-to-clean pool recovery in Richmond and Houston, TX",
    summary:
      "After a Gulf Coast thunderstorm, hurricane, or summer pump failure, a crystal-blue Houston pool can turn dark emerald green in under 72 hours. Here is why it happens, how chemical green-to-clean works, and when draining is actually safe in Texas.",
    sections: [
      {
        heading: "Why Heavy Houston Rain Turns Pools Green So Fast",
        paragraphs: [
          "Rainwater itself does not contain algae, but heavy downpours in Richmond, Katy, Sugar Land, and West Houston wash massive loads of oak leaves, lawn fertilizer (phosphates), pollen, and soil straight off patios and roofs into your pool while diluting your sanitizer and cyanuric acid (stabilizer).",
          "Combine zero free chlorine with 90°F+ Texas water temperatures and direct sunlight, and microscopic algae blooms double every few hours — turning water hazy teal on day one and opaque swamp-green by day three.",
        ],
      },
      {
        heading: "Chemical Green-to-Clean vs. Drain & Acid Wash",
        paragraphs: [
          "Many homeowners assume a dark green pool automatically has to be drained. In Greater Houston, draining an inground gunite/plaster pool carries real hydrostatic pressure risk when the local water table is high after heavy storms — an empty shell can literally float or crack.",
          "Whenever the plaster is structurally sound and leaves can be scooped out, a structured chemical green-to-clean recovery is safer and faster:",
        ],
        bullets: [
          "Step 1 — Heavy Debris Removal: Scoop all leaves and organic sludge off the floor first; chlorine gets wasted fighting leaves instead of algae.",
          "Step 2 — pH Adjustment & Hyper-Chlorination: Lower pH to ~7.2 so chlorine works at peak effectiveness, then dose targeted liquid shock based on stabilizer (CYA) level.",
          "Step 3 — Continuous Filtration & Brushing: Run the pump 24/7 and brush walls, steps, and benches aggressively to break open algae biofilms.",
          "Step 4 — Deep Filter Cleanings: As dead algae turns the water cloudy grey-blue, your DE or cartridge filter loads up rapidly and must be cleaned so circulation stays strong.",
          "Step 5 — Vacuum to Waste & Final Rebalancing: Vacuum settled dead algae and fine-tune chlorine, pH, alkalinity, stabilizer, and calcium.",
        ],
      },
      {
        heading: "When an Acid Wash IS the Right Call",
        paragraphs: [
          "If a pool has sat neglected for many months with thick black algae roots, dark copper/iron mineral stains, or heavy calcium scale etched into the plaster, chemical shocking alone will clear the water but leave discolored walls behind. Once ground moisture settles, a controlled drain and acid wash strips off the top microscopic stained layer and restores bright plaster.",
        ],
      },
      {
        heading: "How Long Does Recovery Take?",
        paragraphs: [
          "Most light-to-moderate green pools clear within 3 to 5 days; heavy swamp-green pools with thick floor debris typically take 5 to 7 days with multiple visits and filter cleanings. Want a fast quote? Text or WhatsApp a photo of your pool to (321) 404-9902 and we will tell you upfront whether chemical recovery or an acid wash makes more sense.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I swim right after shocking a green pool?",
        a: "No. Wait until the water is completely clear (you can clearly see the main drain at the deep end) and free chlorine drops back into the safe 1–4 ppm range with balanced pH.",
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
    relatedServiceSlug: "pool-restore",
  },
  {
    slug: "pool-service-cost-richmond-katy-tx",
    href: "/guides/pool-service-cost-richmond-katy-tx/",
    title: "How Much Does Weekly Pool Service Cost in Richmond, Katy & Sugar Land, TX?",
    metaTitle: "Pool Service Cost in Richmond, Katy & Sugar Land, TX | M&T Pool Service",
    metaDescription:
      "Transparent breakdown of weekly pool cleaning, filter cleaning, and equipment repair costs in Richmond, Katy, Sugar Land, Fulshear, and West Houston, TX.",
    category: "Pricing & Planning",
    readTime: "4 min read",
    publishedDate: "2026-12-26",
    updatedDate: "2026-12-26",
    heroImage: "/pool.webp",
    heroImageWidth: 540,
    heroImageHeight: 960,
    heroAlt: "Sparkling backyard swimming pool in Richmond and Katy, TX with weekly service",
    summary:
      "Homeowners in Aliana, Cinco Ranch, Pecan Grove, Riverstone, and Cross Creek Ranch often get wildly different quotes for weekly pool maintenance. Here is what drives real pricing in Greater Houston — and what should always be included.",
    sections: [
      {
        heading: "Typical Pool Service Price Ranges in Greater Houston & Fort Bend",
        paragraphs: [
          "Across Richmond, Katy, Sugar Land, Fulshear, and West Houston, professional full-service weekly residential pool maintenance with M&T Pool Service starts at $190 per month (typically ranging from $190 to $265 per month depending on pool size, tree coverage, and chemical demand, with no annual lock-in contracts and a weekly digital report with photos after every visit).",
          "One-time services such as deep DE or cartridge filter cleanings generally range from $125 to $185 per cleaning (recommended every 3 to 6 months), while green-to-clean recoveries and equipment repairs are quoted upfront after inspecting your pool or equipment pad.",
        ],
      },
      {
        heading: "5 Factors That Affect Your Monthly Pool Service Rate",
        paragraphs: [
          "Two pools on the same street can have different monthly quotes for completely legitimate reasons:",
        ],
        bullets: [
          "Pool Size & Gallonage: A 10,000-gallon cocktail pool uses far less chlorine, acid, and brushing time than a 28,000-gallon lagoon pool with a raised spa and waterfall.",
          "Tree Cover & Landscaping: Mature live oaks and crepe myrtles (common in Pecan Grove, First Colony, and Sugar Creek) drop heavy leaves and pollen that require extra netting and vacuuming.",
          "Chlorine vs. Saltwater Systems: Saltwater pools produce their own chlorine via a salt cell, though they still require regular pH/acid control, stabilizer, salt checks, and periodic cell inspection.",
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
    category: "Filter & Equipment",
    readTime: "4 min read",
    publishedDate: "2026-12-26",
    updatedDate: "2026-12-26",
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
          "Cartridge filters trap debris down to ~10–15 microns across four pleated polyester cartridges and require zero backwashing, making them popular in newer master-planned communities like Cross Creek Ranch, Aliana, and Harvest Green. DE filters coat internal fabric grids with diatomaceous earth powder to filter down to ~2–5 microns — ultra-fine clarity, with periodic backwashing plus full tear-down cleanings.",
        ],
      },
      {
        heading: "Recommended Cleaning Schedule in Greater Houston",
        paragraphs: [
          "Because Houston pools run 12 months a year under heavy pollen, dust, and long swim seasons, we recommend a full professional tear-down cleaning every 3 to 6 months:",
        ],
        bullets: [
          "Spring Cleaning (April–May): Right after Texas live-oak pollen and spring storms coat pleats and DE grids.",
          "Fall Cleaning (September–October): After peak summer swim load, sunscreen oils, and algae spores accumulate.",
          "Extra Cleanings Needed: Immediately after any green-to-clean algae recovery, backyard construction/landscaping dust, or heavy storm flooding.",
        ],
      },
      {
        heading: "5 Warning Signs Your Pool Filter Is Overdue",
        paragraphs: [
          "Do not wait for your calendar if you notice any of these symptoms at your pool or equipment pad:",
        ],
        bullets: [
          "Filter pressure gauge reads 8–10 PSI higher than its clean starting baseline.",
          "Water stays dull or slightly cloudy even when chlorine and pH test in range.",
          "Weak water flow coming out of return jets or sluggish spillway waterfall.",
          "Automatic pressure-side or suction-side pool cleaner barely moves across the floor.",
          "White DE powder blowing back into the pool through return jets (usually a torn DE grid or cracked manifold that needs immediate inspection).",
        ],
      },
      {
        heading: "What a Proper Professional Filter Cleaning Includes",
        paragraphs: [
          "Simply hosing off the outside of a cartridge or backwashing a DE tank leaves oils, sunscreen, and compacted debris trapped deep inside. Our 5-step process includes safe depressurization, full manifold/cartridge removal, inspection for torn pleats or cracked grids, deep pressure washing and degreasing, belly-band O-ring cleaning and lubrication, fresh DE recharge (for DE systems), and clean PSI verification.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long do pool filter cartridges and DE grids last?",
        a: "With regular 3–6 month cleanings and balanced water chemistry, quality filter cartridges typically last 3 to 5 years, and DE grids typically last 5 to 7 years before bands break or fabric tears.",
      },
      {
        q: "Does backwashing a DE filter replace a full filter cleaning?",
        a: "No. Backwashing only flushes loose debris and leaves compacted DE cake and body oils stuck between the grids. A full disassembly and wash is still needed twice a year.",
      },
      {
        q: "Do you clean Pentair, Hayward, and Jandy filters?",
        a: "Yes — we service all major cartridge and DE pool filters across Richmond, Katy, Sugar Land, Fulshear, Missouri City, Rosenberg, Stafford, and West Houston.",
      },
    ],
    relatedServiceSlug: "filter-cleaning",
  },
];
