export const SITE = {
  name: "M&T Pool Service",
  alternateNames: ["MNT Pool Service", "M and T Pool Service"],
  url: "https://mntpoolservice.com",
  phoneDisplay: "(321) 404-9902",
  phoneInternational: "+1 (321) 404-9902",
  phoneHref: "tel:+13214049902",
  smsHref: "sms:+13214049902",
  whatsappHref: "https://wa.me/13214049902",
  email: "info@mntpoolservice.com",
  instagramUrl: "https://www.instagram.com/mntpoolservice",
  facebookUrl: "https://www.facebook.com/mntpoolservice/",
  nextdoorUrl: "https://nextdoor.com/page/montero-pool-service-richmond-tx",
  yelpUrl: "https://www.yelp.com/biz/m-and-t-pool-service-richmond",
  thumbtackUrl:
    "https://www.thumbtack.com/tx/richmond/swimming-pool-maintenance/mt-pool-service/service/599264128850993160",
  googleMapsUrl:
    "https://www.google.com/maps/place/M%26T+Pool+Service/@29.6894061,-96.0006377,10z/data=!3m1!4b1!4m6!3m5!1s0x42fd819ac96844bb:0xc2a933d6b3629039!8m2!3d29.6892176!4d-95.6709922!16s%2Fg%2F11xff3c1rm",
  geo: {
    latitude: 29.6892176,
    longitude: -95.6709922,
  },
  hours: [
    { days: "Mon – Fri", time: "7:00 AM – 6:00 PM" },
    { days: "Saturday", time: "9:00 AM – 5:00 PM" },
    { days: "Sunday", time: "Closed" },
  ],
} as const;

export interface ReviewItem {
  author: string;
  date: string;
  source: "Google";
  rating: 5;
  text: string;
  lang?: "en" | "es";
}

export const REAL_REVIEWS: ReviewItem[] = [
  {
    author: "Amber Davies Gloyd",
    date: "Oct 2026",
    source: "Google",
    rating: 5,
    text: "M&T Pool Services has been wonderful to work with! Their communication is excellent every week. After each weekly service, I receive a detailed report explaining what was done, along with photos of my pool. I appreciate knowing exactly how our pool is being cared for. We highly recommend M&T Pool Services!",
  },
  {
    author: "FirstTexan",
    date: "Apr 2026",
    source: "Google",
    rating: 5,
    text: "When I first moved in these folks came by and offered their service. I went with them and I'm glad I did. Hector does an outstanding job. My son-in-law is a former competitive swimmer and said it's the best balanced pool he's ever swam in. They're also very consistent with their scheduling — always here when I expect them. Definitely worth using.",
  },
  {
    author: "Daniel van der Velde",
    date: "2026",
    source: "Google",
    rating: 5,
    text: "Highly recommended! Excellent service! They are very professional, do an outstanding job, have great communication and their attention to details and what is important to you is always their priority! They really work with you to make sure you are satisfied.",
  },
  {
    author: "Joseph Perez",
    date: "Sep 2025",
    source: "Google",
    rating: 5,
    text: "I love the way this company is dedicated to their craft and spends time addressing concerns.",
  },
  {
    author: "Robmary Arrieta",
    date: "2025",
    source: "Google",
    rating: 5,
    text: "Excellent service, professional, attentive staff. For that and more, I recommend them. If you want a beautiful pool, you know who to call.",
  },
  {
    author: "Enmanuel Suarez",
    date: "2025",
    source: "Google",
    rating: 5,
    lang: "es",
    text: "Excelente muy responsable y buen servicio",
  },
];

