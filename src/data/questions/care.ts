import { LINK, SRC, questionGuide } from "./shared";

const category = "Maintenance & Troubleshooting" as const;

export const CARE_QUESTIONS = [
  questionGuide({
    slug: "pool-leak-or-evaporation",
    title: "Is My Pool Leaking or Is It Evaporation?",
    metaDescription:
      "Pool losing water? Use the EPA bucket test to compare evaporation with a possible leak, and see what normal summer loss looks like near Houston.",
    category,
    cover: "openSky",
    relatedServiceSlug: "pool-repair",
    summary: "A bucket, a marker and 24 hours can tell you whether your pool is losing more than evaporation explains.",
    quickAnswer:
      "Do a bucket test. Set a bucket of water on a pool step, mark the water level inside the bucket and the level of the pool, and compare them after 24 hours. Both lose water to evaporation, so if the pool drops clearly more than the bucket, you may have a leak. Do it on a day without rain or strong wind, with the equipment off.",
    sections: [
      {
        heading: "How Much Evaporation Is Normal Here?",
        paragraphs: [
          "State water data gives a useful reference. For the Houston area, average evaporation from a lake is about 5.7 inches in July and 2.1 inches in January. July works out to roughly 0.19 inches a day, or 1.3 inches a week.",
          "A pool is not a lake. Wind, heated water, waterfalls and raised spas increase the loss, and splashing adds more. Use the number for perspective and the bucket test for your answer.",
        ],
      },
      {
        heading: "How to Do the Bucket Test",
        paragraphs: ["These steps follow EPA's WaterSense guide."],
        bullets: [
          "Pick a day with no rain or heavy wind in the forecast. Turn off the pump, cleaner and automatic fill, and keep everyone out for 24 hours.",
          "Fill a 2.5 to 5 gallon bucket to about 1 inch from the top.",
          "Set it on a step or bench so at least two thirds is under water and the water inside sits a little higher than the pool.",
          "Mark the water level inside the bucket, and mark the pool level on the tile or skimmer.",
          "After 24 hours, measure how far each one dropped.",
        ],
      },
      {
        heading: "How to Read the Result",
        paragraphs: [
          "If both dropped about the same, evaporation explains it. If the pool dropped clearly more, a leak is possible. If the difference is tiny, repeat the test before deciding.",
          "The test has a limit. With the pump off, it may not show a leak that only appears when the plumbing is under pressure. If the pool passes but still seems to lose water when the system runs, mention that when you call.",
        ],
      },
      {
        heading: "Other Clues That Point to a Leak",
        paragraphs: ["Any of these together with a failed test is a good reason to call soon."],
        bullets: [
          "Soggy ground or unusually green grass near the pool or equipment.",
          "Water dripping at the pump, filter or valves.",
          "Air bubbles at the return jets.",
          "Cracks, loose tile or a gap at the skimmer.",
          "An automatic fill that never seems to stop. It can hide a leak for months.",
        ],
      },
      {
        heading: "When to Call a Professional",
        paragraphs: [
          [
            "Call if the pool fails the test twice, or drops below the skimmer, where the pump can start pulling air. If the pump itself is dripping, see our ",
            LINK.pumpGuide("pump problems guide"),
            ". Our ",
            LINK.repair("system check and leak repair service"),
            " covers leaks at the equipment and exposed pipes, and we can tell you if you need a leak detection specialist. Do not drain the pool to look for a leak.",
          ],
        ],
      },
    ],
    faqs: [
      { q: "Why does my pool lose more water in summer?", a: "Heat, sun and wind speed up evaporation, and people splash more. In the Houston area, average lake evaporation in July is more than twice the January figure." },
      { q: "Can I do the bucket test with the pump running?", a: "The EPA version is done with the equipment off. Some people repeat it with the pump on to compare, which can suggest a plumbing leak. A technician can confirm it." },
    ],
    sources: [SRC.waterSense, SRC.evaporation],
  }),

  questionGuide({
    slug: "when-do-i-need-professional-pool-maintenance",
    title: "When Do I Need Professional Pool Maintenance?",
    metaDescription:
      "Not every pool owner needs a service. See the signs it is time, what you can do yourself, and what Houston requires of residential pools.",
    category,
    cover: "modern",
    relatedServiceSlug: "pool-maintenance",
    summary: "You need help when the pool asks for more time, testing or equipment knowledge than you can give it.",
    quickAnswer:
      "Consider professional maintenance when you cannot test and clean regularly, the same problem keeps coming back, or something involves pressure, gas or electricity. Many owners look after a healthy pool themselves. If the water is green, or you cannot see the bottom, get help now and keep swimmers out.",
    sections: [
      {
        heading: "What Every Pool Needs, Whoever Does It",
        paragraphs: ["Before deciding, look at the work itself. Someone has to:"],
        bullets: [
          "Test chlorine and pH regularly, and adjust them.",
          "Empty the baskets, skim, brush and vacuum.",
          "Watch the filter pressure and clean the filter when needed.",
          "Listen to and look at the equipment for early problems.",
          "Keep water at the right level and the pump on a sensible schedule.",
        ],
      },
      {
        heading: "Signs It Is Time to Get Help",
        paragraphs: ["One of these may be a busy month. Several together usually mean the pool needs more than it is getting."],
        bullets: [
          "You are guessing at chemical doses, or adding products without testing.",
          "Algae or cloudy water returns after each treatment.",
          "You travel often, or weeks pass between cleanings.",
          "The filter, pump or heater is acting differently and you are not sure why.",
          "The pool has become a chore that nobody in the house wants.",
        ],
      },
      {
        heading: "What Houston Requires of Residential Pools",
        paragraphs: [
          "Inside Houston city limits, home pools have a minimum standard. The code says water must be free of algae and clear enough to see an eight-inch black disk on the floor at the deepest point. It must also not breed insects or give off a foul smell. Other cities have their own rules, so check yours.",
        ],
      },
      {
        heading: "What You Can Keep Doing Yourself",
        paragraphs: [
          "Hiring help is not all or nothing. Many owners empty baskets and skim during the week, and leave chemistry, filter cleaning and equipment checks to a technician. Even with service, chlorine and pH change between visits, so keep a test kit at home.",
        ],
      },
      {
        heading: "Jobs to Leave to a Professional",
        paragraphs: ["Some work carries real risk, whatever your experience."],
        bullets: [
          "Opening a filter, unless you know how to release the pressure and follow the manual.",
          "Anything electrical, including pool lights.",
          "Gas heater repairs.",
          "Draining a pool or cleaning it with acid.",
        ],
      },
      {
        heading: "How to Get Started",
        paragraphs: [
          [
            "Send us a few photos of the pool and equipment, and tell us what you already do yourself. We will suggest a level of care that fits. You can compare the options on our ",
            LINK.plans("service plans page"),
            " or read what a ",
            LINK.maintenance("maintenance visit"),
            " includes.",
          ],
        ],
      },
    ],
    faqs: [
      { q: "Is professional service worth it for a small pool?", a: "It depends on your time and the pool. A small pool still needs testing, and its chemistry can swing faster because there is less water." },
      { q: "Can I start with one visit?", a: "Yes. We offer one-time cleanings for clear, maintained pools. A green or neglected pool needs a different assessment first." },
    ],
    sources: [SRC.houstonCode, SRC.cdcHome],
  }),

  questionGuide({
    slug: "weekly-or-monthly-pool-service",
    title: "Weekly or Monthly Pool Service: Which Does My Pool Need?",
    metaDescription:
      "Compare weekly and monthly pool service by what happens between visits: chlorine, baskets, debris and equipment. See who monthly service can suit.",
    category,
    cover: "screened",
    relatedServiceSlug: "pool-maintenance",
    summary: "The real question is who looks after the pool on the days nobody visits.",
    quickAnswer:
      "Weekly service suits most pools in use, because chlorine, pH and debris change within days. Monthly visits can work only if you test, balance and clean the pool yourself the rest of the month. We have not found a study that compares the two, so this is our professional judgment, based on what pools need between visits.",
    sections: [
      {
        heading: "What Changes Between Visits",
        paragraphs: ["A pool does not wait for its next appointment. In a normal week near Houston:"],
        bullets: [
          "Sun, swimmers and debris use up chlorine.",
          "pH can drift, especially with a saltwater system or water features.",
          "Baskets fill with leaves and slow the flow of water. Pentair says to check the pump basket at least once a week.",
          "Rain, wind or a party can change everything in one afternoon.",
        ],
      },
      {
        heading: "Weekly and Monthly Side by Side",
        paragraphs: ["Think about who does each job."],
        subsections: [
          {
            heading: "With weekly service",
            paragraphs: [
              "A technician tests, balances, cleans and looks at the equipment every seven days or so. Small changes are easier to correct. You still test between visits and empty a basket after a windy day.",
            ],
          },
          {
            heading: "With monthly service",
            paragraphs: [
              "You are the main caretaker for about four weeks at a time. The visit is a check-up. If nobody tests in between, a low chlorine level can go unnoticed long enough for algae to start.",
            ],
          },
        ],
      },
      {
        heading: "When Monthly Might Be Enough",
        paragraphs: ["It can suit an owner who meets all of these:"],
        bullets: [
          "You already own a good test kit and use it.",
          "You are comfortable adding chemicals by the label.",
          "You skim, brush and empty baskets every week.",
          "You are home most of the year.",
        ],
      },
      {
        heading: "What Neither One Replaces",
        paragraphs: [
          "CDC advises pool owners to test chlorine and pH at least twice a day, and more often with many swimmers. No weekly or monthly plan does that for you. Service gives you a professional reset and a second pair of eyes. The quick checks in between are still yours.",
        ],
      },
      {
        heading: "What About Every Two Weeks?",
        paragraphs: [
          "The same reasoning applies. Two visits a month leave about two weeks in which someone has to test, dose and clean. It can work as support for an active owner. We do not recommend it as the only care a pool gets.",
        ],
      },
      {
        heading: "How to Choose",
        paragraphs: [
          [
            "Be honest about how much you will do on an ordinary Tuesday. If the answer is not much, choose weekly. Our ",
            LINK.plans("service plans"),
            " show different levels of weekly care, and our guide on ",
            { label: "what affects a service quote", href: "/guides/pool-service-cost-richmond-katy-tx/" },
            " explains what we look at.",
          ],
        ],
      },
    ],
    faqs: [
      { q: "Can I use less service in winter?", a: "Pools usually need less chlorine in cold water, but leaves, rain and freezes still need attention. Ask before changing the schedule so nothing important gets missed." },
      { q: "Will my pool turn green with monthly service?", a: "Not necessarily. It depends on what you do between visits, the weather and how much the pool is used. The risk is that nobody notices a problem early." },
    ],
    sources: [SRC.cdcHome, SRC.intelliFlo],
  }),

  questionGuide({
    slug: "can-my-dog-swim-in-the-pool",
    title: "Can My Dog Swim in the Pool?",
    metaDescription:
      "Most dogs can enjoy a backyard pool with a few precautions. See how to protect the water, people and your dog, and when to keep them out.",
    category,
    cover: "shallow",
    relatedServiceSlug: "pool-maintenance",
    summary: "Yes, with some care: rinse before and after, watch the chlorine, and keep a sick dog out.",
    quickAnswer:
      "Usually yes, if the dog is healthy, supervised and can get out easily. Dogs bring hair, dirt and germs, and a few of those germs resist chlorine. Rinse your dog before and after, check chlorine before people swim again, and keep a dog with diarrhea or an open sore out of the water. Ask your vet about any health concern.",
    sections: [
      {
        heading: "What a Dog Brings into the Water",
        paragraphs: [
          "The Indiana Department of Health publishes safety guidelines for dog swims at public pools. It notes that dogs can carry germs and parasites that affect people, including Giardia and Cryptosporidium, which resist chlorine. Properly chlorinated water handles many others.",
          "Those guidelines are for public events with many dogs. One healthy family dog is a smaller situation, but the same habits make sense at home.",
        ],
      },
      {
        heading: "Before the Swim",
        paragraphs: ["A few minutes of preparation saves work later."],
        bullets: [
          "Hose the dog off to remove loose hair, dirt and anything on its paws.",
          "Take it for a bathroom break first.",
          "Test the water. The Indiana guidelines keep chlorine at 1 ppm or more during a dog swim, and no higher than 5 ppm for the dogs' sake.",
          "Show the dog where the steps are, and practice getting out.",
        ],
      },
      {
        heading: "During and After",
        paragraphs: ["Never leave a dog alone with an open pool, even if it swims well."],
        bullets: [
          "Offer fresh drinking water so it is less likely to drink from the pool.",
          "Stop before it gets tired.",
          "Rinse it again with clean water when it gets out.",
          "Empty the skimmer and pump baskets, since hair collects there.",
          "Test chlorine and pH before people swim. The Indiana guidelines go further and advise against people and dogs sharing the water at events.",
        ],
      },
      {
        heading: "When to Keep Your Dog Out",
        paragraphs: ["Skip the swim if your dog has diarrhea, an infection or open wounds, is not up to date on vaccines, or panics in water."],
      },
      {
        heading: "What If There Is an Accident?",
        paragraphs: [
          "Get people and pets out. Remove the waste with a net, not the vacuum, and clean the net. Then check and restore chlorine and pH before anyone returns. For human waste, CDC recommends 30 minutes at 2 ppm of free chlorine with pH at 7.5 or less, and it gives the same steps for bird droppings.",
        ],
      },
      {
        heading: "When to Call a Professional",
        paragraphs: [
          [
            "If the pool clogs with hair, or the water dulls after every dog swim, tell us how often your dog gets in. We can plan baskets and ",
            LINK.filterCleaning("filter cleaning"),
            " around it as part of your ",
            LINK.maintenance("regular maintenance"),
            ".",
          ],
        ],
      },
    ],
    faqs: [
      { q: "Is chlorine bad for dogs?", a: "Indiana's guidelines say chlorine above 5 ppm may affect dogs and advise rinsing them afterward. If your dog has itchy skin, red eyes or a health condition, ask your veterinarian." },
      { q: "Will dog hair damage my pool filter?", a: "Hair mostly loads up baskets and the filter faster. Rinse the dog first, empty the baskets afterward, and watch the filter pressure." },
    ],
    sources: [SRC.indianaDogs, SRC.cdcPoop, SRC.cdcBirds],
  }),

  questionGuide({
    slug: "how-to-keep-ducks-out-of-your-pool",
    title: "How Do I Keep Ducks Out of My Pool?",
    metaDescription:
      "Discourage ducks from your pool safely and legally: stop food, add barriers, limit grass access, and clean droppings the way CDC recommends.",
    category,
    cover: "darkBlue",
    relatedServiceSlug: "pool-maintenance",
    summary: "Make the pool less inviting, act early, and never harm the birds or touch a nest.",
    quickAnswer:
      "Do not feed them, limit easy access from grass to water, and make the pool less comfortable with a barrier, a cover or movement. Most ducks and geese are protected by federal law, so do not trap them, hurt them or disturb a nest. If they leave droppings, close the pool and disinfect the water before anyone swims.",
    sections: [
      {
        heading: "Why Ducks Choose a Pool",
        paragraphs: ["A quiet pool beside a lawn offers water, grass to eat and a clear view of danger. If someone also leaves out food, they have every reason to return."],
      },
      {
        heading: "What to Do to Keep Them Away",
        paragraphs: ["CDC suggests removing what attracts them and blocking their path."],
        bullets: [
          "Do not feed ducks or geese, and ask neighbors not to.",
          "Put up a fence or hedge between the lawn and the pool. These birds like to walk in and out.",
          "Reduce open grass right beside the water where you can.",
          "Keep domestic ducks or geese away from the pool, since they can attract wild ones.",
          "Remove bird feeders and trim branches over the water to discourage other birds as well.",
        ],
      },
      {
        heading: "Tricks People Try",
        paragraphs: [
          "Floats, reflective objects, moving water and toy predators may work for a while. We have not found good evidence that any of them keeps working, because birds get used to things that never change. If you use them, move them often. A properly fitted safety cover is a stronger barrier when the pool is not in use.",
        ],
      },
      {
        heading: "Stay on the Right Side of the Law",
        paragraphs: [
          "Most birds in the United States are protected by the Migratory Bird Treaty Act and by state laws. Do not trap or harm them, and do not move eggs or a nest. If they have already nested, contact Texas Parks and Wildlife or the U.S. Fish and Wildlife Service and ask what is allowed.",
        ],
      },
      {
        heading: "How to Clean Up Duck Droppings",
        paragraphs: ["Droppings can carry germs such as Salmonella and E. coli. A well-chlorinated pool kills most of them within minutes. CDC's steps are:"],
        bullets: [
          "Close the pool to swimmers and put on disposable gloves.",
          "Remove the droppings with a net. Do not vacuum them.",
          "Clean the net, take off the gloves and wash your hands with soap.",
          "Bring free chlorine to 2 ppm and pH to 7.5 or less, with water at 77°F or warmer, and hold it for 30 minutes.",
          "Make sure the filter system is working.",
        ],
      },
      {
        heading: "When to Call a Professional",
        paragraphs: [
          [
            "Call us if droppings are frequent, the water has turned cloudy or green, or chlorine will not hold. We can ",
            LINK.restore("bring a green pool back"),
            " and set up ",
            LINK.maintenance("regular care"),
            ". For the birds themselves, call a licensed wildlife professional.",
          ],
        ],
      },
    ],
    faqs: [
      { q: "Is it safe to swim after ducks have been in the pool?", a: "Wait until you have removed any droppings and held the chlorine and pH at the levels CDC recommends for 30 minutes." },
      { q: "Will chlorine hurt the ducks?", a: "We have not found solid guidance on brief visits. The safest approach is to discourage them early and keep the pool properly balanced for people." },
    ],
    sources: [SRC.cdcBirds],
  }),

  questionGuide({
    slug: "how-to-drain-a-pool-safely-houston",
    title: "How Do I Drain My Pool, and Should I?",
    metaDescription:
      "Before draining a pool near Houston, know the risk of it lifting, plus the drainage rules in Sugar Land, Fulshear and Houston. When to call first.",
    category,
    cover: "tile",
    relatedServiceSlug: "pool-repair",
    summary: "Draining is rarely a do-it-yourself job here. Know the ground, the rules and the alternatives first.",
    quickAnswer:
      "Do not fully drain an in-ground pool without a professional looking at it first. Where the water table is high, an empty pool can lift out of the ground. Cities also control where the water goes: it generally has to be dechlorinated and must not flood a neighbor. Many problems can be solved with treatment or a partial water change.",
    sections: [
      {
        heading: "The Risk of an Empty Pool",
        paragraphs: [
          "Water inside a pool weighs it down. When the ground is wet, water underneath pushes up. Remove the weight and the shell can crack or rise, which is often called popping. It can happen without warning, and the repair is major.",
          "Rain makes it more likely, and the Houston area gets plenty. You cannot judge the water table by looking at the lawn.",
        ],
      },
      {
        heading: "Do You Really Need to Drain It?",
        paragraphs: ["Ask what problem you are trying to solve."],
        bullets: [
          ["Green water: often recoverable with treatment, brushing and filtration, as our ", LINK.greenGuide("green-to-clean guide"), " explains."],
          "High stabilizer, hardness or dissolved solids: may need part of the water replaced.",
          "Deep stains, plaster work or some repairs: may need draining, planned by a professional.",
          "Routine care: EPA says a well-maintained pool should only need draining every 3 to 7 years.",
        ],
      },
      {
        heading: "Local Rules on Where the Water Can Go",
        paragraphs: ["Rules change, so confirm with your city before you start. As of December 2026, this is what we found:"],
        subsections: [
          {
            heading: "Sugar Land",
            paragraphs: [
              "Draining chlorinated pool water to the storm drain is a violation. The city prefers dechlorinated water to go onto your own lawn without flooding neighbors or causing erosion. A storm drain is allowed only if the water is dechlorinated, has a pH between 6 and 9, and is free of algae, filter media and acid waste.",
            ],
          },
          {
            heading: "Fulshear",
            paragraphs: [
              "Residents must give the city written notice at least 24 hours before draining. Water can go to your landscape, or to the storm drain under conditions similar to Sugar Land's. Draining into the sanitary sewer is not allowed.",
            ],
          },
          {
            heading: "Houston",
            paragraphs: [
              "The city code says pools may not be built to discharge into the sanitary sewer or public drainage without written approval. We did not find a simple homeowner guide, so call 311 and ask before you drain.",
            ],
          },
        ],
      },
      {
        heading: "What to Do Before Any Drain",
        paragraphs: ["This is a planning list, not a set of draining instructions."],
        bullets: [
          "Have a pool professional check the pool type, the ground and the weather.",
          "Ask your city, and your HOA if you have one, about discharge rules.",
          "Test the water, and confirm it is dechlorinated before it leaves the pool.",
          "Plan the refill, so the pool is not empty any longer than needed.",
          "Keep children and pets away. An empty pool is a fall hazard.",
        ],
      },
      {
        heading: "When to Call a Professional",
        paragraphs: [
          [
            "Call before you lower the water more than a few inches. If the reason is green or neglected water, our ",
            LINK.restore("pool restore service"),
            " may solve it without a full drain. We will tell you honestly if yours is a case where draining makes sense.",
          ],
        ],
      },
    ],
    faqs: [
      { q: "Can I lower the water a little after heavy rain?", a: "Bringing the level back to the middle of the skimmer is common. Follow your city's rules on where the water goes, and make sure it is not chlorinated if it could reach a storm drain." },
      { q: "Do I have to drain a green pool?", a: "Usually not. Many green pools recover with treatment and filtration. The condition of the surface and how much debris is inside decide it." },
    ],
    sources: [SRC.multnomah, SRC.waterSense, SRC.sugarLand, SRC.fulshear, SRC.houstonCode],
  }),

  questionGuide({
    slug: "how-to-clean-pool-tile",
    title: "How Do I Clean Pool Tile?",
    metaDescription:
      "Clean waterline tile starting with the gentlest method, learn why white scale forms, and what to avoid. Balanced water keeps it from returning.",
    category,
    cover: "waterline",
    relatedServiceSlug: "pool-maintenance",
    summary: "First work out whether it is oily film or mineral scale. They need different approaches.",
    quickAnswer:
      "Start with a soft brush and a cleaner labeled for pool tile, and test a small spot first. A greasy or dark line is usually oils and dirt, and it wipes off. A hard white or gray crust is usually calcium scale, linked to high hardness together with high pH and alkalinity. Correct the water, or scale will come back after any cleaning.",
    sections: [
      {
        heading: "Film or Scale? A Quick Check",
        paragraphs: ["Run a fingernail or soft brush over it."],
        bullets: [
          "Smooth, greasy and dark: a mix of sunscreen, body oils, pollen and dust.",
          "Rough, white, gray or tan: mineral scale.",
          "Green or slippery: algae. Check chlorine first.",
          "Powder that returns between tiles: possibly the grout itself, which is worth a closer look.",
        ],
      },
      {
        heading: "How to Clean Oily Film",
        paragraphs: ["Little and often works better than a big scrub."],
        bullets: [
          "Use a soft nylon brush or a non-scratch pad.",
          "Choose a cleaner whose label says it is safe for pool tile and pool water. Household cleaners can foam or upset the chemistry.",
          "Test a hidden spot, and check that it does not dull the finish.",
          "Work in small sections along the waterline.",
        ],
      },
      {
        heading: "What to Do About White Scale",
        paragraphs: [
          "Scale is a sign of water that is out of balance. One county health department links it to high calcium hardness, usually along with high pH and alkalinity. It adds a useful warning: if you see scale on the walls, there is probably scale in the heater and pipes too.",
          [
            "Test pH, alkalinity and calcium hardness before you scrub. Our guide to ",
            LINK.phGuide("rising pool pH"),
            " explains why the number climbs. Light scale may come off with a product made for it, used exactly as the label says. Thick scale needs tools and experience.",
          ],
        ],
      },
      {
        heading: "What to Avoid",
        paragraphs: ["Most tile damage we worry about comes from cleaning too hard."],
        bullets: [
          "Wire brushes and metal scrapers, which scratch and leave rust marks.",
          "Homemade acid mixes. Acid can hurt you, etch grout and stone, and it reacts dangerously with chlorine products.",
          "Mixing cleaners, or using any of them next to an open chlorine container.",
          "A pressure washer on old grout or loose tile.",
        ],
      },
      {
        heading: "How to Keep It Clean",
        paragraphs: ["Brush the waterline weekly, rinse off sunscreen before swimming, and keep pH and hardness in range. Water that evaporates leaves minerals behind, so the line above the water is where scale shows first."],
      },
      {
        heading: "When to Call a Professional",
        paragraphs: [
          [
            "Call if the crust is thick, the tile is glass or natural stone, or pieces are loose. We brush tile as part of ",
            LINK.maintenance("weekly maintenance"),
            " and can tell you whether scale needs specialized cleaning.",
          ],
        ],
      },
    ],
    faqs: [
      { q: "Can I use vinegar on pool tile?", a: "It is an acid, so it can affect grout and natural stone, and it does not solve the water balance behind the scale. Use a product labeled for pool tile and test it first." },
      { q: "Do I need to lower the water to clean the tile?", a: "Not for normal cleaning. You can brush at the waterline from the deck or from inside the pool." },
    ],
    sources: [SRC.multnomah],
  }),

  questionGuide({
    slug: "poop-vomit-or-dead-animal-in-pool",
    title: "What Do I Do If There Is Poop, Vomit or a Dead Animal in the Pool?",
    metaTitle: "Poop, Vomit or a Dead Animal in the Pool? | M&T Pool Service",
    metaDescription:
      "Follow CDC's steps for poop, vomit or a dead animal in a home pool: close it, remove it safely, disinfect for 30 minutes. Raccoons are different.",
    category,
    cover: "curved",
    relatedServiceSlug: "pool-maintenance",
    summary: "Close the pool, remove it with a net and gloves, then disinfect. Raccoons need extra steps.",
    quickAnswer:
      "Get everyone out, put on disposable gloves and remove it with a net or bucket. Never vacuum it. Then keep free chlorine at 2 ppm or more and pH at 7.5 or less for 30 minutes with the filter running, as CDC recommends. A dead raccoon or raccoon droppings need extra steps, because chlorine does not kill the parasite eggs they may carry.",
    sections: [
      {
        heading: "The Basic Steps",
        paragraphs: ["CDC gives nearly the same steps for formed poop, vomit and most dead animals."],
        bullets: [
          "Close the pool to swimmers.",
          "Put on disposable gloves.",
          "Remove the material with a net or bucket. Do not use the pool vacuum.",
          "Dispose of it safely. Double-bag an animal and place it in a sealed trash can.",
          "Take off the gloves and wash your hands well with soap and water.",
          "Raise free chlorine to 2 ppm, or keep it there if it is already higher, with pH at 7.5 or less and water at 77°F or warmer. Hold this for 30 minutes.",
          "Check that the filter system is working. You can disinfect the net by leaving it in the pool during those 30 minutes.",
        ],
      },
      {
        heading: "Is Diarrhea Different?",
        paragraphs: [
          "Yes, it is a higher risk. It can carry Cryptosporidium, or Crypto, a parasite that can survive for days in properly chlorinated water. Public pools respond with very high chlorine for hours.",
          "CDC says that recommendation does not apply to backyard pools, because handling that much chemical can injure the owner. Remove what you can, follow the basic steps, and keep anyone with diarrhea out of the water. If someone in the home has been diagnosed with Crypto, ask your doctor or local health department before you reopen the pool.",
        ],
      },
      {
        heading: "What About Vomit or Blood?",
        paragraphs: [
          "A child who swallows pool water and spits it back up is unlikely to spread illness. If there is food in it, follow the basic steps right away. Chlorine kills the germs found in blood, and CDC knows of no one infected by blood in a pool.",
        ],
      },
      {
        heading: "Dead Animals, and Why Raccoons Are Different",
        paragraphs: [
          "Most animals found in pools, such as frogs, mice, birds and snakes, do not pose a health risk to swimmers. The basic steps are enough.",
          "Raccoons can carry a worm called Baylisascaris. Its eggs survive chlorine and can cause serious illness if swallowed. Close the pool, call animal control for advice, and do not let anyone in. CDC's follow-up includes filtering the pool for at least 24 hours, then cleaning the filter and safely replacing its material where possible. It also calls for a professional if the animal is a young calf, lamb or goat.",
        ],
      },
      {
        heading: "When to Call a Professional",
        paragraphs: [
          [
            "Call us if you cannot reach the material, or you are unsure about your chlorine level or filter. If the pool was already green or cloudy, it may need our ",
            LINK.restore("pool restore service"),
            " first. Otherwise, we can test and rebalance the water as part of our ",
            LINK.maintenance("pool maintenance service"),
            ". If someone feels sick after swimming, contact a doctor.",
          ],
        ],
      },
    ],
    faqs: [
      { q: "Do I have to drain the pool?", a: "Usually not. CDC's steps for formed poop, vomit and most dead animals use removal and disinfection. A hot tub is different: CDC says to drain it and clean it." },
      { q: "Does the 30 minutes change if I use stabilizer?", a: "Chlorine works more slowly with stabilizer (cyanuric acid), and CDC notes that its disinfection times are based on water without it. If your stabilizer is high, or you are not sure, ask a professional before reopening." },
    ],
    sources: [SRC.cdcPoop, SRC.cdcVomit, SRC.cdcAnimal, SRC.cdcRaccoon],
  }),
];
