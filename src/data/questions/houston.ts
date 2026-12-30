import { LINK, SRC, questionGuide } from "./shared";

const category = "Houston Weather & Seasonal Care" as const;

export const HOUSTON_QUESTIONS = [
  questionGuide({
    slug: "what-does-houston-pollen-do-to-pools",
    title: "What Does Houston Pollen Do to My Pool?",
    metaDescription:
      "Yellow film on your pool in spring? See when Houston tree pollen peaks, what it does to baskets and filters, and how to tell it from algae.",
    category,
    cover: "ripples",
    relatedServiceSlug: "filter-cleaning",
    summary: "Pollen is mostly a cleaning and filter problem. The key is catching it at the surface and not mistaking it for algae.",
    quickAnswer:
      "Pollen leaves a yellow film on the surface, collects along the waterline and adds to the load on your filter. Houston's tree pollen season runs from about mid-January to mid-April. Skimming, clean baskets and a close eye on filter pressure handle most of it. Pollen is not algae, but the two can look alike, so check before you treat.",
    sections: [
      {
        heading: "When Is Pollen Season in Houston?",
        paragraphs: [
          "The Houston Health Department measures tree pollen from mid-January through mid-April. Cedar elm has its own season in September and October, and grasses and weeds add more at other times. The city posts counts on weekdays, so you can see when a heavy week is coming.",
        ],
      },
      {
        heading: "What Pollen Does in the Water",
        paragraphs: [
          "We have not found a study that measures pollen's effect on pools, so this is what we see on the pools we look after. It floats at first, gathers in calm corners and on the tile, then sinks. The filter catches part of it, and pressure can rise faster than in other months.",
          "Pollen by itself does not mean your chlorine has failed. It is simply more material for the pool to deal with.",
        ],
      },
      {
        heading: "Pollen or Mustard Algae?",
        paragraphs: ["Both can look like yellow dust. A few clues help:"],
        bullets: [
          "Pollen often shows up on the surface first, and on your car and patio furniture too.",
          "Mustard algae usually sits on walls or the floor, often on the shaded side, and comes back in the same place after brushing.",
          "Walls that feel slippery, or chlorine that keeps falling, point toward algae.",
        ],
      },
      {
        heading: "What to Do During Heavy Weeks",
        paragraphs: ["The easiest pollen to remove is the pollen that is still floating."],
        bullets: [
          "Skim with a fine-mesh net, ideally before the wind picks up.",
          "Empty the skimmer and pump baskets more often, with the pump off.",
          "Make sure the water level lets the skimmer pull from the surface.",
          "Check the filter pressure weekly and compare it with the clean reading.",
          "Brush the waterline before the film dries on the tile.",
          "Test chlorine and pH as usual, and adjust from the results.",
        ],
      },
      {
        heading: "When to Clean the Filter",
        paragraphs: [
          [
            "Go by pressure and not by the calendar. Many manuals call for cleaning at around 8 to 10 PSI above the clean reading, and Pentair lists oak catkins among the things that affect how often you need it. Cleaning toward the end of the season makes sense for many pools here. Our ",
            LINK.filterGuide("DE and cartridge guide"),
            " explains each type.",
          ],
        ],
      },
      {
        heading: "When to Call a Professional",
        paragraphs: [
          [
            "Call if the yellow dust keeps returning to the same spots, the water dulls, or pressure climbs soon after a cleaning. We can tell you whether it is pollen or algae and take care of the ",
            LINK.filterCleaning("filter cleaning"),
            ".",
          ],
        ],
      },
    ],
    faqs: [
      { q: "Can I swim with pollen in the pool?", a: "If the water is clear and balanced, a light film is mostly a nuisance. People with pollen allergies may prefer to skim first or wait for a lower count." },
      { q: "Should I shock the pool because of pollen?", a: "Not automatically. Test first. Extra chlorine will not lift the pollen out, so skimming and filtering come first." },
    ],
    sources: [SRC.pollenSeason, SRC.pollenDaily, SRC.pentairFilter, SRC.multnomah],
  }),

  questionGuide({
    slug: "are-oak-leaves-bad-for-my-pool",
    title: "Are Oak Leaves Bad for My Pool?",
    metaDescription:
      "Oak leaves can stain pool surfaces and clog baskets. Learn why Texas live oaks drop leaves in late winter and how to stay ahead of them.",
    category,
    cover: "shadeTrees",
    relatedServiceSlug: "pool-maintenance",
    summary: "A few leaves are harmless. Leaves left on the floor can stain, and a big drop can choke the water flow.",
    quickAnswer:
      "A few leaves will not hurt the pool, but leaves left on the bottom can stain the surface, and a heavy drop can fill the baskets and slow the water. In Texas, live oaks shed their old leaves in late winter and early spring, when many owners are not looking at the pool. Remove leaves before they sink, and check the baskets often during those weeks.",
    sections: [
      {
        heading: "Why Oaks Drop Leaves in Spring Here",
        paragraphs: [
          "Live oaks stay green all winter, so people expect them to be tidy. They are not true evergreens. Texas A&M's plant clinic explains that they shed old leaves as new ones come in, with yellowing typically seen in late January and February. It is normal and not a disease.",
          "Other oaks drop in fall. If your yard has both kinds, you may have two busy seasons.",
        ],
      },
      {
        heading: "What Leaves Can Do to a Pool",
        paragraphs: ["The trouble comes from time and quantity."],
        subsections: [
          { heading: "Stains", paragraphs: ["Leaves resting against the floor or walls can leave brown marks. Clue: a tan spot in the shape of a leaf."] },
          { heading: "Blocked baskets", paragraphs: ["A full skimmer or pump basket reduces flow and strains the pump. Clue: weaker return jets after a windy day."] },
          { heading: "A harder-working filter", paragraphs: ["Broken leaves and the stringy flowers called catkins add to the load. Clue: filter pressure rises faster than usual."] },
          {
            heading: "More demand on chlorine",
            paragraphs: ["Leaves are organic matter, and chlorine reacts with organic matter. We have not found a study that says how much oak leaves use up, so test the water instead of guessing."],
          },
        ],
      },
      {
        heading: "How to Stay Ahead of the Leaves",
        paragraphs: ["Timing matters more than any gadget."],
        bullets: [
          "Skim daily during the heaviest weeks if you can, before leaves sink.",
          "Turn the pump off, then empty the skimmer and pump baskets. Check them after every windy day.",
          "Use a leaf rake or a leaf canister for a large drop. A regular vacuum clogs quickly.",
          "Blow leaves away from the pool and not across it.",
          "Ask an arborist before trimming. Oaks in Texas have safer and riskier times for pruning because of a disease called oak wilt.",
        ],
      },
      {
        heading: "What If There Is Already a Stain?",
        paragraphs: [
          "Remove the leaves, brush the spot, and test the water. A fresh leaf stain may fade once chlorine and pH are back in range. If the mark does not change, it may be a metal stain, which needs a different treatment. Avoid acid or strong stain removers until you know which one it is.",
        ],
      },
      {
        heading: "When to Call a Professional",
        paragraphs: [
          [
            "Call if leaves have built up on the bottom, the water has turned dark, or the pump sounds strained. During leaf season, ",
            LINK.maintenance("weekly maintenance"),
            " keeps baskets and floor from getting away from you. If the pool is already green, see our ",
            LINK.restore("pool restore service"),
            ".",
          ],
        ],
      },
    ],
    faqs: [
      { q: "Will a pool cover solve the leaf problem?", a: "It helps if you remove the leaves from the cover before opening it. A cover full of wet leaves can drop everything into the water at once." },
      { q: "Do oak leaves change pool pH?", a: "We have not found reliable pool data on this. Test pH after a heavy leaf drop and correct it only if the reading calls for it." },
    ],
    sources: [SRC.liveOak, SRC.multnomah, SRC.pentairFilter, SRC.intelliFlo],
  }),
];