export interface ServiceItem {
  slug: string;
  href: string;
  name: string;
  shortName: string;
  description: string;
  image: string;
  updatedDate: string;
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "pool-maintenance",
    href: "/services/pool-maintenance/",
    name: "Weekly Pool Maintenance",
    shortName: "Pool Maintenance",
    description:
      "Weekly water chemistry testing, skimming, brushing, vacuuming, and equipment checks to keep your pool swim-ready year-round.",
    image: "/pool.webp",
    updatedDate: "2026-12-28",
  },
  {
    slug: "filter-cleaning",
    href: "/services/filter-cleaning/",
    name: "Pool Filter Cleaning",
    shortName: "Filter Cleaning",
    description:
      "Deep cartridge and DE filter disassembly, hose washing, degreasing, O-ring lubrication, and flow verification.",
    image: "/filter-beforeafter.webp",
    updatedDate: "2026-12-28",
  },
  {
    slug: "pool-restore",
    href: "/services/pool-restore/",
    name: "Pool Restoration & Green-to-Clean",
    shortName: "Pool Restoration",
    description:
      "Green-to-clean algae recovery, acid washing, tile cleaning, plaster repair, and full water rebalancing.",
    image: "/pool-restore.webp",
    updatedDate: "2026-12-28",
  },
  {
    slug: "pool-repair",
    href: "/services/pool-repair/",
    name: "Pool System Checks & Leak Repair",
    shortName: "System Checks",
    description:
      "We check your pump, filter, heater, salt system, and valves to find what is wrong, and repair PVC plumbing leaks.",
    image: "/pool6.webp",
    updatedDate: "2026-12-30",
  },
];

export interface AreaItem {
  slug: string;
  href: string;
  city: string;
  /** Set when the area is a neighborhood of a larger city */
  within?: string;
  state: string;
  county: string;
  updatedDate: string;
  zips: string[];
  neighborhoods: string[];
  title: string;
  metaDescription: string;
  heroSubtitle: string;
  localIntro: string;
  climateNote: string;
  faqs: Array<{ q: string; a: string }>;
}

/** "Katy, TX", or "Memorial, Houston, TX" for a neighborhood */
export function areaPlace({ city, within, state }: AreaItem): string {
  return [city, within, state].filter(Boolean).join(", ");
}

