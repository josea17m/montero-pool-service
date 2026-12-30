import { LINK, SRC, questionGuide } from "./shared";

const category = "Water Chemistry & Clarity" as const;

export const WATER_QUESTIONS = [
  questionGuide({
    slug: "cloudy-pool-water-chlorine-looks-right",
    title: "Why Is My Pool Cloudy When Chlorine Looks Right?",
    metaDescription:
      "Pool cloudy but chlorine tests fine? Check pH, circulation, the filter, recent chemicals and early algae, and learn when cloudy water means no swimming.",
    category,
    cover: "ripples",
    relatedServiceSlug: "pool-maintenance",
    summary: "Chlorine is only one part of clear water. Here is what else to check, and when cloudy water is a safety problem.",
    quickAnswer:
      "A normal chlorine reading does not rule out cloudy water. The usual suspects are high pH, a dirty filter or weak circulation, chemicals that have not dissolved, scale-forming minerals, or algae that is just starting. If you cannot clearly see the bottom at the deepest point, keep everyone out until the water clears.",
    sections: [
      {
        heading: "Check Safety First",
        paragraphs: [
          "Cloudy water can hide a swimmer in trouble. Health departments tell pool operators to close the pool when the water is cloudy or the bottom is not visible, and the same rule makes sense at home. Look at the deepest point from the deck. If you cannot make out the floor clearly, nobody swims.",
        ],
      },
      {
        heading: "What Makes Water Cloudy When Chlorine Is Fine?",
        paragraphs: ["Each cause leaves a slightly different clue. More than one can be happening at once."],
        subsections: [
          {
            heading: "High pH or alkalinity",
            paragraphs: [
              [
                "As pH climbs, chlorine works less well and minerals come out of the water more easily. You can have a good chlorine number and still have water that is not being treated properly. Clue: your pH test reads above 7.8. Our guide on ",
                LINK.phGuide("why pool pH keeps rising"),
                " covers the reasons.",
              ],
            ],
          },
          {
            heading: "A dirty filter or weak circulation",
            paragraphs: [
              "Fine particles stay in the water when the filter is loaded or the pump is not moving enough water. Clue: the return jets feel weaker than usual, or the filter gauge reads well above its clean pressure.",
            ],
          },
          {
            heading: "Something you just added",
            paragraphs: [
              "Granular products that have not dissolved can cloud the water. So can an alkaline product poured in one spot, which can make minerals drop out of the water there. Clue: the haze appeared soon after a treatment.",
            ],
          },
          {
            heading: "Air in the system",
            paragraphs: [
              "Tiny bubbles can look like haze. Clue: you see bubbles at the return jets, and a glass of pool water clears after it sits for a few minutes.",
            ],
          },
          {
            heading: "Early algae",
            paragraphs: ["Algae can dull the water before you see any green. Clue: walls or steps feel slippery, or chlorine keeps dropping faster than normal."],
          },
        ],
      },
      {
        heading: "What You Can Check Today",
        paragraphs: ["Work through these in order before buying a clarifier. Change one thing at a time so you know what helped."],
        bullets: [
          "Test free chlorine and pH together, with fresh reagents. CDC recommends pH 7.0 to 7.8 and at least 1 ppm of free chlorine, or at least 2 ppm if the pool uses stabilizer.",
          "Empty the skimmer baskets and check that the water level reaches the skimmer opening.",
          "Compare the filter pressure with the reading from right after its last cleaning.",
          "Write down what was added in the last two days, and how much.",
        ],
      },
      {
        heading: "When to Call a Professional",
        paragraphs: [
          [
            "Get help if the bottom is still hard to see, the haze returns after each treatment, or the filter pressure climbs back quickly after a cleaning. We test the water and check the equipment together during ",
            LINK.maintenance("weekly pool maintenance"),
            ", because cloudy water often involves both.",
          ],
        ],
      },
    ],
    faqs: [
      { q: "Can I swim in slightly cloudy water if chlorine is normal?", a: "Not if you cannot clearly see the bottom at the deepest point. Visibility is a safety check on its own, separate from the chlorine reading." },
      { q: "Should I run the pump longer when the pool is cloudy?", a: "More circulation usually helps while you find the cause. One county health department advises running the filter around the clock until the water clears. Clean the filter first if its pressure is high." },
    ],
    sources: [SRC.pwtag, SRC.multnomah, SRC.minnesota, SRC.cdcHome],
  }),

  questionGuide({
    slug: "why-does-pool-algae-keep-coming-back",
    title: "Why Does Algae Keep Coming Back in My Pool?",
    metaDescription:
      "Pool algae returning after every treatment? Learn why it comes back, which gaps to check in chlorine, circulation and brushing, and when to get help.",
    category,
    cover: "greenFenced",
    relatedServiceSlug: "pool-restore",
    summary: "If algae returns after each treatment, the treatment is not the whole answer. Look for the gap that lets it restart.",
    quickAnswer:
      "Algae usually comes back because chlorine drops too low between checks, water does not move well in some areas, or some growth stayed behind on walls, steps or in the filter. A single treatment can clear the water without fixing those gaps. Steady chlorine is the first line of defense, and an algaecide is a supplement.",
    sections: [
      {
        heading: "Why One Treatment Is Often Not Enough",
        paragraphs: [
          "Clear water and an algae-free pool are not the same thing. By the time you can see algae, there is already a large amount of it in the water. If a little survives in a shaded corner, behind a ladder or inside a loaded filter, it can grow again as soon as chlorine falls.",
        ],
      },
      {
        heading: "The Gaps That Let Algae Return",
        paragraphs: ["These are the places to look when the same problem keeps repeating."],
        subsections: [
          {
            heading: "Chlorine that swings up and down",
            paragraphs: [
              "Sun, heavy swimming, leaves and dirt all use up chlorine. A pool that is high on Saturday and near zero by Thursday has several days without protection. Clue: algae appears toward the end of the week, or after a trip.",
            ],
          },
          {
            heading: "Stabilizer that is too high",
            paragraphs: [
              "Stabilizer, also called cyanuric acid, protects chlorine from the sun but also slows it down. Tablets and some granular products add more stabilizer every time you use them. Clue: chlorine tests normal, yet algae still grows.",
            ],
          },
          {
            heading: "Areas with little movement",
            paragraphs: ["Steps, benches, corners and the area behind ladders get less flow. Clue: algae always starts in the same place."],
          },
          {
            heading: "The wrong product for the algae",
            paragraphs: [
              "Not every algaecide works on every type of algae. A laboratory comparison of five products found clear differences between species. Clue: a product helped once and did nothing the next time.",
            ],
          },
        ],
      },
      {
        heading: "How to Break the Cycle",
        paragraphs: ["The goal is to remove what is there and then avoid the next low point."],
        bullets: [
          "Test chlorine and pH often enough to catch a drop. CDC advises home pool owners to test at least twice a day.",
          "Ask for a stabilizer test if algae grows while chlorine looks normal.",
          "Brush the problem areas, including steps and corners, so growth is loosened from the surface.",
          "Clean the filter after an algae treatment, since it has been collecting what you removed.",
          "Read the product label and confirm it lists the kind of algae you have.",
        ],
      },
      {
        heading: "What About Phosphate Removers?",
        paragraphs: [
          "Phosphates are a nutrient for algae, so removers are often sold as prevention. We did not find independent studies in residential pools showing that they keep algae away on their own. We would fix chlorine, circulation and filtration first.",
        ],
      },
      {
        heading: "When to Call a Professional",
        paragraphs: [
          [
            "Call if the pool turns green again soon after treatment, or if you cannot see the bottom. Our ",
            LINK.restore("green-to-clean service"),
            " treats the water and looks for the reason it happened. If it began after a storm, start with our ",
            LINK.greenGuide("storm recovery guide"),
            ".",
          ],
        ],
      },
    ],
    faqs: [
      { q: "Is algaecide enough to prevent algae?", a: "No. Consistent chlorine is the main defense. Algaecide can support it when the label matches the algae you have." },
      { q: "Does green water always mean algae?", a: "No. Copper or iron in the water can also give it a green tint. If the water is green but clear, test for metals before adding more products." },
    ],
    sources: [SRC.multnomah, SRC.algaecides, SRC.nsw, SRC.cdcHome],
  }),

  questionGuide({
    slug: "does-the-sun-destroy-pool-chlorine",
    title: "Does the Sun Destroy Pool Chlorine?",
    metaDescription:
      "Yes. Strong sun can remove about a third of unprotected chlorine in an hour. See how stabilizer helps, why too much backfires, and what to test.",
    category,
    cover: "openSky",
    relatedServiceSlug: "pool-maintenance",
    summary: "Sunlight breaks down unprotected chlorine quickly. Stabilizer slows the loss, but more is not better.",
    quickAnswer:
      "Yes. In an outdoor pool without stabilizer, strong sun can destroy about 35% of the free chlorine in one hour. With around 30 ppm of stabilizer (cyanuric acid), the loss falls to about 3%. Going much higher adds little protection and makes chlorine slower to kill germs, so stabilizer has to be tested, not guessed.",
    sections: [
      {
        heading: "What Sunlight Does to Chlorine",
        paragraphs: [
          "Ultraviolet light breaks free chlorine apart, and what remains no longer sanitizes the water. That is why a pool can test fine in the morning and read low by late afternoon, even if nobody swam.",
          "It only affects outdoor water. Glass and most plastics block that light, so an indoor pool does not lose chlorine this way.",
        ],
      },
      {
        heading: "How Stabilizer Changes the Numbers",
        paragraphs: ["NSW Health, a public health agency in Australia, publishes these estimates for one hour of strong sun:"],
        bullets: [
          "No stabilizer: about 35% of the chlorine is lost.",
          "10 ppm of stabilizer: about 12% is lost.",
          "20 ppm: about 5% is lost.",
          "30 ppm: about 3% is lost.",
          "40 ppm: about 2% is lost, with little benefit beyond that.",
        ],
      },
      {
        heading: "Why More Stabilizer Is Not Better",
        paragraphs: [
          "Stabilizer holds on to chlorine. That protects it from the sun, but it also slows it down as a disinfectant. For that reason CDC recommends at least 2 ppm of free chlorine in pools that use stabilizer, compared with at least 1 ppm in pools that do not.",
          "The level also creeps up. Dichlor and trichlor, the chemicals in many tablets and some granular products, contain stabilizer. Chlorine gets used up, but the stabilizer stays behind. Splash-out, backwashing and replacing water are what bring it down.",
        ],
      },
      {
        heading: "What You Can Do",
        paragraphs: ["A few habits make sun loss easier to manage."],
        bullets: [
          "Test at different times. A morning and a late-afternoon reading show how much your pool loses in a day.",
          "Find out your stabilizer level before adding any, and check it again during the season if you use tablets.",
          "Read product labels. The words dichlor, trichlor or cyanuric acid mean the product adds stabilizer.",
          "Do not add stabilizer to a hot tub. CDC recommends against it.",
        ],
      },
      {
        heading: "When to Call a Professional",
        paragraphs: [
          [
            "If chlorine disappears every day, or tests normal while the water still turns dull, the stabilizer level is worth checking. We test and adjust the full balance on our ",
            LINK.maintenance("weekly maintenance visits"),
            ". Saltwater pools lose chlorine to the sun too, as we explain in our ",
            LINK.saltGuide("saltwater and chlorine comparison"),
            ".",
          ],
        ],
      },
    ],
    faqs: [
      { q: "Should I add chlorine in the evening?", a: "Adding it after the strongest sun gives it more time to work before ultraviolet light starts breaking it down. Always follow the product label for how and when to add it." },
      { q: "How do I lower stabilizer?", a: "Replacing part of the water is the usual way, because stabilizer does not burn off like chlorine. Ask a professional first, since lowering the water level carries risks and cities have rules about where the water can go." },
    ],
    sources: [SRC.nsw, SRC.cdcHome, SRC.cyaStudy],
  }),

  questionGuide({
    slug: "best-way-to-test-pool-water",
    title: "What Is the Best Way to Test Pool Water?",
    metaDescription:
      "CDC says a DPD test kit is more accurate than strips. Learn what to test, how often, common mistakes and why a zero reading can be wrong.",
    category,
    cover: "shallow",
    relatedServiceSlug: "pool-maintenance",
    summary: "A DPD kit gives the most reliable home reading. How you take and store the test matters too.",
    quickAnswer:
      "For home testing, CDC recommends a DPD test kit for chlorine and pH because it is more accurate than test strips. Strips are still useful for a quick check. Test at least twice a day, more often when many people swim, and follow the instructions that come with your kit.",
    sections: [
      {
        heading: "DPD Kits vs. Test Strips",
        paragraphs: [
          "A DPD kit uses liquid drops, powder or tablets that turn a water sample pink. You match the color, or a digital reader does it for you. Strips change color after a quick dip and are faster, but less precise.",
          "Any test you will actually do is better than one that stays in the drawer. A sensible mix is a strip for a quick look and a DPD kit before you adjust anything.",
        ],
      },
      {
        heading: "What to Test, and the Ranges to Know",
        paragraphs: ["Free chlorine and pH come first, because they protect swimmers day to day. CDC recommends:"],
        bullets: [
          "Free chlorine: at least 1 ppm in pools, or at least 2 ppm if you use stabilizer or products that contain it.",
          "Hot tubs: at least 3 ppm of free chlorine.",
          "pH: between 7.0 and 7.8.",
          "Total alkalinity, calcium hardness and stabilizer change more slowly. Check them during the season and whenever something looks off.",
        ],
      },
      {
        heading: "Common Testing Mistakes",
        paragraphs: ["Many confusing results come from the sample or the reagents and not from the pool."],
        bullets: [
          "Sampling next to a return jet or right after adding a product. Take the water from a spot that represents the whole pool, as your kit describes.",
          "Using old reagents. One county health department suggests replacing them at the start of every year.",
          "Leaving the kit in a hot garage or in the sun. Store it as the package says.",
          "Reading the color late, or in poor light.",
        ],
      },
      {
        heading: "When a Zero Reading Is Wrong",
        paragraphs: [
          "Chlorine above 10 ppm can bleach the test, so it shows low or even zero. A brief flash of color that disappears is a clue. Do not add more chlorine until you have checked again. Your kit's instructions may explain how to dilute the sample.",
        ],
      },
      {
        heading: "When to Call a Professional",
        paragraphs: [
          [
            "If two tests disagree, or the numbers look right and the water does not, a second reading helps. We test the water at every ",
            LINK.maintenance("maintenance visit"),
            ", and our guide on ",
            LINK.phGuide("rising pool pH"),
            " can help if that is the number that keeps moving.",
          ],
        ],
      },
    ],
    faqs: [
      { q: "Does weekly pool service replace my own testing?", a: "No. A weekly visit balances the water and catches problems, but chlorine and pH keep changing between visits. CDC places regular testing with the pool owner." },
      { q: "Which brand of test kit is best?", a: "We have not found independent evidence that one brand is best. Look for a DPD test for chlorine, check the expiration date and follow the instructions." },
    ],
    sources: [SRC.cdcHome, SRC.multnomah],
  }),

  questionGuide({
    slug: "why-do-my-eyes-burn-after-swimming",
    title: "Why Do My Eyes Burn After Swimming?",
    metaDescription:
      "Burning eyes after a swim often come from chloramines or pH that is off, not just too much chlorine. See what to test and how to prevent it.",
    category,
    cover: "darkBlue",
    relatedServiceSlug: "pool-maintenance",
    summary: "Red, stinging eyes usually point to chloramines or unbalanced pH. Here is what to check before anyone swims again.",
    quickAnswer:
      "The most common reason is chloramines, irritants that form when chlorine combines with sweat, urine, dirt and body products. Water with pH out of range can also sting. Chlorine itself may play a part. Test free chlorine and pH before anyone swims again, and see a doctor if pain, redness or vision changes do not go away.",
    sections: [
      {
        heading: "What Are Chloramines?",
        paragraphs: [
          "Chlorine does its job by reacting with what it finds in the water. When it reacts with sweat, urine, skin cells, deodorant or makeup, it forms chloramines. They irritate eyes and skin, and they leave less chlorine available to kill germs.",
          "They also cause the sharp smell many people call chlorine. A strong smell around a pool often means the water needs attention and not that it is extra clean.",
        ],
      },
      {
        heading: "Other Things That Can Sting",
        paragraphs: ["Chloramines are common, but they are not the only possibility."],
        bullets: [
          ["pH that is too low or too high. CDC recommends 7.0 to 7.8 for pools, partly for swimmer comfort. See ", LINK.phGuide("why pool pH keeps rising"), "."],
          "Swimming too soon after a chemical was added.",
          "Chlorine itself. In a small study of 10 volunteers, rinsing the eyes with lightly chlorinated water affected the cells on the surface of the eye. The authors suggested wearing goggles.",
        ],
      },
      {
        heading: "What You Can Check",
        paragraphs: ["If more than one swimmer complains, treat it as a water problem and pause swimming until you have tested."],
        bullets: [
          "Test free chlorine and pH. If your kit reads total chlorine too, the difference between total and free chlorine shows the combined chlorine, or chloramines.",
          "Think back to what was added that day, and check the label for the waiting time.",
          "Notice whether there is a strong smell around the water.",
        ],
      },
      {
        heading: "How to Prevent It",
        paragraphs: ["Less sweat, dirt and urine in the water means fewer chloramines. These steps come from CDC:"],
        bullets: [
          "Rinse off for one minute before getting in.",
          "Take children on bathroom breaks every hour, and change diapers away from the pool.",
          "Nobody swims while sick with diarrhea.",
          "Wear goggles if your eyes are sensitive.",
        ],
      },
      {
        heading: "When to Get Help",
        paragraphs: [
          [
            "For your eyes, contact a doctor if symptoms are strong or do not pass. For the water, call us if the smell or irritation returns after you adjust it. We check chlorine, pH and the rest of the balance as part of ",
            LINK.maintenance("regular pool service"),
            ".",
          ],
        ],
      },
    ],
    faqs: [
      { q: "Do saltwater pools avoid this problem?", a: "Not completely. A saltwater pool still makes and uses chlorine, so chloramines can form there too." },
      { q: "Does a strong chlorine smell mean the pool is clean?", a: "No. CDC explains that the smell is probably chloramines, which form when chlorine mixes with sweat, dirt and urine." },
    ],
    sources: [SRC.cdcEyes, SRC.cdcHome, SRC.cornea, SRC.multnomah],
  }),

  questionGuide({
    slug: "green-mustard-or-black-pool-algae",
    title: "Green, Mustard or Black Algae: Which One Is in My Pool?",
    metaDescription:
      "Compare green, mustard and black pool algae by look, feel and location. See why color alone can mislead and what to do before buying an algaecide.",
    category,
    cover: "greenScreened",
    relatedServiceSlug: "pool-restore",
    summary: "Color, texture and location give good clues about pool algae, but color alone can fool you.",
    quickAnswer:
      "Green algae often tints the water or coats the walls. Mustard algae looks like yellow-brown dust, often in shade, and tolerates chlorine better. Black algae forms dark spots that grip the surface and resist brushing. Color alone is not proof, because metals, stains, pollen and dirt can look similar.",
    sections: [
      {
        heading: "How to Tell Them Apart",
        paragraphs: ["Look at where it is, how it feels and what happens when you brush it."],
        subsections: [
          {
            heading: "Green algae",
            paragraphs: ["It may float and turn the water green, or leave a slippery film on walls and steps. It usually brushes off easily, which clouds the water around the brush."],
          },
          {
            heading: "Mustard algae",
            paragraphs: ["It looks like sand or pollen resting on the wall or floor, often on the shaded side. It lifts with a light brush and settles again later. One county health department describes it as resistant to chlorine."],
          },
          {
            heading: "Black algae",
            paragraphs: [
              "It shows up as separate dark spots, usually on plaster or in grout, and feels raised. It is mostly not true algae. A 2025 study of 15 pools in Mallorca, Spain, found that these patches were dominated by cyanobacteria living in a protective layer called a biofilm. That layer helps explain why they are so hard to remove.",
            ],
          },
        ],
      },
      {
        heading: "What Else Could It Be?",
        paragraphs: ["Before treating, rule out the lookalikes."],
        bullets: [
          "Green but clear water can be copper or iron.",
          "Brown, blue or black marks that never change can be metal stains.",
          "Yellow dust in spring may be pollen. It usually floats before it sinks.",
          "Tan marks shaped like a leaf are usually leaf stains.",
        ],
      },
      {
        heading: "What You Can Do First",
        paragraphs: ["Good information saves you from buying the wrong product."],
        bullets: [
          "Take a clear photo in daylight, and note where it grows.",
          "Test free chlorine, pH and stabilizer.",
          "Brush one small area and see whether it clouds, resettles or stays put.",
          "Match the product label to the type you have. Laboratory work shows that algaecides do not all control the same species.",
        ],
      },
      {
        heading: "When to Call a Professional",
        paragraphs: [
          [
            "Dark spots that return, or water you cannot see through, are good reasons to call. We can look at it in person and explain the options through our ",
            LINK.restore("pool restore service"),
            ". For a pool that turned green after heavy rain, see the ",
            LINK.greenGuide("storm recovery guide"),
            ".",
          ],
        ],
      },
    ],
    faqs: [
      { q: "Can I swim with algae in the pool?", a: "It is better to wait. Algae is a sign that chlorine has not been keeping up, surfaces can be slippery, and cloudy water can hide the bottom." },
      { q: "Will regular chlorine kill black algae?", a: "It is difficult, because the growth sits inside a protective layer attached to the surface. It usually takes physical removal together with the right treatment." },
    ],
    sources: [SRC.blackAlgae, SRC.multnomah, SRC.algaecides],
  }),

  questionGuide({
    slug: "when-can-i-swim-after-adding-chlorine",
    title: "When Can I Swim After Adding Chlorine?",
    metaDescription:
      "Do not go by hours alone. Check the product label, then test: see the chlorine range one EPA-registered label requires before swimming again.",
    category,
    cover: "raisedSpa",
    relatedServiceSlug: "pool-maintenance",
    summary: "The safe answer comes from the product label and a water test, not from a fixed number of hours.",
    quickAnswer:
      "Swim again when the label of the product you used says you can and a test confirms it. One EPA-registered chlorine label we reviewed says not to enter until free chlorine is between 1 and 4 ppm. There is no waiting time that works for every pool, because dose, sun, water movement and pool size all change it.",
    sections: [
      {
        heading: "Why There Is No Fixed Number of Hours",
        paragraphs: [
          "Two pools treated with the same product can be ready at very different times. A small dose in a sunny pool with the pump running drops quickly. A heavy treatment at night, in a pool with a lot of stabilizer, can stay high well into the next day.",
          "That is why a test tells you more than a clock.",
        ],
      },
      {
        heading: "How to Decide, Step by Step",
        paragraphs: ["Use this order each time you add chlorine."],
        bullets: [
          "Read the label for its re-entry instructions. The label for the exact product you used always comes first.",
          "Let the pump run so the chlorine mixes through the whole pool.",
          "Test free chlorine and pH. CDC recommends pH 7.0 to 7.8 and at least 1 ppm of free chlorine, or at least 2 ppm with stabilizer.",
          "Confirm that you can clearly see the bottom at the deepest point.",
          "If the reading is still above the label's limit, wait and test again.",
        ],
      },
      {
        heading: "Watch for a False Zero",
        paragraphs: [
          "Right after a heavy treatment, a test can read low or zero because chlorine above 10 ppm bleaches the color. If you just added chlorine and the test shows none, do not assume it is safe and do not add more. Wait, then test again following your kit's instructions.",
        ],
      },
      {
        heading: "What About Acid and Other Products?",
        paragraphs: [
          "Do not use chlorine rules for other chemicals. Acid, algaecides, clarifiers and shock products each have their own instructions. Add them one at a time as the label directs, and never mix pool chemicals together.",
        ],
      },
      {
        heading: "When to Call a Professional",
        paragraphs: [
          [
            "Ask for help if chlorine stays high for days, will not hold at all, or you are not sure what was added. A green pool that needs heavy treatment is a job for our ",
            LINK.restore("pool restore service"),
            ". If you would rather not handle chemicals, our ",
            LINK.plans("service plans"),
            " include water testing and balancing.",
          ],
        ],
      },
    ],
    faqs: [
      { q: "Can I swim right after my pool service visit?", a: "Ask your technician what was added that day. The answer depends on the product and the reading, so check the visit report or test the water before getting in." },
      { q: "Is it safe if I cannot smell chlorine?", a: "Smell is not a reliable test. Clean, well-treated water often has little odor. Use a test kit." },
    ],
    sources: [SRC.hthLabel, SRC.cdcHome],
  }),
];
