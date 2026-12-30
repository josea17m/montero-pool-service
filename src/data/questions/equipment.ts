import { LINK, SRC, questionGuide } from "./shared";

const category = "Equipment & Filtration" as const;

export const EQUIPMENT_QUESTIONS = [
  questionGuide({
    slug: "why-is-my-pool-filter-pressure-so-high",
    title: "Why Is My Pool Filter Pressure So High?",
    metaDescription:
      "High pool filter pressure usually means a dirty filter, but valves and blockages matter too. Learn how to read your gauge and when to stop.",
    category,
    cover: "filter",
    relatedServiceSlug: "filter-cleaning",
    summary: "The number that matters is the change from your own clean pressure. Here is how to read it and what raises it.",
    quickAnswer:
      "A dirty filter is the most common reason. Compare the gauge with the reading from right after the last cleaning: many manufacturers call for cleaning when it rises roughly 8 to 10 PSI above that number. If pressure is high just after a cleaning, look for a closed valve, a blocked return line or a faulty gauge. There is no single normal pressure for every pool.",
    sections: [
      {
        heading: "Never Open a Filter Under Pressure",
        paragraphs: [
          "A pool filter is a pressure vessel, and a lid or clamp that comes loose under pressure can cause serious injury. Do not loosen the clamp, lid or any fitting to bring the reading down. If the gauge approaches the maximum on the filter's label, turn the pump off and keep it off until the cause is found.",
        ],
      },
      {
        heading: "What Is a Normal Filter Pressure?",
        paragraphs: [
          "Your normal is the reading you get with a clean filter, at the pump speed you usually run. One pool may sit at 10 PSI and another at 20, and both can be fine.",
          "The amount of rise that calls for cleaning depends on the model. Pentair gives 10 PSI above the starting pressure for its Clean & Clear Plus. Hayward gives 7 to 10 for SwimClear cartridge filters and 8 to 10 for its DE filters. Your manual has the number for yours.",
        ],
      },
      {
        heading: "What Raises the Pressure?",
        paragraphs: ["The timing of the change is your best clue."],
        subsections: [
          { heading: "A loaded filter", paragraphs: ["Leaves, oak catkins, dirt and dead algae collect until water struggles to pass. Clue: pressure climbs gradually over weeks, and the return jets get weaker."] },
          { heading: "A valve or return that is closed", paragraphs: ["Water has fewer ways out. Clue: pressure jumped right after someone moved a valve or used a cleaner."] },
          { heading: "A higher pump speed", paragraphs: ["Variable-speed pumps push more water at higher speeds. Clue: pressure follows the pump schedule. Always compare readings taken at the same speed."] },
          { heading: "A filter that no longer comes clean", paragraphs: ["Oils, minerals or worn media can stay behind. Clue: pressure is still high right after a proper cleaning, or climbs back within days."] },
          { heading: "A gauge that is wrong", paragraphs: ["Clue: the needle does not return to zero with the pump off, or never moves at all."] },
        ],
      },
      {
        heading: "What You Can Check Safely",
        paragraphs: ["These checks do not involve opening anything under pressure."],
        bullets: [
          "Note the pressure and the pump speed at the same time.",
          "Look at the gauge with the pump off. It should read zero.",
          "Confirm that the return valves are open and the return fittings are not blocked.",
          "Write the clean pressure and the date on a label near the filter after each cleaning.",
        ],
      },
      {
        heading: "When to Call a Professional",
        paragraphs: [
          [
            "Call if pressure stays high after a cleaning, jumps suddenly, or you see water leaking around the filter. Our ",
            LINK.filterCleaning("filter cleaning service"),
            " includes taking the filter apart safely and checking its parts. To see how often each type usually needs it, read our ",
            LINK.filterGuide("DE and cartridge filter guide"),
            ".",
          ],
        ],
      },
    ],
    faqs: [
      { q: "What does low filter pressure mean?", a: "Often the pump is not getting enough water. Check the water level and the skimmer and pump baskets. A damaged part inside the filter or a slower pump speed can also lower the reading." },
      { q: "Can high pressure damage my equipment?", a: "It can strain seals and parts, and it is dangerous near the filter's limit. Turn the pump off if the gauge approaches the maximum on the label." },
    ],
    sources: [SRC.pentairFilter, SRC.haywardDe, SRC.swimClear],
  }),

  questionGuide({
    slug: "why-does-my-pool-pump-lose-prime",
    title: "Why Does My Pool Pump Lose Prime?",
    metaDescription:
      "Pool pump losing prime? Common causes are low water, a dirty basket or air entering at the lid. Learn safe checks and when to stop the pump.",
    category,
    cover: "curved",
    relatedServiceSlug: "pool-repair",
    summary: "A pump loses prime when air gets in or water cannot reach it. Start with the simple, safe checks.",
    quickAnswer:
      "A pump loses prime when it pulls in air or does not get enough water. Low pool level, a full skimmer or pump basket, and a pump lid that is not sealing are the first things to check. If the pump has been running without water, turn it off and let it cool completely before anyone opens it, because trapped water can be scalding.",
    sections: [
      {
        heading: "Before You Touch the Pump",
        paragraphs: [
          "Pentair warns against opening the strainer pot on a pump that failed to prime or ran without water, because pressure and scalding water can build up inside. Turn it off, and leave it until the housing is cool to the touch.",
          "For any check that involves opening the lid, shut the pump off at the circuit breaker, relieve the system pressure and follow your pump's manual. Turning it off on the keypad alone is not enough, since a timer can start it again.",
        ],
      },
      {
        heading: "What Does Losing Prime Mean?",
        paragraphs: [
          "A pool pump needs a steady stream of water to keep pulling more. When air takes the place of that water, flow drops or stops. You may see the water level fall inside the clear lid, bubbles at the return jets, or an error on the pump's display.",
        ],
      },
      {
        heading: "The Most Common Causes",
        paragraphs: ["These appear in the manufacturer's own troubleshooting table."],
        subsections: [
          { heading: "Low water in the pool", paragraphs: ["If the level drops below the skimmer opening, the pump pulls air. Clue: you hear slurping at the skimmer. This is common after a dry, hot week."] },
          { heading: "A full basket", paragraphs: ["Leaves in the skimmer or pump basket choke the flow. Clue: it started after wind or a storm."] },
          { heading: "Air entering at the lid", paragraphs: ["The rubber seal under the lid can be dirty, dry, out of place or worn. Clue: you see bubbles under the lid while the pump runs."] },
          { heading: "An air leak in the suction pipe or a valve", paragraphs: ["Air can enter before the pump without any water dripping out. Clue: the lid and baskets are fine, but bubbles continue."] },
          { heading: "A blockage", paragraphs: ["Debris can get stuck in the line or in the part of the pump that moves the water. Clue: the baskets are clean, but flow is still weak."] },
        ],
      },
      {
        heading: "What You Can Check Yourself",
        paragraphs: ["Most of these need nothing more than looking."],
        bullets: [
          "Is the water about halfway up the skimmer opening?",
          "Is the skimmer basket clear, and does the skimmer door move freely?",
          "With the pump off and safe to open, is the pump basket clean and the lid seal clean and in place?",
          "Are the valves in their usual position?",
        ],
      },
      {
        heading: "How to Prevent It",
        paragraphs: ["Keep the water at the right level and look at the pump basket at least once a week, as Pentair recommends for its IntelliFlo pumps. Check more often when trees are dropping leaves."],
      },
      {
        heading: "When to Call a Professional",
        paragraphs: [
          [
            "Stop the pump and call if it will not hold prime after these checks, if it is hot, or if you hear grinding. Running dry can damage the seal. Our ",
            LINK.repair("pool repair team"),
            " can find air leaks and blockages. If the pump is also loud or leaking, see our ",
            LINK.pumpGuide("pump repair or replace guide"),
            ".",
          ],
        ],
      },
    ],
    faqs: [
      { q: "Is it safe to leave the pump running without prime?", a: "No. Running without water can overheat the pump and damage its seal. Turn it off." },
      { q: "Why does the pump lose prime only overnight?", a: "Air may be entering slowly while the pump is off, so water drains back toward the pool. A technician can check the lid, valves and suction line." },
    ],
    sources: [SRC.intelliFlo],
  }),

  questionGuide({
    slug: "how-and-when-to-backwash-a-de-filter",
    title: "How and When Do I Backwash a DE Filter?",
    metaDescription:
      "Backwash most DE filters when pressure rises 8 to 10 PSI over clean, then add new DE. See the steps, what to do with the water and what to avoid.",
    category,
    cover: "filter",
    relatedServiceSlug: "filter-cleaning",
    summary: "Go by pressure, turn the pump off before moving any valve, and always replace the DE you washed out.",
    quickAnswer:
      "Backwash when the pressure rises about 8 to 10 PSI above the clean starting pressure, which is Hayward's guidance for its DE filters. Turn the pump off before you move the valve, run it until the water is clear, then return the valve to filter and add the amount of new DE your manual lists. Some DE filters cannot be backwashed, so check your model first.",
    sections: [
      {
        heading: "First, Check That Yours Can Be Backwashed",
        paragraphs: [
          "DE stands for diatomaceous earth, a fine powder that coats the grids inside the filter and traps very small particles. Backwashing reverses the flow to flush out dirty powder.",
          "Not every DE filter works that way. Hayward's Perflex models are bumped with a handle instead. Look for the model name on the label and find its manual before you start.",
        ],
      },
      {
        heading: "When to Do It",
        paragraphs: [
          "Let the gauge tell you. Write down the pressure right after a full cleaning, and backwash when it is 8 to 10 PSI higher at the same pump speed. EPA's pool guide also lists every 4 to 8 weeks as typical for DE filters. Backwashing more than needed wastes water and powder.",
        ],
      },
      {
        heading: "The Basic Steps",
        paragraphs: ["This is a summary of Hayward's instructions for its vertical grid filters. Follow your own manual where it differs."],
        bullets: [
          "Turn the pump off. Never move the valve while the pump is running.",
          "Set the valve to backwash. On a push-pull valve, that means sliding the handle to the other position.",
          "Check that the waste hose is secure and leads to a permitted place. Turn the pump on and stand clear of the filter.",
          "When the water runs clear, turn the pump off.",
          "If your valve has a rinse setting, use it for 20 to 30 seconds, then turn the pump off again.",
          "Return the valve to filter and start the pump. Once water is flowing normally, add the amount of DE your manual lists.",
          "Write down the new clean pressure, and top up the pool if the level dropped.",
        ],
      },
      {
        heading: "Do Not Skip the New DE",
        paragraphs: [
          "Backwashing washes the powder out. Without a fresh coat, dirt reaches the grids directly and they can clog. Measure what the manual says, since too much also causes trouble. DE dust is harmful to breathe, so avoid raising a cloud and follow the safety directions on the bag.",
        ],
      },
      {
        heading: "Where the Water and Powder Can Go",
        paragraphs: [
          "Backwash water carries DE and dirt, and cities have rules about it. Sugar Land, for example, tells residents to use a separation tank to capture DE, to send backwash water to planted areas of their own property, and to dry and bag old DE for the trash. Check the rules where you live.",
        ],
      },
      {
        heading: "Backwashing Does Not Replace a Full Cleaning",
        paragraphs: [
          [
            "Hayward says to take the filter apart and clean it thoroughly once a year. For Houston-area pools we recommend it at least twice a year, and some need it three or four times. It depends on the pool. Call us if pressure stays high after a backwash or powder blows back into the pool. That can mean a torn grid, and our ",
            LINK.filterCleaning("filter cleaning service"),
            " includes checking them. Our ",
            LINK.filterGuide("filter comparison guide"),
            " covers DE and cartridge care side by side.",
          ],
        ],
      },
    ],
    faqs: [
      { q: "Can I backwash a cartridge filter?", a: "No. Cartridge filters are taken out and rinsed with a garden hose instead. Follow the manual, and only open the filter with the pump off and the pressure at zero." },
      { q: "Why is DE powder coming back into my pool?", a: "A little can appear right after adding DE. If it continues, a grid may be torn or a part may be out of place, and the filter should be opened and checked." },
    ],
    sources: [SRC.haywardDe, SRC.waterSense, SRC.sugarLand],
  }),

  questionGuide({
    slug: "pool-lights-not-working-what-to-do",
    title: "My Pool Lights Are Out. What Should I Do?",
    metaDescription:
      "Pool light out or flickering? Keep everyone out, cut the power safely and call a licensed professional. Know the warning signs of shock in water.",
    category,
    cover: "modern",
    relatedServiceSlug: "pool-maintenance",
    summary: "Treat a failed or flickering pool light as an electrical safety problem until a licensed professional has checked it.",
    quickAnswer:
      "Keep everyone out of the water, turn the light off, and call someone licensed for pool electrical work. It may be only a worn-out lamp or a tripped safety device, but a faulty underwater light can put electricity in the water. Do not remove the fixture, open the junction box or keep resetting a breaker to test it.",
    sections: [
      {
        heading: "If Someone Feels a Shock or Tingling",
        paragraphs: ["Tingling, muscle cramps or feeling held in place can be signs of electricity in the water. The Consumer Product Safety Commission (CPSC) advises:"],
        bullets: [
          "If you are in the water, move away from the source and get out. Avoid metal ladders if you can.",
          "If someone else is in trouble, turn off all power first. Do not jump in, because rescuers can be shocked too.",
          "Call 911.",
          "Reach for the person with a fiberglass rescue hook, not with your hands or a metal pole.",
        ],
      },
      {
        heading: "Why a Dark Light Deserves Respect",
        paragraphs: [
          "Water and electricity share a very small space in a pool light. CPSC reports 33 deaths involving electrocution in pools and spas from 2002 through 2018. That is rare for the number of pools in the country, but the warning signs are easy to dismiss. Lights that flicker, or that turn on when they should be off, are among them.",
        ],
      },
      {
        heading: "What to Do Now",
        paragraphs: ["You can do all of this from a dry spot, without touching the light."],
        bullets: [
          "Get everyone out and keep the pool closed until it is checked.",
          "Turn the light off at its switch or automation panel. If you can reach the breaker while dry, turn that circuit off too.",
          "Leave a tripped breaker or GFCI off. A GFCI is a safety device that cuts power when it senses current going where it should not, so a trip is information.",
          "Write down what you saw: when it stopped, whether it flickered, and whether it had just rained.",
        ],
      },
      {
        heading: "What Not to Do",
        paragraphs: ["Some online videos make this look like changing a household bulb. It is not."],
        bullets: [
          "Do not pull the fixture out of the wall.",
          "Do not open the junction box or bypass the GFCI.",
          "Do not drain the pool to reach the light.",
          "Do not swim just because the other lights still work.",
        ],
      },
      {
        heading: "Who to Call",
        paragraphs: [
          "With limited exceptions, Texas requires a license for electrical work, and that includes connecting or disconnecting pool equipment such as a light. It can be a licensed electrician or a residential appliance installer, a Texas license that also covers pool equipment. Ask whoever you call which one they hold.",
          [
            "If you are on one of our ",
            LINK.maintenance("maintenance routes"),
            ", tell your technician what you noticed so everyone who works around the water knows.",
          ],
        ],
      },
    ],
    faqs: [
      { q: "Can I swim during the day if the pool light does not work?", a: "Wait until a licensed professional has checked it. The risk comes from the electrical fault, not from the lack of light." },
      { q: "The light came back on by itself. Is it fixed?", a: "Not necessarily. A light that comes and goes can have a loose connection or water inside, so have it checked before anyone swims." },
    ],
    sources: [SRC.cpsc, SRC.txElectric],
  }),

  questionGuide({
    slug: "how-do-i-know-if-my-pool-filter-is-working",
    title: "How Do I Know If My Pool Filter Is Working?",
    metaDescription:
      "Clear water, steady pressure and strong return flow are the signs of a working pool filter. Learn a simple weekly check and the red flags.",
    category,
    cover: "pebble",
    relatedServiceSlug: "filter-cleaning",
    summary: "Three signs tell you most of what you need: the water, the pressure and the flow.",
    quickAnswer:
      "A working filter gives you clear water, a pressure reading close to its clean starting point, and steady flow at the return jets. One sign alone is not enough: a gauge can look normal while a torn part lets dirt through. Check all three at the same pump speed once a week and write the numbers down.",
    sections: [
      {
        heading: "The Three Signs to Look For",
        paragraphs: ["You can check these in a couple of minutes without opening anything."],
        subsections: [
          { heading: "Clear water", paragraphs: ["You should see the floor clearly at the deepest point. Water that stays dull with balanced chemistry suggests filtration or circulation needs attention."] },
          { heading: "Steady pressure", paragraphs: ["Pressure should rise slowly as the filter collects dirt, then drop back after a cleaning. A reading that never moves is as suspicious as one that shoots up."] },
          { heading: "Good flow", paragraphs: ["Hold your hand near a return jet. You should feel an even push, similar to last week at the same pump speed."] },
        ],
      },
      {
        heading: "Red Flags and What They Suggest",
        paragraphs: ["Use these as clues and not as a final diagnosis."],
        bullets: [
          "Dirt or white powder returning to the pool: a torn cartridge or grid, or a part out of place.",
          "High pressure and weak flow: a loaded filter or something blocking the way out.",
          "Low pressure and weak flow: the pump is not getting enough water.",
          "Pressure back up within days of a cleaning: worn or clogged media, or a pool with active algae.",
          "Normal pressure but cloudy water: check the water balance and the pump schedule as well.",
        ],
      },
      {
        heading: "Do Some Filters Clean Better Than Others?",
        paragraphs: [
          "They trap different sizes of particles. EPA's pool guide lists about 5 microns for DE filters, about 10 for cartridges, and 20 to 40 for sand. A micron is one millionth of a meter.",
          "In one controlled test, filters coated with DE or a similar powder removed more than 99% of Cryptosporidium, a very small parasite. Sand and cartridge filters removed 36% or less. That does not mean a cartridge filter fails to clean your pool. It means no filter replaces proper chlorine and healthy swimming habits.",
        ],
      },
      {
        heading: "A Simple Weekly Routine",
        paragraphs: ["A short record makes changes easy to spot."],
        bullets: [
          "Write down the pressure, the pump speed and the date.",
          "Empty the skimmer basket.",
          "Look at the deepest point and note how clear it is.",
          "Plan a cleaning when pressure reaches the rise listed in your manual, often around 8 to 10 PSI above clean.",
        ],
      },
      {
        heading: "When to Call a Professional",
        paragraphs: [
          [
            "Call if debris returns to the pool, pressure behaves strangely, or the water stays dull after a cleaning. Our ",
            LINK.filterCleaning("filter cleaning"),
            " includes a look at the internal parts, which is where many hidden problems show up. For care by filter type, see our ",
            LINK.filterGuide("DE vs. cartridge guide"),
            ".",
          ],
        ],
      },
    ],
    faqs: [
      { q: "Does clear water mean the filter is fine?", a: "It is a good sign, but not proof. Pressure and flow can change before the water does." },
      { q: "Can a filter clean the water without chlorine?", a: "No. A filter traps particles. It does not disinfect, so you still need the right chlorine and pH." },
    ],
    sources: [SRC.pentairFilter, SRC.haywardDe, SRC.waterSense, SRC.filterStudy],
  }),

  questionGuide({
    slug: "how-long-does-pool-equipment-last",
    title: "How Long Does Pool Equipment Last?",
    metaDescription:
      "See published average lifetimes for pool pumps, heaters and filter parts, what shortens them, and how to decide between repair and replacement.",
    category,
    cover: "waterfall",
    relatedServiceSlug: "pool-repair",
    summary: "Published averages are useful for planning, but your water, hours of use and maintenance decide the real number.",
    quickAnswer:
      "For planning, U.S. Department of Energy studies use averages of roughly 4 to 7 years for pool pumps, depending on the type, and about 11 years for pool heaters. EPA lists 2 to 4 years for filter cartridges and 2 to 3 for DE grids. These are averages, not guarantees. Well-kept equipment can last longer, and poor water balance can end it much sooner.",
    sections: [
      {
        heading: "Published Averages at a Glance",
        paragraphs: ["These figures come from federal documents. Some rely on information from the pool industry."],
        bullets: [
          "Pool pumps: about 4 to 7 years, depending on the class of pump (Department of Energy, 2017).",
          "Gas and heat pump pool heaters: about 11 years (Department of Energy, 2023).",
          "Filter cartridges: 2 to 4 years (EPA WaterSense).",
          "DE filter grids: 2 to 3 years (EPA WaterSense).",
          "Sand in a sand filter: 3 to 6 years (EPA WaterSense).",
        ],
      },
      {
        heading: "What About Salt Cells?",
        paragraphs: [
          [
            "We have not found an independent average for salt cells. Life depends on hours of use, settings and scale, so check the operating hours if your system shows them. Our ",
            LINK.saltGuide("saltwater pool guide"),
            " explains how to care for one.",
          ],
        ],
      },
      {
        heading: "What Shortens Equipment Life?",
        paragraphs: ["Most of these are within your control."],
        bullets: [
          "Water out of balance. Low pH can corrode metal and heater parts, while high pH and hardness leave scale.",
          "A pump running with a full basket, low water or air in the line.",
          "Letting filter pressure stay high for weeks.",
          "Freezing water trapped inside equipment.",
          "Flooding or poor ventilation around motors and electronics.",
        ],
      },
      {
        heading: "Repair or Replace?",
        paragraphs: [
          "Age alone is not a reason to replace something that works. It becomes useful when a repair is already on the table. Ask these questions:",
        ],
        bullets: [
          "Is the part still available, and is the equipment under warranty?",
          "Is this the first failure or one of several?",
          "Did something else cause it, such as an air leak or bad water balance? If so, a new unit will suffer the same way.",
          "Is the repair a small part, or most of the machine?",
        ],
      },
      {
        heading: "How to Get More Years Out of It",
        paragraphs: [
          "Keep pH and chlorine in range, empty the baskets weekly, clean the filter when the pressure calls for it, and follow the service schedule in each manual. Keep the installation dates and manuals together, because warranties often ask for them.",
        ],
      },
      {
        heading: "When to Call a Professional",
        paragraphs: [
          [
            "Call when something leaks, trips the breaker, gets louder or stops keeping up. We diagnose the cause first and explain the options through our ",
            LINK.repair("pool repair service"),
            ". If it is the pump, our ",
            LINK.pumpGuide("repair or replace guide"),
            " goes deeper.",
          ],
        ],
      },
    ],
    faqs: [
      { q: "Should I replace all my equipment at the same time?", a: "Usually not. Each piece ages differently. It can make sense to plan pieces together when they must work as a system, such as a new pump with an older controller." },
      { q: "Does running the pump less make it last longer?", a: "Fewer hours can mean less wear, but the pool still needs enough circulation and filtration. Do not cut run time so far that the water suffers." },
    ],
    sources: [SRC.doePumps, SRC.doeHeaters, SRC.waterSense],
  }),

  questionGuide({
    slug: "how-to-maintain-a-pool-heater",
    title: "How Do I Maintain a Pool Heater?",
    metaDescription:
      "Pool heater care for homeowners: water balance, clear airflow, yearly service and freeze steps, plus the warning signs that mean shut it off.",
    category,
    cover: "raisedSpa",
    relatedServiceSlug: "pool-repair",
    summary: "Balanced water, clear airflow and a yearly visit from a qualified technician do most of the work.",
    quickAnswer:
      "Keep the water balanced, keep the area around the heater clear, and have it inspected once a year by a qualified technician. Pentair's MasterTemp 125 manual gives 7.4 to 7.6 as the ideal pH and says heat exchanger damage from unbalanced water is not covered by the warranty. Leave gas, burner and electrical work to a professional.",
    sections: [
      {
        heading: "When to Shut It Off and Call",
        paragraphs: ["Some signs should not wait for the next service visit."],
        bullets: [
          "You smell gas. Do not touch any switch or use a phone nearby. Leave the area and call the gas company from somewhere else.",
          "Any part of the heater has been under water. Pentair says not to use it until a technician has inspected it, which matters after a Houston flood.",
          "You hear water boiling inside, or the outlet pipe feels hot and not just slightly warm. There may not be enough water flowing.",
          "The vents show cracks, rust, stains or a loose connection.",
        ],
      },
      {
        heading: "Protect It with Balanced Water",
        paragraphs: [
          [
            "Every drop of heated water passes through a metal part called the heat exchanger. Water with low pH can corrode it. High pH can leave scale inside, which blocks flow. If your pH will not stay down, our guide on ",
            LINK.phGuide("why pH keeps rising"),
            " can help.",
          ],
          "Keep chlorine tablets out of the skimmer. When the pump stops, very strong chlorine can reach the heater and corrode it. Pentair's manual warns against this directly.",
        ],
      },
      {
        heading: "What You Can Do Through the Year",
        paragraphs: ["These tasks are safe because you are not opening the heater."],
        bullets: [
          "Keep leaves, plants, boxes and stored chemicals away from the unit. Chemical fumes can damage it.",
          "Look for leaks, rust, or nests around the vents.",
          "Keep the filter and baskets clean so water flows well.",
          "Test the carbon monoxide alarms in your home.",
          "Keep the manual where you can find it.",
        ],
      },
      {
        heading: "The Yearly Professional Visit",
        paragraphs: [
          "Pentair's manual calls for the heating system, including its vents, to be inspected and serviced every year by a trained technician. A good time in our area is early fall, before you need it.",
        ],
      },
      {
        heading: "What to Do Before a Freeze",
        paragraphs: [
          [
            "Water trapped in a heater can freeze and crack it, and that damage is not covered by the warranty in this manual. Instructions differ by model: some are shut down and drained, while others rely on freeze protection. Look yours up before winter, and see our ",
            LINK.freezeGuide("Houston freeze protection guide"),
            ".",
          ],
        ],
      },
      {
        heading: "When to Call a Professional",
        paragraphs: [
          [
            "Call if the heater will not start, shuts off by itself, shows an error or takes much longer than it used to. Our ",
            LINK.repair("repair team"),
            " can check the flow and controls and tell you what it needs.",
          ],
        ],
      },
    ],
    faqs: [
      { q: "Can I leave the heater on all winter?", a: "Check your manual. Pentair warns that running the MasterTemp 125 continuously with water below 68°F causes condensation that damages the heater and voids the warranty." },
      { q: "Does this apply to a heat pump?", a: "The basics do: balanced water, clear airflow and regular service. The details are different, so use the manual for your model." },
    ],
    sources: [SRC.masterTemp],
  }),
];