export const AREAS: AreaItem[] = [
  {
    slug: "richmond-tx",
    href: "/areas/richmond-tx/",
    city: "Richmond",
    state: "TX",
    county: "Fort Bend County",
    updatedDate: "2026-12-27",
    zips: ["77406", "77407", "77469"],
    neighborhoods: [
      "Pecan Grove",
      "Aliana",
      "Harvest Green",
      "Long Meadow Farms",
      "Veranda",
      "Waterside Estates",
      "Lakes of Bella Terra",
    ],
    title: "Pool Service & Cleaning in Richmond, TX | M&T Pool Service",
    metaDescription:
      "Weekly pool cleaning, filter cleaning, green-to-clean recovery & system checks in Richmond, TX (Aliana, Pecan Grove, Harvest Green, 77406). (321) 404-9902.",
    heroSubtitle:
      "Dependable weekly pool maintenance, filter cleaning, and system checks for Richmond and Fort Bend County homeowners.",
    localIntro:
      "M&T Pool Service runs weekly residential routes across Richmond, TX — from established oak-lined yards in Pecan Grove to modern backyard pools in Aliana, Harvest Green, Long Meadow Farms, Veranda, and Lakes of Bella Terra. We keep your water crystal clear, balanced, and safe every week without long-term contracts.",
    climateNote:
      "Between intense Fort Bend summer heat, Gulf Coast downpours, live oak pollen, and sudden Texas winter freezes, Richmond pools need consistent water chemistry and proactive equipment checks to avoid green algae blooms and cracked pipes.",
    faqs: [
      {
        q: "Which Richmond, TX neighborhoods do you service?",
        a: "We service residential pools throughout Richmond including Pecan Grove, Aliana, Harvest Green, Long Meadow Farms, Veranda, Waterside Estates, and Lakes of Bella Terra across ZIP codes 77406, 77407, and 77469.",
      },
      {
        q: "Can you turn my green pool clear in Richmond?",
        a: "Yes. Our green-to-clean pool recovery includes heavy algae shock treatment, brushing, filter cleanings, and follow-up balancing to bring swampy pools back to clear, swim-ready water.",
      },
      {
        q: "Do you offer bilingual pool service in Richmond, TX?",
        a: "Yes — we serve homeowners in both English and Spanish (Hablamos Español) with fast communication by phone, text, or WhatsApp.",
      },
    ],
  },
  {
    slug: "katy-tx",
    href: "/areas/katy-tx/",
    city: "Katy",
    state: "TX",
    county: "Harris, Fort Bend & Waller Counties",
    updatedDate: "2026-12-27",
    zips: ["77494", "77450", "77493", "77449"],
    neighborhoods: [
      "Cinco Ranch",
      "Firethorne",
      "Grand Lakes",
      "Seven Meadows",
      "Cane Island",
      "Elyson",
      "Nottingham Country",
    ],
    title: "Pool Service & Cleaning in Katy, TX | M&T Pool Service",
    metaDescription:
      "Weekly pool service, DE & cartridge filter cleaning & system checks in Katy, TX (Cinco Ranch, Firethorne, Grand Lakes, 77494 & 77450). Call (321) 404-9902.",
    heroSubtitle:
      "Weekly pool maintenance, deep filter cleanings, and full system checks across Katy and Cinco Ranch.",
    localIntro:
      "Homeowners across Katy, TX rely on M&T Pool Service for punctual weekly maintenance and honest equipment diagnostics. Whether your pool is in Cinco Ranch, Firethorne, Grand Lakes, Seven Meadows, or Nottingham Country, our technicians handle water balancing, skimming, brushing, vacuuming, and filter care every visit.",
    climateNote:
      "Katy's high UV exposure and windblown dust deplete chlorine fast and clog cartridge and DE filters faster than expected. Our weekly balancing and twice-yearly deep filter cleanings keep circulation strong and extend pump life.",
    faqs: [
      {
        q: "Do you service Cinco Ranch and Firethorne in Katy, TX?",
        a: "Yes, we run regular weekly maintenance routes in Cinco Ranch, Firethorne, Grand Lakes, Seven Meadows, Cane Island, Nottingham Country, and surrounding Katy ZIP codes (77494, 77450, 77493).",
      },
      {
        q: "What pool equipment brands do you check in Katy?",
        a: "We check pumps, filters, heaters, salt systems, valves, and automation controls from major brands including Pentair, Hayward, and Jandy, and tell you what is wrong.",
      },
      {
        q: "How often should I get my pool filter cleaned in Katy?",
        a: "For most Katy residential pools, we recommend a thorough cartridge or DE filter deep cleaning every 3 to 6 months, especially after spring pollen season and heavy summer swim traffic.",
      },
    ],
  },
  {
    slug: "sugar-land-tx",
    href: "/areas/sugar-land-tx/",
    city: "Sugar Land",
    state: "TX",
    county: "Fort Bend County",
    updatedDate: "2026-12-27",
    zips: ["77478", "77479", "77498"],
    neighborhoods: [
      "First Colony",
      "New Territory",
      "Greatwood",
      "Riverstone",
      "Telfair",
      "Sweetwater",
      "Sugar Creek",
    ],
    title: "Pool Service & Maintenance in Sugar Land, TX | M&T Pool Service",
    metaDescription:
      "Weekly pool maintenance, filter cleaning, acid wash & system checks in Sugar Land, TX (First Colony, Riverstone, New Territory, Greatwood). (321) 404-9902.",
    heroSubtitle:
      "Consistent weekly care, crystal-clear water chemistry, and careful system checks for Sugar Land homeowners.",
    localIntro:
      "M&T Pool Service provides full-service weekly pool cleaning, filter maintenance, and system checks throughout Sugar Land, TX — including First Colony, Riverstone, New Territory, Greatwood, Telfair, Sweetwater, and Sugar Creek. We protect your plaster, tile, and equipment so your backyard stays guest-ready.",
    climateNote:
      "Mature trees in neighborhoods like First Colony, Sugar Creek, and Greatwood drop heavy leaves and organic debris into skimmers year-round. Weekly skimming, brushing, basket clearing, and proper stabilizer levels prevent staining and algae.",
    faqs: [
      {
        q: "What is included in weekly pool service in Sugar Land, TX?",
        a: "Every weekly visit includes full water chemistry testing and balancing, surface skimming, emptying skimmer and pump baskets, brushing walls and steps, vacuuming as needed, and a complete visual equipment inspection.",
      },
      {
        q: "Do you handle acid washing and tile cleaning in Sugar Land?",
        a: "Yes. If your pool has calcium scale, stubborn mineral stains, or severe algae buildup, our restoration team offers draining, acid washing, tile cleaning, and fresh water rebalancing.",
      },
      {
        q: "How quickly can you come out if my pump or heater stops working?",
        a: "We offer same-week diagnostics across Sugar Land (77478, 77479, 77498), so you know what is wrong before algae has time to form.",
      },
    ],
  },
  {
    slug: "fulshear-tx",
    href: "/areas/fulshear-tx/",
    city: "Fulshear",
    state: "TX",
    county: "Fort Bend County",
    updatedDate: "2026-12-27",
    zips: ["77441"],
    neighborhoods: [
      "Cross Creek Ranch",
      "Jordan Ranch",
      "Tamarron",
      "Fulbrook",
      "Fulbrook on Fulshear Creek",
      "Polo Ranch",
    ],
    title: "Pool Service & Cleaning in Fulshear, TX | M&T Pool Service",
    metaDescription:
      "Weekly pool maintenance, filter cleaning & system checks in Fulshear, TX (Cross Creek Ranch, Jordan Ranch, Tamarron, Fulbrook, 77441). Call (321) 404-9902.",
    heroSubtitle:
      "Dedicated weekly pool cleaning, water chemistry care, and system checks for Fulshear communities.",
    localIntro:
      "As Fulshear continues to grow, M&T Pool Service keeps backyard pools spotless across Cross Creek Ranch, Jordan Ranch, Tamarron, Fulbrook, and Polo Ranch. From newly built pools needing careful startup chemistry to established pools where the pump, heater, or automation is acting up, we deliver dependable local care.",
    climateNote:
      "Open-sky exposure and nearby construction dust in Fulshear can quickly raise pH, cloud water, and load up cartridge filters. Consistent weekly chemical balancing and timely filter cleanings protect your plaster and smart pool equipment.",
    faqs: [
      {
        q: "Do you service Cross Creek Ranch and Tamarron in Fulshear?",
        a: "Yes! We actively service pools across Fulshear (77441), including Cross Creek Ranch, Jordan Ranch, Tamarron, Fulbrook, and Fulbrook on Fulshear Creek.",
      },
      {
        q: "Do you service saltwater pools and smart automation systems?",
        a: "Yes. We maintain chlorine and saltwater pools and check Pentair, Hayward, and Jandy automation, valves, heaters, and variable-speed pumps to find what is wrong.",
      },
      {
        q: "How do I get a free pool service quote in Fulshear, TX?",
        a: "Call or text (321) 404-9902, message us on WhatsApp, or fill out our quote form online. We respond the same day.",
      },
    ],
  },
  {
    slug: "houston-tx",
    href: "/areas/houston-tx/",
    city: "Houston",
    state: "TX",
    county: "Harris & Fort Bend Counties",
    updatedDate: "2026-12-28",
    zips: ["77025", "77096", "77083", "77082", "77077", "77072", "77099", "77042", "77024"],
    neighborhoods: [
      "Braeswood Place",
      "Willow Meadows",
      "Meyerland",
      "Mission Bend",
      "Alief",
      "Westchase",
      "Energy Corridor",
      "Briar Forest",
      "Memorial",
      "Southwest Houston",
    ],
    title: "Pool Service & Cleaning in Houston, TX 77025 | M&T Pool Service",
    metaDescription:
      "Weekly pool care, filter cleaning & system checks in Houston 77025 (Braeswood Place, Willow Meadows), Meyerland, Bellaire & Mission Bend. (321) 404-9902.",
    heroSubtitle:
      "Weekly pool maintenance, filter cleaning, green-to-clean recovery, and system checks in Houston 77025 (Braeswood Place, Willow Meadows), nearby Meyerland and Bellaire, Mission Bend, and West Houston.",
    localIntro:
      "M&T Pool Service runs weekly residential routes across Southwest and West Houston — including Braeswood Place and Willow Meadows in 77025, nearby Meyerland and Bellaire, as well as Mission Bend, Alief, Westchase, Energy Corridor, Briar Forest, and Memorial. We provide weekly maintenance, deep filter cleaning, green pool recoveries, and system checks without long-term contracts.",
    climateNote:
      "Houston's long, humid swim season and heavy Gulf storms create ideal conditions for rapid algae growth and chemical swings. Our weekly visits keep sanitizer levels locked in and catch pump, seal, or valve leaks early.",
    faqs: [
      {
        q: "Which parts of Houston do you cover?",
        a: "We serve Southwest and West Houston — including Braeswood Place and Willow Meadows in 77025, nearby Meyerland and Bellaire, and Mission Bend, Alief, Westchase, Energy Corridor, Briar Forest, and Memorial — along with neighboring Fort Bend cities like Richmond, Sugar Land, Katy, Fulshear, Missouri City, Stafford, and Rosenberg.",
      },
      {
        q: "My pool pump is leaking or my heater stopped working. Can you check it in Houston?",
        a: "Yes. We check noisy or leaking pumps, heaters, stuck valves, and automation controllers, and find what is wrong. We also repair plumbing leaks.",
      },
      {
        q: "Do you require a yearly contract for weekly pool cleaning?",
        a: "No long-term lock-in contracts. We earn your business every week with reliable service and clear communication.",
      },
    ],
  },
  {
    slug: "missouri-city-tx",
    href: "/areas/missouri-city-tx/",
    city: "Missouri City",
    state: "TX",
    county: "Fort Bend & Harris Counties",
    updatedDate: "2026-12-27",
    zips: ["77459", "77489"],
    neighborhoods: [
      "Sienna",
      "Quail Valley",
      "Lake Olympia",
      "Riverstone",
      "Brightwater",
      "Meadowcreek",
    ],
    title: "Pool Service & Cleaning in Missouri City, TX | M&T Pool Service",
    metaDescription:
      "Weekly pool cleaning, filter cleaning, green-to-clean recovery & system checks in Missouri City, TX (Sienna, Quail Valley, Lake Olympia, 77459). (321) 404-9902.",
    heroSubtitle:
      "Reliable weekly pool maintenance, filter cleanings, and system checks for Sienna, Quail Valley, and Missouri City homeowners.",
    localIntro:
      "M&T Pool Service keeps backyard pools spotless across Missouri City, TX — including Sienna, Quail Valley, Lake Olympia, Brightwater, and Missouri City sections of Riverstone. Whether you need dependable weekly chemistry balancing or someone to check a pump or heater that is acting up, we show up on schedule with no annual contracts.",
    climateNote:
      "Missouri City's combination of high humidity, summer Gulf storms, and mature neighborhood oaks can cloud water and overload filter cartridges fast. Weekly skimming, brushing, and proactive water balancing keep algae away year-round.",
    faqs: [
      {
        q: "Do you provide weekly pool service in Sienna and Quail Valley?",
        a: "Yes! We service residential pools across Sienna, Quail Valley, Lake Olympia, Brightwater, and surrounding Missouri City ZIP codes (77459 and 77489).",
      },
      {
        q: "Can you check a pool pump or heater that stopped working in Missouri City, TX?",
        a: "Yes. We check Pentair, Hayward, and Jandy pumps, heaters, salt systems, and automation controls to find what is wrong, and we repair leaking PVC plumbing.",
      },
      {
        q: "How do I get a free quote for pool cleaning in Missouri City?",
        a: "Call or text (321) 404-9902, message us on WhatsApp, or submit our online quote form for a fast same-day response in English or Spanish.",
      },
    ],
  },
  {
    slug: "rosenberg-tx",
    href: "/areas/rosenberg-tx/",
    city: "Rosenberg",
    state: "TX",
    county: "Fort Bend County",
    updatedDate: "2026-12-27",
    zips: ["77471", "77469"],
    neighborhoods: [
      "Brazos Town Center",
      "Kingdom Heights",
      "Summer Lakes",
      "Bryan Crossing",
      "Walnut Creek",
      "Rose-Rich",
    ],
    title: "Pool Service & Cleaning in Rosenberg, TX | M&T Pool Service",
    metaDescription:
      "Weekly pool maintenance, DE & cartridge filter cleaning, green-to-clean recovery & system checks in Rosenberg, TX (Summer Lakes, Kingdom Heights, 77471). (321) 404-9902.",
    heroSubtitle:
      "Punctual weekly pool cleaning, algae recovery, and honest system checks across Rosenberg and Fort Bend County.",
    localIntro:
      "Just minutes from Richmond, M&T Pool Service runs weekly residential pool routes throughout Rosenberg, TX — serving Summer Lakes, Kingdom Heights, Bryan Crossing, Walnut Creek, and neighborhoods near Brazos Town Center. We handle every detail from chemical balancing to filter tear-downs and system checks.",
    climateNote:
      "Open-prairie winds and heavy Fort Bend summer heat push dust, pollen, and high UV onto Rosenberg pools, burning through chlorine quickly. Consistent weekly balancing and twice-yearly filter cleanings protect your plaster and keep your water inviting.",
    faqs: [
      {
        q: "Which Rosenberg, TX neighborhoods do you cover?",
        a: "We serve homeowners throughout Rosenberg (77471 and 77469), including Summer Lakes, Kingdom Heights, Bryan Crossing, Walnut Creek, and surrounding Fort Bend communities.",
      },
      {
        q: "Do you offer green-to-clean pool recovery in Rosenberg?",
        a: "Yes. We recover green or storm-neglected pools with heavy algae shock treatments, brushing, filter flushes, and acid washing when required.",
      },
      {
        q: "Are your pool technicians bilingual (English & Spanish)?",
        a: "Yes! We offer full bilingual service and communication in English and Spanish (Hablamos Español) by phone, text, or WhatsApp.",
      },
    ],
  },
  {
    slug: "stafford-tx",
    href: "/areas/stafford-tx/",
    city: "Stafford",
    state: "TX",
    county: "Fort Bend & Harris Counties",
    updatedDate: "2026-12-27",
    zips: ["77477", "77497"],
    neighborhoods: [
      "Stafford Run",
      "Vaccaro Manor",
      "Meadows Place",
      "Dulles Corridor",
      "Dove Country",
    ],
    title: "Pool Service & Cleaning in Stafford, TX | M&T Pool Service",
    metaDescription:
      "Weekly pool maintenance, filter cleaning, green-to-clean recovery & pool system checks in Stafford & Meadows Place, TX (77477). Call (321) 404-9902.",
    heroSubtitle:
      "Consistent weekly pool care, deep filter cleanings, and fast equipment diagnostics in Stafford and Meadows Place.",
    localIntro:
      "Positioned right between Mission Bend, Sugar Land, and Southwest Houston, Stafford homeowners count on M&T Pool Service for responsive weekly maintenance and reliable system checks. We serve Stafford Run, Meadows Place, Dove Country, and surrounding 77477 residential pools with zero lock-in contracts.",
    climateNote:
      "Established yards in Stafford and Meadows Place often combine mature shade trees with older pumps or heaters that need careful monitoring. Our weekly visual pad checks catch minor seal leaks and clogged filters before they become costly breakdowns.",
    faqs: [
      {
        q: "Do you service pools in Stafford and Meadows Place, TX?",
        a: "Yes. We run regular weekly maintenance, filter cleaning, and system check routes across Stafford (77477) and neighboring Meadows Place, Sugar Land, and Mission Bend.",
      },
      {
        q: "How often should I schedule a DE or cartridge filter cleaning?",
        a: "Every 3 to 6 months in the Greater Houston climate — typically once after spring pollen drops and once after peak summer swim season.",
      },
      {
        q: "Do you service both chlorine and saltwater pools in Stafford?",
        a: "Yes. We maintain traditional chlorine and saltwater pools, inspecting salt cells, stabilizer levels, pH, alkalinity, and equipment health every week.",
      },
    ],
  },
  {
    slug: "memorial-houston-tx",
    href: "/areas/memorial-houston-tx/",
    city: "Memorial",
    within: "Houston",
    state: "TX",
    county: "Harris County",
    updatedDate: "2026-12-30",
    zips: ["77024", "77079"],
    neighborhoods: [
      "Memorial Bend",
      "Frostwood",
      "Fonn Villas",
      "Nottingham Forest",
      "Wilchester",
      "Gaywood",
      "Rustling Pines",
    ],
    title: "Pool Service & Cleaning in Memorial, Houston, TX | M&T Pool Service",
    metaDescription:
      "Weekly pool cleaning, filter cleaning, green-to-clean recovery & system checks in Memorial, Houston, TX (77024, 77079). Call or text (321) 404-9902.",
    heroSubtitle:
      "Weekly pool maintenance, filter cleaning, and system checks for Memorial homes, from Memorial Bend to Nottingham Forest.",
    localIntro:
      "M&T Pool Service looks after backyard pools in Memorial, on the west side of Houston, including Memorial Bend, Frostwood, Fonn Villas, Nottingham Forest, Wilchester, Gaywood, and Rustling Pines. Each week we test and balance the water, skim, brush, empty the baskets, and vacuum as needed, then send you a report with photos. No long-term contracts.",
    climateNote:
      "Memorial is one of Houston's wooded areas, and tall trees along Buffalo Bayou mean leaves, pollen, and twigs in the water. When they sit there, they fill the baskets, slow the water flow, and can stain the floor. Weekly skimming and a clean filter keep that from building up, and after a big storm the water needs a fresh test.",
    faqs: [
      {
        q: "Which parts of Memorial do you cover?",
        a: "We serve homes in Memorial Bend, Frostwood, Fonn Villas, Nottingham Forest, Wilchester, Gaywood, and Rustling Pines, in ZIP codes 77024 and 77079. If your street is nearby and not on the list, call or text (321) 404-9902 and we will tell you.",
      },
      {
        q: "My yard has a lot of trees. Is weekly service enough?",
        a: "For most pools, yes. On each visit we skim the surface, empty the skimmer and pump baskets, brush, and vacuum as needed. When the trees are dropping heavily, it helps to empty the skimmer basket yourself between visits so the water keeps moving.",
      },
      {
        q: "Can you check a pool pump or heater that stopped working in Memorial?",
        a: "Yes. We check pumps, filters, heaters, salt systems, valves, and automation controls, find the problem, and explain it to you in plain words. We also repair plumbing leaks.",
      },
    ],
  },
  {
    slug: "pearland-tx",
    href: "/areas/pearland-tx/",
    city: "Pearland",
    state: "TX",
    county: "Brazoria, Harris & Fort Bend Counties",
    updatedDate: "2026-12-30",
    zips: ["77581", "77584"],
    neighborhoods: [
      "Shadow Creek Ranch",
      "Silverlake",
      "Southern Trails",
      "West Oaks",
      "Sunset Meadows",
      "The Lakes at Highland Glen",
    ],
    title: "Pool Service & Cleaning in Pearland, TX | M&T Pool Service",
    metaDescription:
      "Weekly pool cleaning, filter cleaning, green-to-clean recovery & system checks in Pearland, TX (Shadow Creek Ranch, Silverlake, 77584 & 77581). (321) 404-9902.",
    heroSubtitle:
      "Weekly pool maintenance, filter cleaning, and system checks for Pearland homes, from Shadow Creek Ranch to Silverlake.",
    localIntro:
      "M&T Pool Service takes care of backyard pools in Pearland, TX, including Shadow Creek Ranch, Silverlake, Southern Trails, West Oaks, Sunset Meadows, and The Lakes at Highland Glen. Each week we test and balance the water, skim, brush, empty the baskets, and vacuum as needed, then send you a report with photos. No long-term contracts.",
    climateNote:
      "Pearland is flat, sits on clay soil, and drains toward Clear Creek, so a hard Gulf rain can leave yards soaked. In the pool, that rain dilutes the chlorine and stabilizer, raises the water level, and washes in dirt and leaves. Testing the water every week, and again after a big storm, helps stop algae before it takes hold.",
    faqs: [
      {
        q: "Which Pearland, TX neighborhoods do you service?",
        a: "We serve homes in Shadow Creek Ranch, Silverlake, Southern Trails, West Oaks, Sunset Meadows, and The Lakes at Highland Glen, in ZIP codes 77581 and 77584. If your street is nearby and not on the list, call or text (321) 404-9902 and we will tell you.",
      },
      {
        q: "My pool turned green after a storm. Can you clear it in Pearland?",
        a: "Yes. Our green-to-clean recovery includes algae treatment, brushing, filter cleaning, and follow-up balancing until the water is clear and balanced.",
      },
      {
        q: "Do you look after saltwater pools in Pearland?",
        a: "Yes. We maintain chlorine and saltwater pools. With salt, we also check the cell, the salt level, and the pH, and if the system is not making chlorine we find the problem.",
      },
    ],
  },
];

export const ADDITIONAL_CITIES = [
  "Meadows Place, TX",
  "Bellaire, TX",
  "West University, TX",
];
