const SYMPTOMS = {
  yellow: "Yellow leaves",
  wilt: "Wilting or drooping",
  spots: "Brown spots",
  tips: "Brown leaf tips",
  slow: "Poor growth",
  drop: "Leaves dropping",
  white: "White powder on leaves",
  bugs: "Tiny insects or sticky leaves",
  leggy: "Long, stretched stems",
  pale: "Pale or faded leaves",
  curl: "Curling leaves",
  mushy: "Mushy stem or black roots",
  holes: "Holes or chewed leaves",
  flowerdrop: "Flowers falling off, no fruit",
  fruitspot: "Dark or sunken spot on fruit",
  purple: "Purple or darkened leaves",
  bleached: "Bleached, papery or dead patches",
  middaywilt: "Droops in the hot afternoon, recovers by evening",
  smell: "Foul or sour smell",
  slime: "Slimy or brown sprouts",
  dry: "Dry or shriveled sprouts",
};

/** Care questions. Each answer is stored by option `value`; `water`, `sun` and `soil` are the keys used in RULES. */
const CARE_QUESTIONS = {
  water: {
    question: "How often do you water?",
    options: [
      { value: "high", label: "Almost daily" },
      { value: "normal", label: "Every 2–3 days to weekly" },
      { value: "low", label: "Rarely (2+ weeks)" },
    ],
  },
  sun: {
    question: "How much sunlight does it get?",
    options: [
      { value: "low", label: "Shade, or under 6 hours of direct sun" },
      { value: "med", label: "About 6 hours of sun, or bright light" },
      { value: "high", label: "Strong, direct sun most of the day" },
    ],
  },
  soil: {
    question: "How does the soil feel?",
    options: [
      { value: "soggy", label: "Stays wet for days" },
      { value: "normal", label: "Dries in a few days" },
      { value: "dry", label: "Bone dry or cracked" },
    ],
  },
};

/**
 * "Doctor" questions from the research: they describe the problem itself.
 * Answers are stored together with the care answers. `short` is the wording used in result chips.
 */
const PROBLEM_QUESTIONS = {
  noticed: {
    question: "When did you first notice the problem?",
    options: [
      { value: "recent", label: "In the last few days", short: "Noticed recently" },
      { value: "weeks", label: "1–2 weeks ago", short: "Noticed 1–2 weeks ago" },
      { value: "long", label: "More than 2 weeks ago", short: "Noticed 2+ weeks ago" },
    ],
  },
  onset: {
    question: "Was the damage sudden or gradual?",
    options: [
      { value: "sudden", label: "Sudden (overnight or in 1–2 days)", short: "Sudden onset" },
      { value: "gradual", label: "Gradual (slowly getting worse)", short: "Gradual onset" },
    ],
  },
  age: {
    question: "How old is the plant?",
    options: [
      { value: "seedling", label: "Seedling (under 3 weeks)", short: "Seedling" },
      { value: "young", label: "Growing (3–8 weeks)", short: "Growing plant" },
      { value: "mature", label: "Mature (over 8 weeks)", short: "Mature plant" },
    ],
  },
  spread: {
    question: "How much of the plant is affected?",
    options: [
      { value: "low", label: "Less than a quarter", short: "Under 25% affected" },
      { value: "mid", label: "About a quarter to half", short: "25–50% affected" },
      { value: "high", label: "More than half", short: "Over half affected" },
    ],
  },
  severity: {
    question: "How severe is the damage?",
    options: [
      { value: "mild", label: "Mild: small marks, still looks healthy", short: "Mild damage" },
      { value: "moderate", label: "Moderate: clearly unhealthy", short: "Moderate damage" },
      { value: "severe", label: "Severe: wilting badly or dying", short: "Severe damage" },
    ],
  },
};

/** Sprouts are rinsed and drained instead of watered, and don't need sunlight. */
const SPROUT_CARE = {
  water: {
    question: "How often do you rinse them?",
    options: [
      { value: "high", label: "More than 3 times a day", short: "Rinsed very often" },
      { value: "normal", label: "2–3 times a day", short: "Rinsed 2–3 times a day" },
      { value: "low", label: "Once a day or less", short: "Rinsed rarely" },
    ],
  },
  soil: {
    question: "After rinsing, does the water drain out?",
    options: [
      { value: "soggy", label: "No, water stays in the jar or tray", short: "Water doesn’t drain" },
      { value: "normal", label: "Yes, it drains well", short: "Drains well" },
      { value: "dry", label: "They dry out between rinses", short: "Dries out between rinses" },
    ],
  },
};

/** Supported vegetables. The key doubles as the id of its icon in the SVG sprite (#v-<key>). */
const VEGETABLES = {
  // type / method / temp / harvest come from the group's research table.
  // Note: the research marks the best temperatures as "not yet confirmed".
  tomato: { name: "Tomato", altName: "Kamatis", type: "Fruiting", method: "Edible landscaping or container", temp: "22–28°C", harvest: "60–90 days from transplant" },
  chili: { name: "Chili", altName: "Sili", type: "Fruiting", method: "Edible landscaping or container", temp: "26–32°C", harvest: "75–100 days" },
  eggplant: { name: "Eggplant", altName: "Talong", type: "Vine", method: "Edible landscaping or container", temp: "25–30°C", harvest: "70–90 days from transplant" },
  okra: { name: "Okra", altName: "Lady’s finger", type: "Fruiting", method: "Edible landscaping or container", temp: "25–32°C", harvest: "55–65 days" },
  ampalaya: { name: "Bitter gourd", altName: "Ampalaya", type: "Vine", method: "Edible landscaping or container", temp: "25–32°C", harvest: "60–80 days from sowing" },
  sitaw: { name: "String beans", altName: "Sitaw", type: "Vine", method: "Edible landscaping or container, with a trellis or support", temp: "20–35°C", harvest: "60–70 days from planting" },
  pechay: { name: "Pechay", altName: "Pak choi", type: "Leafy", method: "Edible landscaping or container", temp: "20–30°C", harvest: "30–45 days" },
  kangkong: { name: "Kangkong", altName: "Water spinach", type: "Leafy", method: "Edible landscaping or container", temp: "25–32°C", harvest: "30–45 days from cuttings, 50–60 days from seed" },
  squash: { name: "Squash", altName: "Kalabasa", type: "Fruiting", method: "Edible landscaping or container, with a trellis", temp: "18–30°C", harvest: "80–90 days from seedling" },
  malunggay: { name: "Moringa", altName: "Malunggay", type: "Leafy", method: "Edible landscaping or container", temp: "25–32°C", harvest: "Leaves 6–8 months, pods 8–12 months from cutting" },
  sibuyas: { name: "Spring onion", altName: "Sibuyas", type: "Leafy / stem", method: "Edible landscaping or container", temp: "15–25°C", harvest: "4–6 months" },
  mungbean: { name: "Mung beans", altName: "Monggo", kind: "sprout", type: "Sprout", method: "Jar or tray sprouting", temp: "25–32°C", harvest: "2–3 days for sprouts, 60–75 days from dry seeds" },
};

/** Sprouts (jar / tray) have their own problems and questions. */
const isSprout = (veg) => !!veg && VEGETABLES[veg].kind === "sprout";

/** Vegetables in the nightshade family (shared by several rules). */
// LEGACY INFERENCE — disabled; Python engine.py is authoritative.
// const NIGHTSHADES = ["tomato", "chili", "eggplant"];

// /**
//  * Diagnosis rules.
//  *   name       Cause shown to the user
//  *   onlyFor    (optional) only applies to these vegetables
//  *   excludeFor (optional) never applies to these vegetables
//  *   required   (optional) a symptom that MUST be selected for the rule to match
//  *   symptoms   Symptoms that support this cause
//  *   factors    Care conditions that support this cause, e.g. { water: "high", soil: "soggy" }
//  *   tips       Advice shown to the user (also becomes the care checklist in My Garden)
//  */
// const RULES = [
//   {
//     name: "Overwatering",
//     excludeFor: ["kangkong"],
//     common: ["pechay", "sibuyas", "malunggay", "chili", "tomato"],
//     symptoms: ["yellow", "wilt", "drop"],
//     factors: { water: "high", soil: "soggy" },
//     tips: [
//       "Let the top 2–3 cm of soil dry before watering again.",
//       "Make sure the pot has drainage holes.",
//       "Empty any water left in the saucer.",
//     ],
//   },
//   {
//     name: "Underwatering",
//     common: ["pechay", "kangkong"],
//     symptoms: ["wilt", "tips", "curl"],
//     factors: { water: "low", soil: "dry" },
//     tips: [
//       "Water deeply until it drains out the bottom.",
//       "Set a simple watering schedule.",
//       "Add mulch to keep moisture in.",
//     ],
//   },
//   {
//     name: "Root rot",
//     excludeFor: ["kangkong"],
//     required: "mushy",
//     symptoms: ["mushy", "wilt", "yellow"],
//     factors: { soil: "soggy" },
//     tips: [
//       "Take the plant out and cut off black or mushy roots.",
//       "Repot in fresh, well-draining soil.",
//       "Water less until new growth appears.",
//     ],
//   },
//   {
//     name: "Not enough sunlight",
//     common: ["tomato", "chili", "eggplant", "sibuyas"],
//     symptoms: ["leggy", "pale", "slow"],
//     factors: { sun: "low" },
//     tips: [
//       "Move it to a spot with at least 6 hours of direct sun a day. Tomato, chili, eggplant and spring onion especially need it.",
//       "Rotate the pot weekly for even growth.",
//       "Trim stretched stems to encourage fuller growth.",
//     ],
//   },
//   {
//     name: "Sunburn (too much sun)",
//     symptoms: ["spots", "curl", "tips"],
//     factors: { sun: "high" },
//     tips: [
//       "Move it to bright, indirect light or give midday shade.",
//       "Water in the early morning.",
//       "Trim badly scorched leaves.",
//     ],
//   },
//   {
//     name: "Nutrient deficiency",
//     common: ["pechay", "kangkong", "sibuyas", "malunggay"],
//     natural: true,
//     symptoms: ["yellow", "slow", "pale"],
//     factors: {},
//     tips: [
//       "Feed with a natural fertilizer first: diluted fish amino acid, compost or vermicast. They are cheap and easy to find.",
//       "Leafy plants like pechay, kangkong and spring onion use up nitrogen fast, so feed them every 1–2 weeks.",
//       "Keep feeding on a schedule for 2–4 weeks. One feeding will not fix it.",
//     ],
//   },
//   {
//     name: "Fungal leaf spot",
//     symptoms: ["spots", "yellow"],
//     factors: { soil: "soggy" },
//     tips: [
//       "Remove and throw away affected leaves.",
//       "Water at the soil, not on the leaves.",
//       "Improve air flow around the plant.",
//     ],
//   },
//   {
//     name: "Powdery mildew",
//     required: "white",
//     symptoms: ["white"],
//     factors: {},
//     tips: [
//       "Remove badly affected leaves.",
//       "Spray with a mix of 1 tsp baking soda in 1 liter of water.",
//       "Give the plant more space and air.",
//     ],
//   },
//   {
//     name: "Pests (aphids or mealybugs)",
//     required: "bugs",
//     symptoms: ["bugs", "curl", "yellow"],
//     factors: {},
//     tips: [
//       "Wipe leaves with soapy water or rubbing alcohol on cotton.",
//       "Isolate the plant from others.",
//       "Check under the leaves every few days.",
//     ],
//   },
//   {
//     name: "Low humidity or fertilizer salts",
//     symptoms: ["tips", "curl"],
//     factors: {},
//     tips: [
//       "Mist or group plants together to raise humidity.",
//       "Flush the soil with plain water.",
//       "Use filtered or rested water if possible.",
//     ],
//   },
//   {
//     name: "Transplant shock or natural leaf drop",
//     symptoms: ["drop", "wilt"],
//     factors: { water: "normal", age: "seedling" },
//     tips: [
//       "Keep the plant in a stable spot.",
//       "Avoid moving or repotting it again for now.",
//       "Give it 1–2 weeks to adjust.",
//     ],
//   },
//   {
//     name: "Poor drainage or compacted soil",
//     excludeFor: ["kangkong"],
//     symptoms: ["slow", "yellow"],
//     factors: { soil: "soggy" },
//     tips: [
//       "Mix in perlite or coarse sand for better drainage.",
//       "Use a pot with drainage holes.",
//       "Loosen the top layer of soil gently.",
//     ],
//   },
//   {
//     name: "Blossom end rot",
//     onlyFor: NIGHTSHADES,
//     required: "fruitspot",
//     symptoms: ["fruitspot"],
//     factors: { water: "low", age: "mature" },
//     tips: [
//       "Water evenly. Don’t let the soil swing between dry and soaked.",
//       "Mulch with rice hay or dry leaves to hold moisture.",
//       "Add crushed eggshell or garden lime for calcium.",
//     ],
//   },
//   {
//     name: "Anthracnose (fruit rot)",
//     onlyFor: ["chili", "tomato"],
//     required: "fruitspot",
//     symptoms: ["fruitspot", "spots"],
//     factors: { soil: "soggy", age: "mature" },
//     tips: [
//       "Pick and throw away infected fruits.",
//       "Water at the base, not over the leaves.",
//       "Rotate crops and use clean seeds next season.",
//     ],
//   },
//   {
//     name: "Leaf curl virus",
//     onlyFor: ["tomato", "chili"],
//     symptoms: ["curl", "slow", "bugs"],
//     factors: {},
//     tips: [
//       "Remove and destroy badly curled plants so it doesn’t spread.",
//       "Control whiteflies and aphids, which carry the virus.",
//       "Start with clean, healthy seedlings next planting.",
//     ],
//   },
//   {
//     name: "Bacterial or fungal wilt (soil-borne)",
//     onlyFor: NIGHTSHADES,
//     common: NIGHTSHADES,
//     symptoms: ["wilt", "mushy"],
//     factors: { soil: "soggy", onset: "sudden" },
//     tips: [
//       "Pull out and discard wilted plants. Don’t compost them.",
//       "Don’t plant tomato, chili, or eggplant in that spot for 2–3 seasons.",
//       "Use raised beds with good drainage and resistant seedlings.",
//     ],
//   },
//   {
//     name: "Leaf-eating caterpillars or beetles",
//     required: "holes",
//     symptoms: ["holes"],
//     factors: {},
//     tips: [
//       "Check under leaves in the early morning or evening and hand-pick them.",
//       "Spray a mix of crushed garlic, chili, and soapy water.",
//       "Cover young pechay or kangkong with a fine net.",
//     ],
//   },
//   {
//     name: "Flower drop (heat or stress)",
//     onlyFor: ["tomato", "chili", "eggplant", "okra", "ampalaya", "sitaw", "squash"],
//     required: "flowerdrop",
//     symptoms: ["flowerdrop"],
//     factors: { age: "mature" },
//     tips: [
//       "Water steadily, especially in hot weather.",
//       "Avoid too much nitrogen fertilizer, which gives leaves but few fruits.",
//       "Give light shade during extreme heat.",
//     ],
//   },
//   {
//     name: "Dry soil (kangkong needs very wet soil)",
//     onlyFor: ["kangkong"],
//     symptoms: ["wilt", "tips", "curl"],
//     factors: { soil: "dry" },
//     tips: [
//       "Keep the soil soaked, or grow it in shallow standing water.",
//       "Water twice a day in hot weather.",
//       "Mulch to hold moisture.",
//     ],
//   },
//   {
//     name: "Fruit fly damage",
//     onlyFor: ["ampalaya", "squash"],
//     required: "fruitspot",
//     symptoms: ["fruitspot"],
//     factors: { age: "mature" },
//     tips: [
//       "Wrap young fruits in paper or cloth bags.",
//       "Pick and bury infested fruits. Don’t leave them on the ground.",
//       "Set up fruit fly traps near the plants.",
//     ],
//   },
//   {
//     name: "Bean rust",
//     onlyFor: ["sitaw"],
//     symptoms: ["spots"],
//     factors: {},
//     tips: [
//       "Remove badly spotted leaves.",
//       "Avoid watering over the leaves.",
//       "Space plants for good airflow and rotate crops.",
//     ],
//   },
//   {
//     name: "Eggplant fruit and shoot borer",
//     onlyFor: ["eggplant"],
//     symptoms: ["wilt", "holes", "fruitspot"],
//     factors: {},
//     tips: [
//       "Cut and destroy wilted shoots and bored fruits right away.",
//       "Harvest often so fruits don’t stay on the plant.",
//       "Use pheromone traps and clear old plant parts from the area.",
//     ],
//   },
//   {
//     name: "Early blight",
//     onlyFor: ["tomato", "eggplant"],
//     symptoms: ["spots", "yellow"],
//     factors: {},
//     tips: [
//       "Remove spotted lower leaves.",
//       "Mulch so soil doesn’t splash onto the leaves.",
//       "Water at the base and rotate crops each season.",
//     ],
//   },
//   {
//     name: "Phosphorus deficiency",
//     required: "purple",
//     symptoms: ["purple", "slow"],
//     factors: { onset: "gradual" },
//     common: ["tomato", "eggplant"],
//     natural: true,
//     tips: [
//       "Use natural fertilizers such as compost, well-rotted manure or diluted fish amino acid. Save chemical fertilizer as a last resort.",
//       "Mix compost or well-rotted manure into the soil and keep feeding every 1–2 weeks.",
//       "Avoid cold, soggy soil, which makes it harder for roots to take up phosphorus.",
//     ],
//   },
//   {
//     name: "Sudden cold stress",
//     required: "purple",
//     symptoms: ["purple"],
//     factors: { onset: "sudden" },
//     common: ["tomato", "eggplant"],
//     tempNote: true,
//     tips: [
//       "Move the plant to a warmer, more sheltered spot, especially at night.",
//       "Cover young plants on cold nights with cloth or a clear cover.",
//       "Wait for steady warm weather before transplanting or moving plants outdoors.",
//     ],
//   },
//   {
//     name: "Sunscald (moved into strong sun too fast)",
//     symptoms: ["bleached", "pale"],
//     factors: { sun: "high", onset: "sudden" },
//     common: ["eggplant", "okra"],
//     tips: [
//       "Move it to bright, indirect light or give shade during the hottest hours.",
//       "Bring it back into full sun slowly over 1–2 weeks so the leaves can adjust.",
//       "Leave the papery patches alone. They won’t recover, but new leaves will grow normally.",
//     ],
//   },
//   {
//     name: "Iron deficiency",
//     symptoms: ["pale", "bleached"],
//     factors: { onset: "gradual" },
//     common: ["eggplant", "okra"],
//     natural: true,
//     tips: [
//       "Check that the soil isn’t too alkaline, since iron is hard for roots to absorb then.",
//       "Mix compost or vermicast into the soil. They release iron and other micronutrients slowly.",
//       "Spray diluted fish amino acid on the leaves in the morning, every 1–2 weeks.",
//     ],
//   },
//   {
//     name: "Midday heat wilt",
//     required: "middaywilt",
//     symptoms: ["middaywilt", "wilt"],
//     factors: { sun: "high" },
//     common: ["eggplant", "okra", "ampalaya"],
//     tips: [
//       "Check the soil first. If it is still damp, don’t add more water. The plant is just saving moisture in the heat.",
//       "Water deeply in the early morning or evening, not at midday.",
//       "Give light shade with a net or cloth in the hottest hours, and mulch to keep the roots cool.",
//     ],
//   },
//   {
//     name: "Heat stress (above 35°C)",
//     symptoms: ["wilt", "curl", "tips"],
//     factors: { sun: "high" },
//     common: ["tomato", "chili", "pechay"],
//     tempNote: true,
//     tips: [
//       "Give shade cloth or partial shade from late morning to mid-afternoon.",
//       "Water early in the morning and again in the evening.",
//       "Mulch the soil to keep the roots cool and hold moisture.",
//     ],
//   },
//   {
//     name: "Stagnant moisture (water not draining)",
//     sprout: true,
//     symptoms: ["smell", "slime"],
//     factors: { water: "high", soil: "soggy" },
//     tips: [
//       "Throw these sprouts away. Fermenting, slimy sprouts can carry harmful bacteria, so don’t eat them.",
//       "Wash the jar or tray well before starting a new batch.",
//       "Next time, drain completely after every rinse. Tilt the jar upside down at an angle so no water pools.",
//     ],
//   },
//   {
//     name: "Sprouts drying out",
//     sprout: true,
//     symptoms: ["dry", "slow"],
//     factors: { water: "low", soil: "dry" },
//     tips: [
//       "Rinse 2–3 times a day with clean water, then drain well.",
//       "Keep the sprouts damp but never sitting in water.",
//       "Cover the jar or tray with a cloth to hold in humidity.",
//     ],
//   },
// ];

// /**
//  * Test cases for the built-in accuracy test.
//  *   expected     the top result should be this cause
//  *   notExpected  this cause must NOT appear at all
//  *   (neither)    out of scope: the system should return no match
//  */
// const TEST_CASES = [
//   { veg: "tomato", symptoms: ["yellow", "wilt"], care: { water: "high", soil: "soggy" }, expected: "Overwatering" },
//   { veg: "tomato", symptoms: ["wilt", "tips"], care: { water: "low", soil: "dry" }, expected: "Underwatering" },
//   { veg: "chili", symptoms: ["fruitspot"], care: { water: "low" }, expected: "Blossom end rot" },
//   { veg: "chili", symptoms: ["fruitspot", "spots"], care: { soil: "soggy" }, expected: "Anthracnose (fruit rot)" },
//   { veg: "tomato", symptoms: ["curl", "slow", "bugs"], expected: "Leaf curl virus" },
//   { veg: "eggplant", symptoms: ["wilt", "holes", "fruitspot"], expected: "Eggplant fruit and shoot borer" },
//   { veg: "ampalaya", symptoms: ["fruitspot"], expected: "Fruit fly damage" },
//   { veg: "squash", symptoms: ["white"], expected: "Powdery mildew" },
//   { veg: "sitaw", symptoms: ["spots"], expected: "Bean rust" },
//   { veg: "pechay", symptoms: ["holes"], expected: "Leaf-eating caterpillars or beetles" },
//   { veg: "okra", symptoms: ["flowerdrop"], expected: "Flower drop (heat or stress)" },
//   { veg: "kangkong", symptoms: ["wilt", "tips"], care: { soil: "dry" }, expected: "Dry soil (kangkong needs very wet soil)" },
//   { veg: "kangkong", symptoms: ["yellow", "wilt"], care: { water: "high", soil: "soggy" }, notExpected: "Overwatering" },
//   { veg: "tomato", symptoms: ["spots", "yellow"], expected: "Early blight" },
//   { veg: "chili", symptoms: ["leggy", "pale", "slow"], care: { sun: "low" }, expected: "Not enough sunlight" },
//   { veg: "eggplant", symptoms: ["spots", "curl"], care: { sun: "high" }, expected: "Sunburn (too much sun)" },
//   { veg: "tomato", symptoms: ["white"], expected: "Powdery mildew" },
//   { veg: "tomato", symptoms: ["mushy", "wilt"], care: { soil: "soggy" }, expected: "Root rot" },
//   { veg: "tomato", symptoms: ["drop", "wilt"], care: { water: "normal" }, expected: "Transplant shock or natural leaf drop" },
//   { veg: "squash", symptoms: ["yellow", "slow", "pale"], expected: "Nutrient deficiency" },
//   { veg: "pechay", symptoms: ["fruitspot"] },
//   { veg: "chili", symptoms: ["flowerdrop"], expected: "Flower drop (heat or stress)" },
//   { veg: "tomato", symptoms: ["tips", "curl"], expected: "Low humidity or fertilizer salts" },
//   { veg: "okra", symptoms: ["wilt"], care: { water: "low", soil: "dry" }, expected: "Underwatering" },
//   { veg: "chili", symptoms: ["wilt"], expected: "Underwatering" },

//   // From the group's research
//   { veg: "tomato", symptoms: ["purple"], care: { onset: "gradual" }, expected: "Phosphorus deficiency" },
//   { veg: "eggplant", symptoms: ["purple"], care: { onset: "sudden" }, expected: "Sudden cold stress" },
//   { veg: "eggplant", symptoms: ["bleached", "pale"], care: { sun: "high", onset: "sudden" }, expected: "Sunscald (moved into strong sun too fast)" },
//   { veg: "okra", symptoms: ["bleached", "pale"], care: { onset: "gradual" }, expected: "Iron deficiency" },
//   { veg: "okra", symptoms: ["middaywilt"], care: { sun: "high" }, expected: "Midday heat wilt" },
//   { veg: "eggplant", symptoms: ["wilt", "mushy"], care: { soil: "soggy", onset: "sudden" }, expected: "Bacterial or fungal wilt (soil-borne)" },
//   { veg: "pechay", symptoms: ["wilt", "curl"], care: { sun: "high" }, expected: "Heat stress (above 35°C)" },
//   { veg: "sibuyas", symptoms: ["leggy", "pale", "slow"], care: { sun: "low" }, expected: "Not enough sunlight" },
//   { veg: "malunggay", symptoms: ["yellow", "slow", "pale"], expected: "Nutrient deficiency" },
//   { veg: "mungbean", symptoms: ["smell", "slime"], care: { water: "high", soil: "soggy" }, expected: "Stagnant moisture (water not draining)" },
//   { veg: "mungbean", symptoms: ["dry", "slow"], care: { water: "low", soil: "dry" }, expected: "Sprouts drying out" },
//   { veg: "mungbean", symptoms: ["yellow"] },
// ];


/* ==========================================================================
   2. UI HELPERS AND DISABLED LEGACY DIAGNOSIS ENGINE
   Active inference runs exclusively on the Python server.
   ========================================================================== */

// LEGACY INFERENCE — disabled; Python engine.py is authoritative.
// const MIN_MATCH_SCORE = 0.4;          // matches scoring below this are dropped
// const MAX_RESULTS = 3;                // how many causes are shown
// const MAX_SYMPTOM_POINTS = 2;         // symptoms needed for a rule's full symptom score
// const UNANSWERED_CARE_WEIGHT = 0.5;   // a skipped care question counts as half a point possible

/** Label of a care answer, e.g. careLabel("water", "high") -> "Almost daily". */
const careLabel = (factor, value, veg) => {
  const sets = [isSprout(veg) ? SPROUT_CARE : CARE_QUESTIONS, CARE_QUESTIONS, PROBLEM_QUESTIONS];
  for (const set of sets) {
    const option = set[factor] && set[factor].options.find((item) => item.value === value);
    if (option) return option.short || option.label;
  }
  return value;
};

/** Questions shown for a vegetable. Sprouts skip sunlight and plant age. */
const careQuestionsFor = (veg) => (isSprout(veg) ? SPROUT_CARE : CARE_QUESTIONS);

function problemQuestionsFor(veg) {
  if (!isSprout(veg)) return PROBLEM_QUESTIONS;
  const { age, ...rest } = PROBLEM_QUESTIONS;
  return rest;
}

// LEGACY INFERENCE — disabled; Python engine.py is authoritative.
// /**
//  * How urgent is it? Uses the "doctor" answers: how much of the plant is hit,
//  * how bad it is, and how long it has been going on. Seedlings are more fragile.
//  */
// function urgencyLevel(care) {
//   let points =
//     ({ low: 0, mid: 1, high: 2 }[care.spread] || 0) +
//     ({ mild: 0, moderate: 1, severe: 2 }[care.severity] || 0) +
//     (care.noticed === "long" ? 1 : 0);
//   if (care.age === "seedling" && points >= 2) points += 1;
//   return points >= 4 ? "high" : points >= 2 ? "medium" : "low";
// }

const URGENCY = {
  low: { label: "Low urgency", text: "Caught early. Follow the steps below and check your plant again in a week." },
  medium: { label: "Medium urgency", text: "Act within the next day or two, and check your plant every day." },
  high: { label: "High urgency", text: "Act today. Remove badly damaged parts and keep the plant away from others. If it keeps getting worse, ask your local agriculture office or nursery for help." },
};

// LEGACY INFERENCE — disabled;
// /** The rule's tips, plus the plant's best temperature for heat / cold problems. */
// function tipsFor(rule, veg) {
//   const tips = [...rule.tips];
//   const { name, temp } = VEGETABLES[veg];
//   if (rule.tempNote && temp) tips.push(`Your ${name.toLowerCase()} grows best at ${temp}.`);
//   return tips;
// }

// /**
//  * Scores one rule against the user's answers.
//  *
//  *   score = points earned / points possible   (capped at 1)
//  *
//  * - Symptom points: one per matching symptom, up to MAX_SYMPTOM_POINTS
//  *   (a rule with a `required` symptom is worth just 1).
//  * - Care points: one per matching care answer. Questions the user skipped
//  *   count as UNANSWERED_CARE_WEIGHT possible, so skipping hurts less than
//  *   answering with a condition that doesn't fit.
//  */
// function scoreRule(rule, symptoms, care) {
//   const matchedSymptoms = rule.symptoms.filter((symptom) => symptoms.has(symptom));

//   const careKeys = Object.keys(rule.factors);
//   const matchedCare = careKeys.filter((key) => care[key] === rule.factors[key]);
//   const answeredCare = careKeys.filter((key) => care[key]);

//   const symptomPoints = rule.required ? 1 : Math.min(rule.symptoms.length, MAX_SYMPTOM_POINTS);
//   const pointsPossible =
//     symptomPoints + answeredCare.length + (careKeys.length - answeredCare.length) * UNANSWERED_CARE_WEIGHT;
//   const pointsEarned = Math.min(matchedSymptoms.length, symptomPoints) + matchedCare.length;

//   return { rule, matchedSymptoms, matchedCare, score: Math.min(1, pointsEarned / pointsPossible) };
// }

// const isCommonFor = (rule, veg) => (rule.common && rule.common.includes(veg) ? 1 : 0);

// /** Can this rule apply at all for the chosen vegetable and symptoms? */
// function isRuleEligible({ rule, matchedSymptoms, score }, veg, symptoms) {
//   return (
//     Boolean(rule.sprout) === isSprout(veg) && // sprouts only get sprout rules, and the other way round
//     matchedSymptoms.length > 0 &&
//     (!rule.required || symptoms.has(rule.required)) &&
//     score >= MIN_MATCH_SCORE &&
//     (!rule.onlyFor || rule.onlyFor.includes(veg)) &&
//     !(rule.excludeFor && rule.excludeFor.includes(veg))
//   );
// }

// /**
//  * Returns the best matching causes, highest score first.
//  * Ties are broken by the number of matching symptoms.
//  *
//  * @param {string} veg          key of VEGETABLES
//  * @param {Set<string>} symptoms selected keys of SYMPTOMS
//  * @param {Object} care         answers, e.g. { water: "high", soil: "soggy" }
//  * @returns {Array<{rule, matchedSymptoms, matchedCare, score}>}
//  */
// function diagnose(veg, symptoms, care) {
//   return RULES
//     .map((rule) => scoreRule(rule, symptoms, care))
//     .filter((match) => isRuleEligible(match, veg, symptoms))
//     .sort((a, b) =>
//       b.score - a.score ||
//       b.matchedSymptoms.length - a.matchedSymptoms.length ||
//       isCommonFor(b.rule, veg) - isCommonFor(a.rule, veg)) // research: problems common in this plant come first on a tie
//     .slice(0, MAX_RESULTS);
// }

// /** Runs every TEST_CASES entry through the engine and reports pass / fail. */
// function runAccuracyTests() {
//   return TEST_CASES.map((test) => {
//     const results = diagnose(test.veg, new Set(test.symptoms), test.care || {}).map((m) => m.rule.name);

//     const topPassed = test.expected
//       ? results[0] === test.expected
//       : test.notExpected
//         ? !results.includes(test.notExpected)
//         : results.length === 0;
//     const inTopThree = test.expected ? results.includes(test.expected) : topPassed;

//     return { test, results, topPassed, inTopThree };
//   });
// }


/* ==========================================================================
   3. UI CONSTANTS
   ========================================================================== */

const lineIcon = (paths) =>
  `<svg class="si" viewBox="0 0 24 24" aria-hidden="true">${paths}</svg>`;

const EXPERIENCE_LEVELS = [
  {
    value: "beginner",
    label: "Beginner",
    description: "I’m new to plants",
    icon: lineIcon(`<path d="M12 20v-8"/><path d="M12 12c0-3-2-5-5-5 0 3 2 5 5 5Z"/><path d="M12 14c0-2.5 1.5-4 4.5-4 0 2.5-1.5 4-4.5 4Z"/><path d="M7 20h10"/>`),
  },
  {
    value: "some",
    label: "Some experience",
    description: "I know the basics",
    icon: lineIcon(`<path d="M12 21V10"/><path d="M12 15c-4 0-6-2-6-5 4 0 6 2 6 5Z"/><path d="M12 12c0-4 2-7 6-7 0 4-2 7-6 7Z"/>`),
  },
  {
    value: "pro",
    label: "Experienced",
    description: "I’ve been growing plants for years",
    icon: lineIcon(`<path d="M12 21v-6"/><path d="M12 15c-4 0-7-2.5-7-6a7 7 0 0 1 14 0c0 3.5-3 6-7 6Z"/><path d="M12 15v-4"/>`),
  },
];

/** `value` is what gets saved in the profile (unchanged), `label` is what is shown. */
const USER_TYPES = [
  {
    value: "Home gardener",
    label: "Home gardener",
    icon: lineIcon(`<path d="M4 11l8-7 8 7"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>`),
  },
  {
    value: "Student learning plant care",
    label: "Student",
    icon: lineIcon(`<path d="M2 9l10-5 10 5-10 5Z"/><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/>`),
  },
  {
    value: "Beginner plant owner",
    label: "Beginner plant owner",
    icon: lineIcon(`<path d="M7 14h10l-1 6H8Z"/><path d="M12 14V9"/><path d="M12 9c0-3-2-4-5-4 0 3 2 4 5 4Z"/><path d="M12 11c0-3 2-4 5-4 0 3-2 4-5 4Z"/>`),
  },
  {
    value: "I grow plants in pots or a small garden",
    label: "Pots or small garden",
    icon: lineIcon(`<path d="M4 10h10v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1Z"/><path d="M14 13l6-4"/><path d="M7 10V8a3 3 0 0 1 3-3h1"/>`),
  },
];

const GARDEN_STATUS = {
  started: "Just started",
  progress: "In progress",
  better: "Getting better",
  done: "Recovered",
};

/* ---- Day-by-day care plan (professional's advice: plants need steady care over days and weeks) ---- */

const PLAN_DAYS = 14;
const WEEK_LABELS = { better: "Better", same: "Same", worse: "Worse" };

/** Which daily routine fits each problem. Anything not listed gets the "general" routine. */
const PLAN_CATEGORY = {
  "Overwatering": "wet",
  "Root rot": "wet",
  "Poor drainage or compacted soil": "wet",
  "Underwatering": "dry",
  "Low humidity or fertilizer salts": "dry",
  "Dry soil (kangkong needs very wet soil)": "dry",
  "Blossom end rot": "steady",
  "Transplant shock or natural leaf drop": "steady",
  "Not enough sunlight": "light",
  "Sunburn (too much sun)": "heat",
  "Sunscald (moved into strong sun too fast)": "heat",
  "Sudden cold stress": "heat",
  "Midday heat wilt": "heat",
  "Heat stress (above 35°C)": "heat",
  "Flower drop (heat or stress)": "heat",
  "Nutrient deficiency": "feed",
  "Phosphorus deficiency": "feed",
  "Iron deficiency": "feed",
  "Pests (aphids or mealybugs)": "pest",
  "Leaf-eating caterpillars or beetles": "pest",
  "Fruit fly damage": "pest",
  "Eggplant fruit and shoot borer": "pest",
  "Fungal leaf spot": "disease",
  "Powdery mildew": "disease",
  "Anthracnose (fruit rot)": "disease",
  "Leaf curl virus": "disease",
  "Bacterial or fungal wilt (soil-borne)": "disease",
  "Bean rust": "disease",
  "Early blight": "disease",
  "Stagnant moisture (water not draining)": "sprout",
  "Sprouts drying out": "sprout",
};

/** `daily` tasks are checked once a day. `weekly` is an extra task on Day 1, 8, 15... */
const CARE_ROUTINES = {
  wet: {
    daily: ["Check the soil with your finger. Water only if the top 2–3 cm is dry.", "Make sure water drains out and the saucer is empty."],
    weekly: "Loosen the top of the soil gently and remove any yellow or mushy leaves.",
  },
  dry: {
    daily: ["Water in the morning until water drains out of the bottom.", "Touch the soil in the afternoon. If it is dry, water again."],
    weekly: "Add mulch (dry leaves or rice hull) to hold in moisture.",
  },
  steady: {
    daily: ["Water at about the same time each day. Keep the soil evenly moist, not soggy.", "Look at new growth and fruit for any improvement."],
    weekly: "Add mulch to keep the soil moisture even.",
  },
  light: {
    daily: ["Put the plant where it gets at least 6 hours of direct sun.", "Turn the pot a little so every side gets light."],
    weekly: "Support or trim stems that are stretched and weak.",
  },
  heat: {
    daily: ["Check the plant at midday. Give shade if leaves droop or look scorched.", "Water in the early morning or evening, not under the hot sun."],
    weekly: "Check your mulch and shade cloth and fix any gaps.",
  },
  feed: {
    daily: ["Check the new leaves. Are they getting greener and growing well?", "Water as usual and keep the soil lightly moist."],
    weekly: "Feed with a natural fertilizer: diluted fish amino acid, compost or vermicast.",
  },
  pest: {
    daily: ["Check under the leaves and along the stems for pests.", "Remove pests by hand or rinse them off, and pick off badly damaged leaves."],
    weekly: "Wash the leaves gently and check nearby plants for the same pests.",
  },
  disease: {
    daily: ["Remove and throw away affected leaves or fruit. Don’t compost them.", "Water at the base of the plant and keep the leaves dry."],
    weekly: "Clean your tools and check nearby plants for the same signs.",
  },
  sprout: {
    daily: ["Rinse 2–3 times a day with clean water.", "Drain completely each time. Tilt the jar or tray so no water pools."],
    weekly: "Wash the jar or tray with soap and hot water before the next batch.",
  },
  general: {
    daily: ["Look over your plant: leaves, stems and soil.", "Water if the top of the soil is dry."],
    weekly: "Compare how the plant looks now with Day 1.",
  },
};

const pad2 = (n) => String(n).padStart(2, "0");
const toLocalISO = (date) => `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;

/** Which day of the plan is it today? Day 1 is the day the problem was saved. */
function dayNumber(entry) {
  const [year, month, day] = entry.start.split("-").map(Number);
  const now = new Date();
  const start = new Date(year, month - 1, day);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.max(1, Math.round((today - start) / 86400000) + 1);
}

/** Entries saved before the care plan existed get the plan fields added. */
function ensurePlan(entry) {
  if (!entry.start) entry.start = toLocalISO(new Date(entry.date));
  if (!entry.days) entry.days = PLAN_DAYS;
  if (!entry.checked) entry.checked = {};
  if (!entry.weekly) entry.weekly = {};
  return entry;
}

/** Progress bar at the top: one label + icon per screen of a check. */
const STEP_LABELS = ["Plant", "Symptoms", "Details", "Care", "Result"];
const STEP_ICONS = [
  `<svg class="si" viewBox="0 0 24 24"><path d="M12 21v-8"/><path d="M12 13C6 13 4 9 4 5c4 0 8 2 8 8Z"/><path d="M12 11c0-4 3-7 8-7 0 5-3 8-8 7Z"/></svg>`,
  `<svg class="si" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l6 6"/></svg>`,
  `<svg class="si" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7"/><path d="M12 17h.01"/></svg>`,
  `<svg class="si" viewBox="0 0 24 24"><path d="M12 3C8 9 6 12 6 15a6 6 0 0 0 12 0c0-3-2-6-6-12Z"/></svg>`,
  `<svg class="si" viewBox="0 0 24 24"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1"/><path d="M8.5 13l2.5 2.5 4.5-5"/></svg>`,
];

/** Sub-steps inside a plant check (the "Plant" step is the vegetable picker). */
const STEP_SYMPTOMS = 0;
const STEP_DETAILS = 1;
const STEP_CARE = 2;
const STEP_RESULT = 3;
const GARDEN_ICONS = {
  pot: lineIcon(`<path d="M7 14h10l-1 6H8Z"/><path d="M12 14V9"/><path d="M12 9c0-3-2-4-5-4 0 3 2 4 5 4Z"/><path d="M12 11c0-3 2-4 5-4 0 3-2 4-5 4Z"/>`),
  trash: lineIcon(`<path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="M6 7l1 13h10l1-13"/><path d="M10 11v5M14 11v5"/>`),
  plus: lineIcon(`<path d="M12 5v14M5 12h14"/>`),
  check: lineIcon(`<path d="M5 12l4 4 10-10"/>`),
  calendar: lineIcon(`<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>`),
};

const RESULT_ICONS = {
  tip: lineIcon(`<path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z"/>`),
  save: lineIcon(`<path d="M6 4h12v17l-6-4-6 4Z"/>`),
  saved: lineIcon(`<path d="M5 12l4 4 10-10"/>`),
  garden: lineIcon(`<path d="M7 14h10l-1 6H8Z"/><path d="M12 14V9"/><path d="M12 9c0-3-2-4-5-4 0 3 2 4 5 4Z"/><path d="M12 11c0-3 2-4 5-4 0 3-2 4-5 4Z"/>`),
  back: lineIcon(`<path d="M15 6l-6 6 6 6"/>`),
  restart: lineIcon(`<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>`),
};

const CARE_ICONS = {
  water: lineIcon(`<path d="M12 3C8 9 6 12 6 15a6 6 0 0 0 12 0c0-3-2-6-6-12Z"/>`),
  sun: lineIcon(`<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>`),
  soil: lineIcon(`<path d="M12 3l9 5-9 5-9-5Z"/><path d="M3 13l9 5 9-5"/>`),
};

const PROBLEM_ICONS = {
  noticed: GARDEN_ICONS.calendar,
  onset: lineIcon(`<path d="M13 2L4 14h7l-1 8 9-12h-7Z"/>`),
  age: lineIcon(`<path d="M12 21v-8"/><path d="M12 13C6 13 4 9 4 5c4 0 8 2 8 8Z"/><path d="M12 11c0-4 3-7 8-7 0 5-3 8-8 7Z"/>`),
  spread: lineIcon(`<circle cx="12" cy="12" r="9"/><path d="M12 3v9h9"/>`),
  severity: lineIcon(`<path d="M12 3l10 18H2Z"/><path d="M12 10v5"/><path d="M12 18h.01"/>`),
};

/** Icon for each group of symptoms (same look as the questions on the next screens). */
const SYMPTOM_ICONS = {
  "Leaves": lineIcon(`<path d="M5 19C5 10 10 5 20 4c0 10-5 15-15 15Z"/><path d="M5 19c3-4 6-7 10-9"/>`),
  "Whole plant": lineIcon(`<path d="M12 21v-9"/><path d="M12 12C6 12 4 8 4 4c4 0 8 2 8 8Z"/><path d="M12 10c0-4 3-6 8-6 0 5-3 7-8 6Z"/>`),
  "Stems & roots": lineIcon(`<path d="M12 3v10"/><path d="M12 13c-2 3-5 4-7 5M12 13c2 3 5 4 7 5M12 13v8"/>`),
  "Pests & mold": lineIcon(`<ellipse cx="12" cy="14" rx="4.5" ry="6"/><path d="M9.5 8.5C9.5 6 10.5 5 12 5s2.5 1 2.5 3.5M7.5 12H4M16.5 12H20M8 17l-3 2M16 17l3 2M8 9L5 7M16 9l3-2"/>`),
  "Flowers & fruit": lineIcon(`<circle cx="12" cy="12" r="2.5"/><path d="M12 9.5C12 6 11 4 12 3c1 1 0 3 0 6.5ZM14.5 12c3.5 0 5.500-1 6.500 0-1 1-3 0-6.500 0ZM12 14.500c0 3.500 1 5.500 0 6.500-1-1 0-3 0-6.500ZM9.500 12C6 12 4 13 3 12c1-1 3 0 6.500 0Z"/>`),
  "Sprouts (jar or tray)": lineIcon(`<path d="M12 21v-8"/><path d="M12 13C6 13 4 9 4 5c4 0 8 2 8 8Z"/><path d="M12 11c0-4 3-7 8-7 0 5-3 8-8 7Z"/>`),
};

const SYMPTOM_GROUPS = [
  { title: "Leaves", keys: ["yellow", "pale", "bleached", "purple", "spots", "tips", "curl", "drop", "holes"] },
  { title: "Whole plant", keys: ["wilt", "middaywilt", "slow"] },
  { title: "Stems & roots", keys: ["leggy", "mushy"] },
  { title: "Pests & mold", keys: ["white", "bugs"] },
  { title: "Flowers & fruit", keys: ["flowerdrop", "fruitspot"] },
];

/** Sprouts grown in a jar or tray only show these problems. */
const SPROUT_SYMPTOM_GROUPS = [{ title: "Sprouts (jar or tray)", keys: ["smell", "slime", "dry", "slow"] }];

/** Brand logo. Two images: dark text for light theme, light text for dark theme (swapped in CSS). */
const LOGO_LIGHT = "data:image/png;base64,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";
/** Logo markup. Every place the logo appears (login, side menu, photo panel) is dark, so only the light-lettered logo is used. */
function loginLogo(width) {
  return `<img alt="PlantpAI" src="${LOGO_LIGHT}" style="display:block;width:${width}px;max-width:100%;height:auto">`;
}

const THEME_KEY = "pp_theme";

/** Theme actually shown: the saved choice, otherwise the device setting. */
function currentTheme() {
  const chosen = document.documentElement.dataset.theme;
  if (chosen) return chosen;
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  storage.set(THEME_KEY, theme);
  document.querySelectorAll("[data-theme-btn]").forEach((button) =>
    button.setAttribute("aria-pressed", button.dataset.themeBtn === theme)
  );
}

/** localStorage keys. Account data keeps the original short field names (name, h = password hash, p = profile). */
const STORAGE_KEYS = {
  accounts: "pp_accounts",
  session: "pp_session",
  gardenPrefix: "pp_garden:",
};


/* ==========================================================================
   4. STATE & HELPERS
   ========================================================================== */

/** Who is using the app and which screen is open. */
const session = {
  user: null,            // { email, name, profile, guest? }  (null = logged out)
  editingProfile: false, // showing the onboarding form again from "Edit profile"
  view: null,            // null = diagnosis flow, "garden", or "tests"
  guestGarden: null,     // guests keep their garden in memory only
};

/** The check in progress (vegetable -> symptoms -> care -> result). */
const currentCheck = {
  veg: null,
  step: STEP_SYMPTOMS,
  symptoms: new Set(),
  care: {},
};

let authMode = "login"; // "login" | "signup"

const $ = (selector) => document.querySelector(selector);

/** Escape user-provided text before putting it into innerHTML. */
const escapeHtml = (text) =>
  String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/** Icon of a vegetable from the SVG sprite in index.html. */
const vegIcon = (key) => `<svg class="vi vx v-${key}" viewBox="0 0 64 64" aria-hidden="true"><use href="#v-${key}"/></svg>`;

const percent = (fraction) => Math.round(fraction * 100);

/** Extra hint line, shown to beginners only. */
const beginnerTip = (text) =>
  session.user && session.user.profile && session.user.profile.level === "beginner"
    ? `<br><small>💡 ${text}</small>`
    : "";

function resetCheck() {
  currentCheck.veg = null;
  currentCheck.step = STEP_SYMPTOMS;
  currentCheck.symptoms.clear();
  currentCheck.care = {};
}

/** Open a full-page view ("garden" / "tests") or null for the diagnosis flow. */
function showView(view) {
  session.view = view;
  render();
  window.scrollTo({ top: 0 });
}

/** localStorage wrapper that never throws (private mode, quota, bad JSON). */
const storage = {
  get(key) {
    try {
      return JSON.parse(localStorage.getItem(key));
    } catch (error) {
      return null;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      /* storage unavailable: the app keeps working for this session */
    }
  },
};

async function sha256(text) {
  const buffer = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buffer)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

function showLoader(text, ms, done) {
  const loader = $("#loader");
  $("#loader-text").textContent = text;
  loader.hidden = false;
  requestAnimationFrame(() => loader.classList.add("show"));

  setTimeout(() => {
    done();
    loader.classList.remove("show");
    setTimeout(() => { loader.hidden = true; }, 250);
  }, ms);
}


/* ==========================================================================
   5. ACCOUNTS & GARDEN STORAGE
   Demo only: everything lives in this browser's localStorage.
   ========================================================================== */

/** Restore the logged-in user from the last visit, if any. */
function restoreSession() {
  const email = storage.get(STORAGE_KEYS.session);
  const account = email && (storage.get(STORAGE_KEYS.accounts) || {})[email];
  if (account) session.user = { email, name: account.name, profile: account.p, pic: account.pic, bio: account.bio };
}

function saveProfile(profile) {
  const { user } = session;
  if (!user.guest) {
    const accounts = storage.get(STORAGE_KEYS.accounts) || {};
    if (accounts[user.email]) {
      accounts[user.email].p = profile;
      storage.set(STORAGE_KEYS.accounts, accounts);
    }
  }
  user.profile = profile;
}

const gardenKey = () => STORAGE_KEYS.gardenPrefix + session.user.email;

function loadGarden() {
  if (session.user.guest) {
    if (!session.guestGarden) session.guestGarden = [];
    return session.guestGarden;
  }
  return (storage.get(gardenKey()) || []).map(ensurePlan);
}

function saveGarden(garden) {
  if (session.user.guest) session.guestGarden = garden;
  else storage.set(gardenKey(), garden);
  renderProfileHeader(false);
}

function logOut() {
  storage.set(STORAGE_KEYS.session, null);
  session.user = null;
  session.editingProfile = false;
  session.view = null;
  session.guestGarden = null;
  resetCheck();
  render();
}


/* ==========================================================================
   6. SCREENS
   Each renderX() writes HTML into #app (and #steps / #side) and wires up
   its own event handlers.
   ========================================================================== */

/* ---------- Login / sign up ---------- */

const REMEMBER_KEY = "pp_remember_email";

/** Keeps what was typed when switching between "Log in" and "Create account". */
let authDraft = { name: "", email: "" };

const AUTH_ICON = {
  user: `<svg class="si" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/></svg>`,
  mail: `<svg class="si" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>`,
  lock: `<svg class="si" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="3"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>`,
  eye: `<svg class="si" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>`,
  eyeOff: `<svg class="si" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 6.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.6 6.6A17 17 0 0 0 2 12s3.6 7 10 7a10 10 0 0 0 4.3-1"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>`,
  alert: `<svg class="si" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5v.5"/></svg>`,
};

const STRENGTH_LABELS = ["", "Too short", "Weak", "Good", "Strong"];

/** 0 = empty, 1 = too short, 2 = weak, 3 = good, 4 = strong. */
function passwordStrength(password) {
  if (!password) return 0;
  if (password.length < 6) return 1;
  const points = [
    password.length >= 10,
    /[a-z]/.test(password) && /[A-Z]/.test(password),
    /\d/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ].filter(Boolean).length;
  return points <= 1 ? 2 : points === 2 ? 3 : 4;
}

/** Show (or clear) the message under one field. */
function setFieldError(key, message) {
  const input = $(key === "name" ? "#full-name" : `#${key}`);
  const out = $(`#err-${key}`);
  if (!input || !out) return;
  out.innerHTML = message ? `${AUTH_ICON.alert}<span>${escapeHtml(message)}</span>` : "";
  if (message) input.setAttribute("aria-invalid", "true");
  else input.removeAttribute("aria-invalid");
}

function setAuthBusy(busy) {
  const button = $("#auth-submit");
  if (!button) return;
  button.disabled = busy;
  button.setAttribute("aria-busy", busy);
}

// Height of the tallest auth form (Create account). Both tabs use it so the card never changes size.
let authLockedHeight = 0;
let authMeasuring = false;

function renderAuth() {
  // First visit on "Log in": quietly render "Create account" once to learn the card's full height.
  if (!authLockedHeight && !authMeasuring && authMode !== "signup") {
    const keepMode = authMode;
    authMeasuring = true;
    authMode = "signup";
    renderAuth();
    authMode = keepMode;
    authMeasuring = false;
  }

  $("#steps").innerHTML = "";
  $("#side").innerHTML = "";

  const isSignUp = authMode === "signup";
  const remembered = storage.get(REMEMBER_KEY) || "";
  if (!authDraft.email && remembered && !isSignUp) authDraft.email = remembered;

  $("#app").innerHTML = `
    <div class="alogo">${loginLogo(190)}</div>
    <h2 class="wl">${isSignUp ? "Start your garden" : "Welcome back"}</h2>
    <p class="mut sub">${
      isSignUp
        ? "Save your plant checks and care plans in one place."
        : "Log in to pick up where your garden left off."
    }</p>

    <div class="tabs" role="tablist" aria-label="Account">
      <button type="button" role="tab" aria-selected="${!isSignUp}" class="${isSignUp ? "" : "on"}" data-mode="login">Log in</button>
      <button type="button" role="tab" aria-selected="${isSignUp}" class="${isSignUp ? "on" : ""}" data-mode="signup">Create account</button>
    </div>

    <form class="auth-form" id="auth-form" novalidate>
      ${
        isSignUp
          ? `<div class="field">
        <label class="field-label" for="full-name">Full name</label>
        <span class="control">${AUTH_ICON.user}<input id="full-name" autocomplete="name" placeholder="Juan Dela Cruz" value="${escapeHtml(authDraft.name)}"></span>
        <p class="f-err" id="err-name" role="alert"></p>
      </div>`
          : ""
      }

      <div class="field">
        <label class="field-label" for="email">Email</label>
        <span class="control">${AUTH_ICON.mail}<input id="email" type="email" inputmode="email" autocapitalize="off" autocomplete="email" placeholder="name@gmail.com" value="${escapeHtml(authDraft.email)}"></span>
        <p class="f-err" id="err-email" role="alert"></p>
      </div>

      <div class="field">
        <label class="field-label" for="password">Password</label>
        <span class="control">${AUTH_ICON.lock}<input id="password" type="password" autocomplete="${isSignUp ? "new-password" : "current-password"}" placeholder="At least 6 characters" aria-describedby="caps-hint"><button type="button" class="eye" id="toggle-password" aria-label="Show password" aria-pressed="false">${AUTH_ICON.eye}</button></span>
        <p class="caps-hint" id="caps-hint" hidden>Caps Lock is on.</p>
        <p class="f-err" id="err-password" role="alert"></p>
        ${
          isSignUp
            ? `<div class="meter" id="meter" data-s="0" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
        <p class="meter-tx" id="meter-tx" aria-live="polite"></p>`
            : ""
        }
      </div>

      ${
        isSignUp
          ? ""
          : `<label class="check"><input type="checkbox" id="remember" ${remembered ? "checked" : ""}><span>Remember my email</span></label>`
      }

      <p class="err" id="error" role="alert"></p>
      <button type="submit" class="btn full" id="auth-submit">${isSignUp ? "Create account" : "Log in"}</button>
    </form>

    <div class="auth-or"><span>or</span></div>
    <button type="button" class="btn ghost full" id="guest-btn">Try it as a guest</button>
    <p class="mut small">Demo accounts are saved only in this browser, and passwords are stored hashed.</p>`;

  const nameField = $("#full-name");
  const emailField = $("#email");
  const passwordField = $("#password");

  // Tabs (typed values are kept)
  document.querySelectorAll("[data-mode]").forEach((tab) => {
    tab.onclick = () => {
      if (tab.dataset.mode === authMode) return;
      authMode = tab.dataset.mode;
      renderAuth();
    };
  });

  // Clear a field's message as soon as the person edits it; remember drafts
  [["name", nameField], ["email", emailField], ["password", passwordField]].forEach(([key, input]) => {
    if (!input) return;
    input.addEventListener("input", () => {
      setFieldError(key, "");
      $("#error").textContent = "";
      if (key === "name") authDraft.name = input.value;
      if (key === "email") authDraft.email = input.value;
    });
  });

  // Show / hide password
  $("#toggle-password").onclick = () => {
    const hidden = passwordField.type === "password";
    passwordField.type = hidden ? "text" : "password";
    const button = $("#toggle-password");
    button.innerHTML = hidden ? AUTH_ICON.eyeOff : AUTH_ICON.eye;
    button.setAttribute("aria-label", hidden ? "Hide password" : "Show password");
    button.setAttribute("aria-pressed", hidden);
    passwordField.focus();
  };

  // Caps Lock warning
  const capsHint = $("#caps-hint");
  const checkCaps = (event) => {
    if (event.getModifierState) capsHint.hidden = !event.getModifierState("CapsLock");
  };
  passwordField.addEventListener("keydown", checkCaps);
  passwordField.addEventListener("keyup", checkCaps);
  passwordField.addEventListener("blur", () => { capsHint.hidden = true; });

  // Password strength (sign up only)
  if (isSignUp) {
    passwordField.addEventListener("input", () => {
      const score = passwordStrength(passwordField.value);
      $("#meter").dataset.s = score;
      $("#meter-tx").textContent = STRENGTH_LABELS[score];
    });
  }

  $("#guest-btn").onclick = () => {
    showLoader("Preparing your garden…", 900, () => {
      session.user = { email: "guest", name: "Guest", guest: true };
      render();
    });
  };

  // Enter key and the button both submit the form
  $("#auth-form").onsubmit = (event) => {
    event.preventDefault();
    submitAuthForm(isSignUp);
  };

  // Focus the first field on devices with a keyboard (not phones, where it pops the keypad)
  if (window.matchMedia && window.matchMedia("(hover: hover)").matches) {
    (nameField || emailField).focus({ preventScroll: true });
  }

  // Lock the card to the same height on both tabs (applied by CSS on desktop only)
  const card = $("#app");
  if (authMeasuring) {
    card.style.removeProperty("--auth-h");
    authLockedHeight = card.offsetHeight;
  } else if (authLockedHeight) {
    card.style.setProperty("--auth-h", authLockedHeight + "px");
  }
}

/** Validates the form, then logs in or creates the account. */
async function submitAuthForm(isSignUp) {
  const email = $("#email").value.trim().toLowerCase();
  const password = $("#password").value;
  const name = isSignUp ? $("#full-name").value.trim() : "";

  // Check every field so all problems show at once
  const problems = [];
  if (isSignUp && !name) problems.push(["name", "Enter your name."]);
  if (!/^\S+@\S+\.\S+$/.test(email)) problems.push(["email", "Enter a valid email, like name@gmail.com."]);
  if (password.length < 6) problems.push(["password", "Use at least 6 characters."]);

  ["name", "email", "password"].forEach((key) => setFieldError(key, ""));
  $("#error").textContent = "";

  if (problems.length) {
    problems.forEach(([key, message]) => setFieldError(key, message));
    const first = problems[0][0];
    $(first === "name" ? "#full-name" : `#${first}`).focus();
    return;
  }

  setAuthBusy(true);

  // Note: if the Web Crypto API is unavailable (e.g. plain http), this falls
  // back to storing the raw password. Fine for a demo, not for production.
  let hash;
  try {
    hash = await sha256(password);
  } catch (error) {
    hash = password;
  }

  const accounts = storage.get(STORAGE_KEYS.accounts) || {};

  if (isSignUp) {
    if (accounts[email]) {
      setAuthBusy(false);
      setFieldError("email", "That email already has an account. Switch to Log in.");
      $("#email").focus();
      return;
    }
    accounts[email] = { name, h: hash };
    storage.set(STORAGE_KEYS.accounts, accounts);
  } else if (!accounts[email] || accounts[email].h !== hash) {
    setAuthBusy(false);
    $("#error").textContent = "The email or password doesn’t match. Check both and try again.";
    $("#password").select();
    return;
  }

  if (!isSignUp) {
    const remember = $("#remember");
    storage.set(REMEMBER_KEY, remember && remember.checked ? email : "");
  }
  authDraft = { name: "", email: "" };

  storage.set(STORAGE_KEYS.session, email);
  const user = { email, name: accounts[email].name, profile: accounts[email].p, pic: accounts[email].pic, bio: accounts[email].bio };

  showLoader(isSignUp ? "Creating your garden…" : "Welcome back…", 1200, () => {
    session.user = user;
    render();
  });
}

/* ---------- Profile setup (first login, or "Edit profile") ---------- */

/** Single-choice chip group: marks the chosen chip and reports the value. */
function bindChoiceGroup(selector, dataKey, onPick) {
  const buttons = document.querySelectorAll(selector);
  buttons.forEach((button) => {
    button.onclick = () => {
      const value = button.dataset[dataKey];
      buttons.forEach((other) => other.setAttribute("aria-pressed", other.dataset[dataKey] === value));
      onPick(value);
    };
  });
}

/** What each experience level changes in the app (beginners get extra tips). */
const LEVEL_NOTES = {
  beginner: "You’ll see extra tips along the way.",
  some: "You’ll see fewer tips and get to the results faster.",
  pro: "You’ll see fewer tips and get to the results faster.",
};

const OB_CHECK = `<svg class="si" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;

const BIO_MAX = 150;
const HERO_BIO = "Pick your vegetable and tell us what you see. We’ll suggest what may be wrong and how to help it.";

/** Header = profile card. During setup it welcomes the user instead of showing stats. */
function setHero(onboarding) {
  renderProfileHeader(onboarding);
}

function renderOnboarding() {
  $("#steps").innerHTML = "";
  $("#side").innerHTML = "";

  const profile = { ...session.user.profile };
  const editing = session.editingProfile;
  const firstName = escapeHtml(session.user.name.split(" ")[0]);

  $("#app").innerHTML = `
    <h2 class="ob-title">${editing ? "Update your answers" : `Hi ${firstName}, let’s tailor PlantpAI to you`}</h2>
    <p class="mut">Two quick questions. You can change them later in your profile.</p>

    <div class="ob-progress">
      <div class="ob-bar" aria-hidden="true"><i id="ob-fill"></i></div>
      <span id="ob-count" aria-live="polite"></span>
    </div>

    <h3 class="ob-label" id="ob-q1"><span class="ob-num" id="ob-n1" aria-hidden="true">1</span>How experienced are you with plants?</h3>
    <div class="lv" role="group" aria-labelledby="ob-q1">${EXPERIENCE_LEVELS.map(({ value, label, description, icon }) => `
      <button type="button" class="pick" aria-pressed="${profile.level === value}" data-level="${value}">
        <span class="pick-ic">${icon}</span>
        <span class="pick-tx"><b>${label}</b><small>${description}</small></span>
        <span class="pick-dot" aria-hidden="true"></span>
      </button>`).join("")}</div>
    <p class="ob-note" id="ob-note" aria-live="polite"></p>

    <h3 class="ob-label" id="ob-q2"><span class="ob-num" id="ob-n2" aria-hidden="true">2</span>Which best describes you?</h3>
    <div class="types" role="group" aria-labelledby="ob-q2">${USER_TYPES.map(({ value, label, icon }) => `
      <button type="button" class="pick tile" aria-pressed="${profile.type === value}" data-type="${escapeHtml(value)}">
        <span class="pick-ic">${icon}</span>
        <span class="pick-tx"><b>${label}</b></span>
      </button>`).join("")}</div>

    <p class="err" id="error" role="alert"></p>
    <div class="nav">
      ${editing ? `<button type="button" class="btn ghost" id="onboard-cancel">Cancel</button>` : "<span></span>"}
      <button type="button" class="btn" id="onboard-submit">${editing ? "Save" : "Start diagnosing"}</button>
    </div>`;

  /** Progress bar, numbered badges, level note and button state follow the answers. */
  const refresh = () => {
    const answered = [profile.level, profile.type].filter(Boolean).length;
    $("#ob-fill").style.width = `${answered * 50}%`;
    $("#ob-count").textContent = `${answered} of 2 answered`;
    [["#ob-n1", profile.level, "1"], ["#ob-n2", profile.type, "2"]].forEach(([selector, value, number]) => {
      const badge = $(selector);
      badge.classList.toggle("done", !!value);
      badge.innerHTML = value ? OB_CHECK : number;
    });
    $("#ob-note").textContent = LEVEL_NOTES[profile.level] || "";
    $("#onboard-submit").setAttribute("aria-disabled", answered < 2);
  };

  const clearError = () => {
    $("#error").textContent = "";
  };
  bindChoiceGroup("[data-level]", "level", (value) => { profile.level = value; clearError(); refresh(); });
  bindChoiceGroup("[data-type]", "type", (value) => { profile.type = value; clearError(); refresh(); });

  $("#onboard-submit").onclick = () => {
    if (!profile.level || !profile.type) {
      const missingLevel = !profile.level;
      $("#error").textContent = missingLevel
        ? "Choose how experienced you are to continue."
        : "Choose what describes you best to continue.";
      document.querySelector(missingLevel ? "[data-level]" : "[data-type]").focus();
      return;
    }
    if (stepBusy) return;
    stepBusy = true;
    saveProfile({ level: profile.level, type: profile.type });
    showLoader(editing ? "Saving your answers…" : "Setting up your garden…", 1200, () => {
      session.editingProfile = false;
      render();
      stepBusy = false;
    });
  };

  const cancel = $("#onboard-cancel");
  if (cancel) {
    cancel.onclick = () => {
      session.editingProfile = false;
      render();
    };
  }

  refresh();
}

/* ---------- Side menu (desktop: always open, mobile: slide-in drawer) ---------- */

const NAV_ICONS = {
  diagnose: lineIcon(`<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l6 6"/>`),
  fert: lineIcon(`<path d="M5 20c0-9 5-15 15-15 0 10-6 15-15 15Z"/><path d="M5 20c3-5 6-8 10-10"/>`),
  tests: lineIcon(`<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1"/><path d="M9 12h6M9 16h4"/>`),
  profile: lineIcon(`<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>`),
  logout: lineIcon(`<path d="M9 4H5v16h4"/><path d="M15 8l4 4-4 4"/><path d="M19 12H9"/>`),
  sun: lineIcon(`<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>`),
  moon: lineIcon(`<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z"/>`),
};

/** Profile picture if the user has one, otherwise their first initial. */
const avatarHtml = (user) =>
  user.pic ? `<img src="${user.pic}" alt="">` : escapeHtml(user.name[0].toUpperCase());

/** Crops the picked image to a centered square and shrinks it so it fits in localStorage. */
function resizeImage(file, size = 256) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const side = Math.min(img.width, img.height);
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = size;
      canvas.getContext("2d").drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, size, size);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/jpeg", 0.85));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("bad image"));
    };
    img.src = url;
  });
}

function setDrawer(open) {
  document.body.classList.toggle("nav-open", open);
  const button = $("#menu-btn");
  if (button) button.setAttribute("aria-expanded", open);
}

/** TikTok-style profile card in the page header: avatar, name, stats, buttons, bio. */
function renderProfileHeader(onboarding = false) {
  const box = $("#pf-head");
  const { user } = session;
  if (!box || !user) return;

  const garden = onboarding ? [] : loadGarden();
  const count = (status) => garden.filter((entry) => entry.status === status).length;
  const profile = user.profile || {};
  const level = EXPERIENCE_LEVELS.find((item) => item.value === profile.level);
  const type = USER_TYPES.find((item) => item.value === profile.type);
  const handle = user.guest ? "guest" : user.email.split("@")[0];
  const meta = [level && level.label, type && type.label].filter(Boolean).join(" · ");
  const stat = (number, label) => `<div><b>${number}</b><span>${label}</span></div>`;

  box.innerHTML = `
    <button class="pf-av" id="pf-av" type="button" aria-label="Open my profile"${onboarding ? " disabled" : ""}>
      <span class="pf-av-img">${avatarHtml(user)}</span>
      <span class="pf-plus">${GARDEN_ICONS.plus}</span>
    </button>
    <h2 class="pf-name">${escapeHtml(user.name)}</h2>
    <p class="pf-handle">@${escapeHtml(handle)}</p>
    ${onboarding ? "" : `
      <div class="pf-stats">
        ${stat(garden.length, "In garden")}
        ${stat(count("better"), "Improving")}
        ${stat(count("done"), "Recovered")}
      </div>
      <div class="pf-btns">
        <button class="pf-btn" id="pf-edit" type="button">Edit profile</button>
        <button class="pf-btn sec" id="pf-garden" type="button">My garden</button>
        <button class="pf-btn sec ic" id="pf-new" type="button" aria-label="Diagnose a plant">${NAV_ICONS.diagnose}</button>
      </div>`}
    <p class="pf-bio">${onboarding
      ? "Welcome to your garden. Answer two quick questions and we’ll tune the advice to you."
      : `${meta ? `<b>${escapeHtml(meta)}</b><br>` : ""}${user.bio ? escapeHtml(user.bio).replace(/\n/g, "<br>") : HERO_BIO}`}</p>`;

  if (onboarding) return;
  $("#pf-av").onclick = $("#pf-edit").onclick = renderProfile;
  $("#pf-garden").onclick = () => showView("garden");
  $("#pf-new").onclick = () => {
    session.view = null;
    render();
  };
}

function renderAccountMenu() {
  const { user } = session;
  const profile = user.profile || {};
  const level = EXPERIENCE_LEVELS.find((item) => item.value === profile.level);
  const theme = currentTheme();
  const atDiagnose = !session.view;

  const item = (id, icon, label, active) =>
    `<button class="nav-item${active ? " on" : ""}" id="${id}"${active ? ' aria-current="page"' : ""}><span class="nav-ic">${icon}</span>${label}</button>`;

  $("#side").innerHTML = `
    <div class="side-brand">${loginLogo(170)}</div>

    <div class="side-user">
      <span class="av">${avatarHtml(user)}</span>
      <div>
        <b>${escapeHtml(user.name)}</b>
        <small>${user.guest ? "Guest mode" : escapeHtml(user.email)}${level ? " · " + level.label : ""}</small>
      </div>
    </div>

    <nav class="side-nav">
      ${item("menu-diagnose", NAV_ICONS.diagnose, "Diagnose a plant", atDiagnose)}
      ${item("menu-garden", GARDEN_ICONS.pot, "My Garden", session.view === "garden")}
      ${item("menu-fert", NAV_ICONS.fert, "Natural fertilizers", session.view === "fertilizers")}
      ${item("menu-tests", NAV_ICONS.tests, "Accuracy test", session.view === "tests")}
      ${item("menu-edit", NAV_ICONS.profile, "Profile", session.view === "profile")}
    </nav>

    <div class="side-foot">
      <div class="side-label">Language</div>
      <div class="theme-toggle lang-toggle" role="group" aria-label="Language">
        <button data-lang-btn="en" aria-pressed="${!window.I18N || I18N.lang === "en"}">English</button>
        <button data-lang-btn="fil" aria-pressed="${!!window.I18N && I18N.lang === "fil"}">Filipino</button>
      </div>
      <div class="side-label">Appearance</div>
      <div class="theme-toggle" role="group" aria-label="Color theme">
        <button data-theme-btn="light" aria-pressed="${theme === "light"}">${NAV_ICONS.sun}Light</button>
        <button data-theme-btn="dark" aria-pressed="${theme === "dark"}">${NAV_ICONS.moon}Dark</button>
      </div>
      <button class="nav-item" id="menu-logout"><span class="nav-ic">${NAV_ICONS.logout}</span>${user.guest ? "Exit guest mode" : "Log out"}</button>
    </div>`;

  const go = (action) => () => {
    setDrawer(false);
    action();
  };

  /* Profile box in the page header */
  const box = $("#hdr-user");
  if (box) {
    box.innerHTML = `
      <span class="av">${avatarHtml(user)}</span>
      <span class="hu-txt">
        <b>${escapeHtml(user.name)}</b>
        <small>${user.guest ? "Guest mode" : level ? level.label : "My profile"}</small>
      </span>
      <svg class="hu-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>`;
    box.hidden = false;
    box.onclick = renderProfile;
  }

  renderProfileHeader(false);

  $("#menu-diagnose").onclick = go(() => {
    session.view = null;
    render();
  });
  $("#menu-garden").onclick = go(() => showView("garden"));
  $("#menu-fert").onclick = go(() => showView("fertilizers"));
  $("#menu-tests").onclick = go(() => showView("tests"));
  $("#menu-edit").onclick = go(renderProfile);
  $("#menu-logout").onclick = go(logOut);

  document.querySelectorAll("[data-theme-btn]").forEach((button) => {
    button.onclick = () => setTheme(button.dataset.themeBtn);
  });
}

$("#menu-btn").onclick = () => setDrawer(!document.body.classList.contains("nav-open"));
$("#scrim").onclick = () => setDrawer(false);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setDrawer(false);
    closeProfile();
    dismissView();
  }
});

/* ---------- Profile (profile picture and name) ---------- */

/** The profile editor floats over the page on a see-through, blurred panel. */
let profileReturnFocus = null;

function closeProfile() {
  const float = document.getElementById("pf-float");
  if (!float) return;
  document.body.classList.remove("pf-open");
  float.classList.add("out");
  const remove = () => float.remove();
  float.addEventListener("animationend", remove, { once: true });
  setTimeout(remove, 400); // fallback (e.g. reduced motion)
  if (profileReturnFocus && profileReturnFocus.focus) profileReturnFocus.focus();
  profileReturnFocus = null;
}

function renderProfile() {
  const { user } = session;
  if (!user) return;
  if (document.getElementById("pf-float")) return;
  profileReturnFocus = document.activeElement;
  let pic = user.pic || null; // changes only apply when "Save changes" is tapped

  const float = document.createElement("div");
  float.id = "pf-float";
  float.setAttribute("role", "dialog");
  float.setAttribute("aria-modal", "true");
  float.setAttribute("aria-labelledby", "pf-title");
  float.innerHTML = `
    <div class="pf-float-panel">
      <button class="pf-x" id="pf-x" type="button" aria-label="Close profile">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>
      <h2 id="pf-title">My profile</h2>
      <p class="mut">Change your photo, name and description.</p>

      <div class="pf-photo">
        <span class="pf-avatar" id="pf-avatar"></span>
        <div class="pf-photo-btns">
          <button class="btn ghost" id="pf-upload" type="button">Upload photo</button>
          <button class="btn ghost" id="pf-remove" type="button">Remove photo</button>
          <input id="pf-file" type="file" accept="image/*" hidden>
        </div>
      </div>

      <label>Full name<input id="pf-name" autocomplete="name" value="${escapeHtml(user.name)}"></label>
      <label>Description
        <textarea id="pf-bio" rows="3" maxlength="${BIO_MAX}" placeholder="Tell us about you and your garden…">${escapeHtml(user.bio || "")}</textarea>
        <small class="pf-count" id="pf-count" aria-live="polite"></small>
      </label>
      ${user.guest ? `<p class="mut pf-note">Guest changes are lost when you leave.</p>` : ""}

      <p class="err" id="pf-error"></p>
      <p class="ok-msg" id="pf-ok" role="status"></p>
      <div class="nav">
        <button class="btn ghost" id="pf-back" type="button">Close</button>
        <button class="btn" id="pf-save" type="button">Save changes</button>
      </div>
    </div>`;
  document.body.appendChild(float);
  document.body.classList.add("pf-open");

  const q = (selector) => float.querySelector(selector);

  const showPic = () => {
    q("#pf-avatar").innerHTML = avatarHtml({ name: q("#pf-name").value.trim() || user.name, pic });
    q("#pf-remove").hidden = !pic;
  };
  showPic();
  q("#pf-name").oninput = showPic;

  const countBio = () => {
    q("#pf-count").textContent = `${q("#pf-bio").value.length}/${BIO_MAX}`;
  };
  countBio();
  q("#pf-bio").oninput = countBio;

  q("#pf-upload").onclick = () => q("#pf-file").click();
  q("#pf-remove").onclick = () => {
    pic = null;
    q("#pf-ok").textContent = "";
    showPic();
  };
  q("#pf-file").onchange = async () => {
    const file = q("#pf-file").files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      q("#pf-ok").textContent = "";
      q("#pf-error").textContent = "Please choose an image file.";
      return;
    }
    try {
      pic = await resizeImage(file);
      q("#pf-error").textContent = "";
      q("#pf-ok").textContent = "";
      showPic();
    } catch (error) {
      q("#pf-error").textContent = "We couldn’t read that image. Try another one.";
    }
  };

  // Close: button, X, tap outside the panel, or Escape
  q("#pf-back").onclick = q("#pf-x").onclick = closeProfile;
  float.addEventListener("pointerdown", (event) => {
    if (event.target === float) closeProfile();
  });
  float.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeProfile();
  });

  q("#pf-save").onclick = () => {
    const name = q("#pf-name").value.trim();
    const bio = q("#pf-bio").value.trim().slice(0, BIO_MAX);
    if (!name) {
      q("#pf-ok").textContent = "";
      q("#pf-error").textContent = "Please enter your name.";
      return;
    }

    if (!user.guest) {
      const accounts = storage.get(STORAGE_KEYS.accounts) || {};
      if (!accounts[user.email]) {
        q("#pf-error").textContent = "We couldn’t find your account. Please log in again.";
        return;
      }
      accounts[user.email].name = name;
      if (bio) accounts[user.email].bio = bio;
      else delete accounts[user.email].bio;
      if (pic) accounts[user.email].pic = pic;
      else delete accounts[user.email].pic;
      storage.set(STORAGE_KEYS.accounts, accounts);
    }

    user.name = name;
    user.pic = pic;
    user.bio = bio;
    q("#pf-error").textContent = "";
    q("#pf-ok").textContent = "Profile saved.";
    renderAccountMenu();
  };

  q("#pf-name").focus();
}

/* ---------- Diagnosis flow: progress bar ---------- */

function renderProgressSteps() {
  // Before a vegetable is chosen we are on "Plant" (index 0).
  const active = currentCheck.veg ? currentCheck.step + 1 : 0;
  const stateOf = (index) => (index === active ? "on" : index < active ? "done" : "");
  const root = $("#steps");

  // Already drawn: only change the state classes, so the CSS can animate the change.
  if (root.children.length === STEP_LABELS.length) {
    Array.from(root.children).forEach((item, index) => {
      const state = stateOf(index);
      item.className = state;
      if (state === "on") item.setAttribute("aria-current", "step");
      else item.removeAttribute("aria-current");
    });
    return;
  }

  root.innerHTML = STEP_LABELS.map((label, index) => {
    const state = stateOf(index);
    return `<li class="${state}"${state === "on" ? ' aria-current="step"' : ""}><span class="dot">${STEP_ICONS[index]}</span><span>${label}</span></li>`;
  }).join("");
}

/* ---------- Diagnosis flow: 1. choose a vegetable ---------- */

/** Pinakbet vegetables: the professional we interviewed asked us to focus on these. */
const PINAKBET = ["ampalaya", "eggplant", "okra", "sitaw", "squash", "tomato"];

/** True while a step-to-step loading screen is showing (stops double clicks). */
let stepBusy = false;

/** Shows the loading screen, then switches to the next step of the diagnosis. */
function goToStep(text, applyChange, ms = 800) {
  if (stepBusy) return;
  stepBusy = true;
  showLoader(text, ms, () => {
    applyChange();
    render();
    stepBusy = false;
  });
}

/**
 * Longer loading screen for the result: a checklist ticks off while the plant
 * is "scanned", then the result appears. Adds its own list and removes it again.
 */
function showAnalysis(done) {
  const STAGE_MS = 700;
  const HOLD_MS = 450;
  const count = currentCheck.symptoms.size;
  const stages = [
    `Reading ${count} symptom${count === 1 ? "" : "s"}`,
    "Weighing your answers",
    "Matching likely causes",
    "Preparing your care plan",
  ];
  const total = stages.length * STAGE_MS + HOLD_MS;

  const loader = $("#loader");
  const text = $("#loader-text");
  const list = document.createElement("ul");
  list.className = "lo-steps";
  list.setAttribute("aria-hidden", "true");
  list.innerHTML = stages.map((label) => `<li><span class="lo-tick"></span>${label}</li>`).join("");
  loader.querySelector(".lo-box").insertBefore(list, loader.querySelector(".lo-bar"));

  text.textContent = "Analyzing your plant…";
  loader.style.setProperty("--lo-total", `${total}ms`);
  loader.classList.add("analyzing");
  loader.hidden = false;
  requestAnimationFrame(() => loader.classList.add("show"));

  const items = list.children;
  stages.forEach((label, index) => {
    setTimeout(() => {
      if (index > 0) items[index - 1].dataset.state = "done";
      items[index].dataset.state = "active";
    }, index * STAGE_MS);
  });
  setTimeout(() => {
    items[items.length - 1].dataset.state = "done";
    text.textContent = "Your results are ready";
  }, stages.length * STAGE_MS);

  setTimeout(() => {
    done();
    loader.classList.remove("show");
    setTimeout(() => {
      loader.hidden = true;
      loader.classList.remove("analyzing");
      loader.style.removeProperty("--lo-total");
      list.remove();
    }, 250);
  }, total);
}

/** Care questions -> result, with the analysis loading screen in between. */
function goToResult(applyChange) {
  if (stepBusy) return;
  stepBusy = true;
  showAnalysis(() => {
    applyChange();
    render();
    stepBusy = false;
  });
}

function renderPlantPicker() {
  const tile = (key) => {
    const veg = VEGETABLES[key];
    return `<button class="chip vc" data-veg="${key}"><span>${vegIcon(key)}</span><b>${veg.name}</b><small>${veg.altName !== veg.name ? veg.altName : "&nbsp;"}</small></button>`;
  };
  const others = Object.keys(VEGETABLES).filter((key) => !PINAKBET.includes(key));

  $("#app").innerHTML = `
    <h2>Which vegetable are you growing?</h2>
    <p class="mut">PlantpAI focuses on common Philippine vegetables.${beginnerTip("Pick the plant you want to check. You can change it later.")}</p>

    <section class="sg pk">
      <h3 class="sg-title">Pinakbet vegetables <span class="pk-badge">Our focus</span></h3>
      <p class="mut pk-note">These are among the easier plants to grow in Parañaque, and the ones PlantpAI knows best.</p>
      <div class="grid">${PINAKBET.map(tile).join("")}</div>
    </section>

    <section class="sg">
      <h3 class="sg-title">Other vegetables</h3>
      <div class="grid">${others.map(tile).join("")}</div>
    </section>`;

  document.querySelectorAll("[data-veg]").forEach((button) => {
    button.onclick = () => {
      const key = button.dataset.veg;
      goToStep(`Getting your ${VEGETABLES[key].name.toLowerCase()} ready…`, () => {
        resetCheck();
        currentCheck.veg = key;
      });
    };
  });
}

/* ---------- Diagnosis flow: 2. symptoms ---------- */

/** "Good to know" strip with the research facts for the chosen plant. */
function plantFactsHtml(veg) {
  const { name, type, method, temp, harvest } = VEGETABLES[veg];
  if (!type) return ""; // no research data for this plant
  const fact = (label, value) => `<div><small>${label}</small><b>${value}</b></div>`;
  return `
    <div class="facts" role="group" aria-label="About your ${name.toLowerCase()}">
      ${fact("Type", type)}${fact("How to grow", method)}${fact("Best temperature", temp)}${fact("Days to harvest", harvest)}
    </div>`;
}

function renderSymptomsStep() {
  const { veg, symptoms } = currentCheck;

  const nextLabel = () => (symptoms.size ? `Next · ${symptoms.size} selected` : "Next");

  $("#app").innerHTML = `
    <h2>What do you see on your ${VEGETABLES[veg].name.toLowerCase()}?</h2>
    <p class="mut">Select everything that applies.${beginnerTip("Look at the leaves, stems, and soil. Pick what you actually see, even if you’re not sure what it means.")}</p>
    ${plantFactsHtml(veg)}

    ${(isSprout(veg) ? SPROUT_SYMPTOM_GROUPS : SYMPTOM_GROUPS).map(({ title, keys }) => `
      <section class="cq sym">
        <div class="cq-head">
          <span class="cq-ic">${SYMPTOM_ICONS[title] || ""}</span>
          <h3>${title}</h3>
        </div>
        <div class="cq-opts sym-opts" style="--n:${Math.min(3, keys.length)}">${keys.map((key) =>
          `<button class="seg" aria-pressed="${symptoms.has(key)}" data-symptom="${key}">${SYMPTOMS[key]}</button>`
        ).join("")}</div>
      </section>`).join("")}

    <p class="err" id="error"></p>
    <div class="nav">
      <button class="btn ghost" id="change-plant">Change plant</button>
      <button class="btn" id="next-step">${nextLabel()}</button>
    </div>`;

  document.querySelectorAll("[data-symptom]").forEach((chip) => {
    chip.onclick = () => {
      const key = chip.dataset.symptom;
      if (symptoms.has(key)) symptoms.delete(key);
      else symptoms.add(key);
      chip.setAttribute("aria-pressed", symptoms.has(key));
      $("#next-step").textContent = nextLabel();
      $("#error").textContent = "";
    };
  });

  $("#change-plant").onclick = () => {
    resetCheck();
    render();
  };

  $("#next-step").onclick = () => {
    if (!symptoms.size) {
      $("#error").textContent = "Please select at least one symptom.";
      return;
    }
    goToStep("Noting your symptoms…", () => {
      currentCheck.step = STEP_DETAILS;
    });
  };
}

/* ---------- Diagnosis flow: 3 and 4. questions (details about the problem, then care) ---------- */

/**
 * One screen of required multiple-choice questions.
 * Answers go into currentCheck.care, which the rules read.
 */
function renderQuestionStep({ title, intro, tip, questions, icons, nextText, goBack, goNext, loadingText, analyze }) {
  const { care } = currentCheck;
  const factors = Object.keys(questions);

  const nextLabel = () => `${nextText} · ${factors.filter((factor) => care[factor]).length} of ${factors.length} answered`;

  $("#app").innerHTML = `
    <h2>${title}</h2>
    <p class="mut">${intro}${beginnerTip(tip)}</p>

    ${factors.map((factor) => {
      const { question, options } = questions[factor];
      return `
      <section class="cq">
        <div class="cq-head">
          <span class="cq-ic">${icons[factor]}</span>
          <h3>${question}</h3>
        </div>
        <div class="cq-opts" style="--n:${options.length}">${options.map(({ value, label }) =>
          `<button class="seg" aria-pressed="${care[factor] === value}" data-factor="${factor}" data-value="${value}">${label}</button>`
        ).join("")}</div>
      </section>`;
    }).join("")}

    <p class="err" id="error"></p>
    <div class="nav">
      <button class="btn ghost" id="back-btn">Back</button>
      <button class="btn" id="next-btn">${nextLabel()}</button>
    </div>`;

  // Every question must be answered.
  document.querySelectorAll("[data-factor]").forEach((button) => {
    button.onclick = () => {
      const { factor, value } = button.dataset;
      care[factor] = value;
      $("#error").textContent = "";
      document.querySelectorAll(`[data-factor="${factor}"]`).forEach((option) =>
        option.setAttribute("aria-pressed", care[factor] === option.dataset.value)
      );
      $("#next-btn").textContent = nextLabel();
    };
  });

  $("#back-btn").onclick = () => {
    currentCheck.step = goBack;
    render();
  };
  $("#next-btn").onclick = () => {
    if (!factors.every((factor) => care[factor])) {
      $("#error").textContent = `Please answer all ${factors.length} questions.`;
      return;
    }
    if (analyze) {
      goToResult(() => {
        currentCheck.step = goNext;
      });
      return;
    }
    if (loadingText) {
      goToStep(loadingText, () => {
        currentCheck.step = goNext;
      });
      return;
    }
    currentCheck.step = goNext;
    render();
  };
}

function renderDetailsStep() {
  renderQuestionStep({
    title: "Tell us about the problem",
    intro: "A few quick questions, like a plant doctor would ask. Answer all of them so we can judge how urgent it is.",
    tip: "Not sure? Pick the closest answer. You can always go back and change it.",
    questions: problemQuestionsFor(currentCheck.veg),
    icons: PROBLEM_ICONS,
    nextText: "Next",
    goBack: STEP_SYMPTOMS,
    goNext: STEP_CARE,
    loadingText: "Looking at your plant’s care…",
  });
}

function renderCareStep() {
  const sprout = isSprout(currentCheck.veg);
  renderQuestionStep({
    title: sprout ? "How do you look after them?" : "How do you care for it?",
    intro: `Answer all ${sprout ? "two" : "three"} so we can give you an accurate result. These tell us how you’re looking after your ${sprout ? "sprouts" : "plant"}.`,
    tip: "Not sure? Pick the closest answer. You can always go back and change it.",
    questions: careQuestionsFor(currentCheck.veg),
    icons: CARE_ICONS,
    nextText: "Diagnose",
    goBack: STEP_DETAILS,
    goNext: STEP_RESULT,
    analyze: true,
  });
}


/* ---------- Diagnosis flow: 4. result ---------- */

function matchLabel(pct) {
  if (pct >= 85) return "Strong match";
  if (pct >= 65) return "Likely";
  return "Possible";
}

function resultCardHtml({ rule, matchedSymptoms, matchedCare, score, tips, common: isCommon }, index, veg) {
  const pct = percent(score);
  const evidence = matchedSymptoms
    .map((key) => SYMPTOMS[key])
    .concat(matchedCare.map((factor) => careLabel(factor, rule.factors[factor], veg)));
  const common = isCommon
    ? `<span class="ev-chip common">Common in ${VEGETABLES[veg].name.toLowerCase()}</span>`
    : "";

  const level = pct >= 85 ? "strong" : pct >= 65 ? "likely" : "possible";

  return `
    <article class="res result-card" style="--i:${index}">
      <div class="rh">
        <div class="ring m-${level}" style="--p:${pct}"><span>${pct}%</span></div>
        <div>
          <div class="top"><h3>${rule.name}</h3><span class="tag m-${level}">${matchLabel(pct)}</span></div>
        </div>
      </div>
      <div class="ev">${common}${evidence.map((item) => `<span class="ev-chip">${item}</span>`).join("")}</div>
      <div class="todo">
        <h4><span class="ico">${RESULT_ICONS.tip}</span>What to do</h4>
        <ul>${tips.map((tip) => `<li>${tip}</li>`).join("")}</ul>
        ${rule.natural ? `<button class="btn ghost link-btn" data-fert type="button">See the natural fertilizer guide</button>` : ""}
        <p class="plan-note">Then keep up the care for ${PLAN_DAYS} days. Save this to My Garden to follow a day-by-day plan. One day of care is not enough.</p>
      </div>
      <button class="btn ghost sv" data-match="${index}"><span class="ico">${RESULT_ICONS.save}</span>Save to My Garden</button>
    </article>`;
}

/** Small line icons for the urgency card and its answer chips. */
const URG_LEVEL_ICONS = {
  low: '<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.7 2.7L16 9.5"/>',
  medium: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5V13M12 16.5h.01"/>',
  high: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9.5v4M12 17h.01"/>',
};
const URG_CHIP_ICONS = {
  noticed: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  onset: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  age: '<path d="M12 21v-9"/><path d="M12 12c0-4 3-6 7-6 0 4-3 6-7 6z"/><path d="M12 15c0-3-2-5-6-5 0 3 2 5 6 5z"/>',
  spread: '<circle cx="12" cy="12" r="9"/><path d="M12 3v9h9"/>',
  severity: '<path d="M3 12h4l3-8 4 16 3-8h4"/>',
};
const urgSvg = (paths) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;

/** Box that says how urgent the problem is, with a summary of the "doctor" answers. */
function urgencyHtml(veg, care, level) {
  const { label, text } = URGENCY[level];
  const filled = { low: 1, medium: 2, high: 3 }[level];
  const chips = Object.keys(problemQuestionsFor(veg))
    .filter((factor) => care[factor])
    .map((factor) => `<span class="ev-chip">${urgSvg(URG_CHIP_ICONS[factor] || "")}${careLabel(factor, care[factor], veg)}</span>`)
    .join("");
  return `
    <div class="urg ${level}" role="note" style="--n:${filled}">
      <div class="urg-top">
        <span class="urg-ico">${urgSvg(URG_LEVEL_ICONS[level])}</span>
        <div class="urg-main">
          <b>${label}</b>
          <p>${text}</p>
        </div>
        <span class="urg-meter" aria-hidden="true"><i></i><i></i><i></i></span>
      </div>
      <div class="ev">${chips}</div>
    </div>`;
}

async function renderResultStep() {
  const { veg, symptoms, care } = currentCheck;
  const vegName = VEGETABLES[veg].name.toLowerCase();
  const app = $("#app");
  app.innerHTML = `<p class="mut" role="status">Getting diagnosis from Python engine…</p>`;
  const loading = app.firstElementChild;
  let diagnosis;
  try {
    const response = await fetch("/api/diagnose", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ veg, symptoms: [...symptoms], care }),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    diagnosis = await response.json();
  } catch (error) {
    if (!loading.isConnected) return;
    app.innerHTML = `<p role="alert">Could not reach the Python diagnosis engine. Make sure the Flask server is running.</p><div class="nav"><button class="btn ghost" id="back-btn">Back</button><button class="btn" id="retry-btn">Retry</button></div>`;
    $("#back-btn").onclick = () => { currentCheck.step = STEP_CARE; render(); };
    $("#retry-btn").onclick = () => renderResultStep();
    return;
  }
  if (!loading.isConnected) return;
  const matches = diagnosis.matches;

  const title = matches.length ? `Possible causes for your ${vegName}` : "No match found";
  const subtitle = matches.length
    ? "Ranked by how well your answers match each rule."
    : "PlantpAI only knows the problems in its knowledge base. Try changing your answers, or ask a local nursery for help.";

  $("#app").innerHTML = `
    <div class="vh res-head">
      <span class="vbig">${vegIcon(veg)}</span>
      <div><h2>${title}</h2><p class="mut">${subtitle}</p></div>
    </div>
    ${matches.length ? urgencyHtml(veg, care, diagnosis.urgency) : ""}
    <div class="cards result-cards">${matches.map((match, index) => resultCardHtml(match, index, veg)).join("")}</div>
    <div class="nav">
      <button class="btn ghost btn-ic" id="back-btn"><span class="ico">${RESULT_ICONS.back}</span>Back</button>
      <button class="btn ghost btn-ic" id="open-garden"><span class="ico">${RESULT_ICONS.garden}</span>My Garden</button>
      <button class="btn btn-ic" id="done-btn"><span class="ico">${RESULT_ICONS.saved}</span>Done</button>
    </div>`;

  $("#back-btn").onclick = () => {
    currentCheck.step = STEP_CARE;
    render();
  };
  $("#open-garden").onclick = () => showView("garden");
  document.querySelectorAll("[data-fert]").forEach((button) => {
    button.onclick = () => showView("fertilizers");
  });
  $("#done-btn").onclick = () => {
    resetCheck();
    render();
  };

  document.querySelectorAll(".sv").forEach((button) => {
    button.onclick = () => {
      const { rule, score, tips } = matches[Number(button.dataset.match)];
      const garden = loadGarden();

      garden.unshift({
        id: Date.now(),
        veg,
        date: new Date().toISOString(),
        cause: rule.name,
        pct: percent(score),
        tips: [...tips],
        done: tips.map(() => false), // one checkbox per "do this first" step
        status: "started",
        start: toLocalISO(new Date()), // Day 1 of the care plan
        days: PLAN_DAYS,
        checked: {}, // day number -> true when that day's care was done
        weekly: {},  // week check-in day -> "better" | "same" | "worse"
      });
      saveGarden(garden);

      button.innerHTML = `<span class="ico">${RESULT_ICONS.saved}</span>Saved · ${PLAN_DAYS}-day plan started`;
      button.disabled = true;
      button.classList.add("saved");
      button.closest(".res").classList.add("saved-card");
    };
  });
}

/* ---------- My Garden ---------- */

/* ---------- Floating views (My Garden, Natural fertilizers, Accuracy test) ---------- */

/** These screens float over the page on a transparent, blurred panel. */
const FLOAT_VIEWS = {
  garden: () => renderGarden(),
  fertilizers: () => renderFertilizers(),
  tests: () => renderAccuracyTests(),
};

let viewReturnFocus = null;

/** Closes the floating view (X button, tap outside, Escape) and goes back to the page underneath. */
function dismissView() {
  if (!document.getElementById("view-float")) return;
  session.view = null;
  closeViewFloat();
  if (session.user) renderAccountMenu();
}

function closeViewFloat() {
  const float = document.getElementById("view-float");
  if (!float) return;
  document.body.classList.remove("vf-open");
  float.removeAttribute("id"); // so a new view can open right away
  float.classList.add("out");
  const remove = () => float.remove();
  float.addEventListener("animationend", remove, { once: true });
  setTimeout(remove, 400); // fallback (e.g. reduced motion)
  if (viewReturnFocus && viewReturnFocus.isConnected && viewReturnFocus.focus) viewReturnFocus.focus();
  viewReturnFocus = null;
}

/**
 * The content area of the floating panel for a view. Opens the panel the first
 * time and reuses it on redraws (ticking a box in My Garden), so it doesn't flash.
 */
function viewBody(name) {
  let float = document.getElementById("view-float");

  if (!float) {
    viewReturnFocus = document.activeElement;
    float = document.createElement("div");
    float.id = "view-float";
    float.setAttribute("role", "dialog");
    float.setAttribute("aria-modal", "true");
    float.innerHTML = `
      <div class="vf-panel">
        <button class="pf-x" id="vf-x" type="button" aria-label="Close">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
        </button>
        <div class="vf-body" id="vf-body"></div>
      </div>`;
    document.body.appendChild(float);
    document.body.classList.add("vf-open");

    float.querySelector("#vf-x").onclick = dismissView;
    float.addEventListener("pointerdown", (event) => {
      if (event.target === float) dismissView();
    });
    float.querySelector("#vf-x").focus({ preventScroll: true });
  }

  float.dataset.view = name;
  float.setAttribute("aria-label", { garden: "My Garden", fertilizers: "Natural fertilizers", tests: "Accuracy test" }[name]);
  return float.querySelector("#vf-body");
}

function gardenEntryHtml(entry, index) {
  const veg = VEGETABLES[entry.veg];
  const savedOn = new Date(entry.date).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });

  // --- where are we in the care plan? ---
  const total = entry.days;
  const today = dayNumber(entry);
  const finished = today > total;
  const checkedCount = Array.from({ length: total }, (_, i) => i + 1).filter((d) => entry.checked[d]).length;
  const progress = percent(checkedCount / total);
  const lastPastDay = finished ? total : today - 1;
  let missed = 0;
  for (let d = 1; d <= lastPastDay; d++) if (!entry.checked[d]) missed++;

  let nudge;
  let nudgeClass = "";
  if (finished) {
    nudge = `Plan finished: ${checkedCount} of ${total} days checked. Keep up the routine, or add 7 more days if your plant is still recovering.`;
  } else if (missed >= 2) {
    nudge = `You missed ${missed} days. Plants need regular care, so try to check in every day.`;
    nudgeClass = " warn";
  } else if (!entry.checked[today]) {
    nudge = "Today’s care isn’t done yet.";
  } else {
    nudge = "Today’s care is done. See you tomorrow!";
    nudgeClass = " good";
  }

  // --- day strip: done / missed / today / later ---
  const dayChips = Array.from({ length: total }, (_, i) => i + 1).map((d) => {
    const state = entry.checked[d] ? "done" : d < today ? "missed" : d === today ? "pending" : "later";
    const word = { done: "done", missed: "missed", pending: "today, not done yet", later: "not yet" }[state];
    return `<button class="dchip ${state}${d === today ? " now" : ""}" data-day-entry="${index}" data-day="${d}"${d > today ? " disabled" : ""} aria-label="Day ${d}: ${word}" aria-pressed="${!!entry.checked[d]}">${d}</button>`;
  }).join("");

  // --- today's routine ---
  const routine = CARE_ROUTINES[PLAN_CATEGORY[entry.cause] || "general"];
  const todayDone = !!entry.checked[today];
  const todayHtml = finished ? "" : `
    <div class="plan-today">
      <h4><span class="ico">${GARDEN_ICONS.calendar}</span>Today’s care · Day ${today}</h4>
      <ul class="plain">${routine.daily.map((task) => `<li>${task}</li>`).join("")}</ul>
      ${(today - 1) % 7 === 0 ? `<p class="plan-week"><b>This week:</b> ${routine.weekly}</p>` : ""}
      <button class="btn btn-ic day-btn${todayDone ? " on" : ""}" data-day-entry="${index}" data-day="${today}" aria-pressed="${todayDone}">
        <span class="ico">${GARDEN_ICONS.check}</span>${todayDone ? "Done for today" : "Mark today as done"}
      </button>
    </div>`;

  // --- weekly check-in ---
  const checkpoints = [];
  for (let week = 7; week <= total; week += 7) checkpoints.push(week);
  const due = checkpoints.find((week) => today >= week && !entry.weekly[week]);
  const answered = checkpoints.filter((week) => entry.weekly[week]);
  const weeklyHtml = `
    ${due ? `
    <div class="wk">
      <b>Week ${due / 7} check-in</b>
      <p>How is your plant now, compared with Day 1?</p>
      <div class="wk-btns">${Object.entries(WEEK_LABELS).map(([value, label]) =>
        `<button class="btn ghost wk-${value}" data-wk-entry="${index}" data-wk-day="${due}" data-wk="${value}">${label}</button>`
      ).join("")}</div>
    </div>` : ""}
    ${answered.length ? `<div class="ev wk-done">${answered.map((week) =>
      `<span class="ev-chip wk-${entry.weekly[week]}">Week ${week / 7}: ${WEEK_LABELS[entry.weekly[week]]}</span>`).join("")}</div>` : ""}
    ${answered.length && entry.weekly[answered[answered.length - 1]] === "worse"
      ? `<p class="plan-note">Not getting better? Run a new check. The cause may be different.</p>` : ""}`;

  // --- "do these first" steps ---
  const doneCount = entry.done.filter(Boolean).length;
  const checklist = entry.tips.map((tip, step) => `
    <li>
      <label>
        <input type="checkbox" data-entry="${index}" data-step="${step}"${entry.done[step] ? " checked" : ""}>
        <span class="ck-box">${GARDEN_ICONS.check}</span>
        <span class="ck-text">${escapeHtml(tip)}</span>
      </label>
    </li>`).join("");

  const statusOptions = Object.entries(GARDEN_STATUS).map(([key, label]) =>
    `<option value="${key}"${entry.status === key ? " selected" : ""}>${label}</option>`
  ).join("");

  return `
    <article class="res ge" data-status="${entry.status}">
      <div class="ge-head">
        <span class="ge-badge">${vegIcon(entry.veg)}</span>
        <div class="ge-title">
          <h3>${escapeHtml(entry.cause)}</h3>
          <small><span class="ico">${GARDEN_ICONS.calendar}</span>${veg.name} · started ${savedOn} · ${entry.pct}% match</small>
        </div>
        <span class="tag st" data-status="${entry.status}">${GARDEN_STATUS[entry.status]}</span>
      </div>

      <div class="ge-prog">
        <div class="ge-day"><b>${finished ? "Plan finished" : `Day ${today} of ${total}`}</b><span>${checkedCount} of ${total} days checked</span></div>
        <div class="bar"><i style="width:${progress}%"></i></div>
        <p class="nudge${nudgeClass}">${nudge}</p>
      </div>

      <div class="ge-grid">
        <div class="ge-col">
          ${weeklyHtml}
          ${todayHtml}
        </div>
        <div class="ge-col">
          <div class="dstrip">
            <h4>Care days</h4>
            <div class="days" role="group" aria-label="Care days">${dayChips}</div>
            <small class="mut">Green = done · Red = missed · Tap a day to change it</small>
          </div>

          <div class="first">
            <h4>Do these first <span>${doneCount} of ${entry.done.length}</span></h4>
            <ul class="ck">${checklist}</ul>
          </div>
        </div>
      </div>

      <div class="ge-foot">
        <select data-status-entry="${index}" aria-label="Status">${statusOptions}</select>
        ${today >= total ? `<button class="btn ghost" data-extend="${index}">Add 7 more days</button>` : ""}
        <button class="btn ghost icon-btn" data-delete="${index}" aria-label="Delete entry">${GARDEN_ICONS.trash}</button>
      </div>
    </article>`;
}

/** Which group of plans My Garden shows: all | active | better | done. */
let gardenFilter = "all";

const GARDEN_FILTERS = {
  all: { label: "All", match: () => true },
  active: { label: "Active", match: (status) => status === "started" || status === "progress" },
  better: { label: "Improving", match: (status) => status === "better" },
  done: { label: "Recovered", match: (status) => status === "done" },
};

function renderGarden() {
  const garden = loadGarden();
  const countOf = (key) => garden.filter((entry) => GARDEN_FILTERS[key].match(entry.status)).length;
  const gstat = (number, label, cls = "") => `<div class="tr-stat ${cls}"><b>${number}</b><span>${label}</span></div>`;
  const guestNote = session.user.guest ? " Guest saves are lost when you leave." : "";

  viewBody("garden").innerHTML = `
    <div class="vh">
      <span class="vbig">${GARDEN_ICONS.pot}</span>
      <div><h2>My Garden</h2><p class="mut">Follow a day-by-day care plan for each problem. Steady care over days and weeks matters more than one big fix.${guestNote}</p></div>
    </div>
    ${garden.length ? `
    <div class="tr-stats">
      ${gstat(countOf("active"), "Active plans")}
      ${gstat(countOf("better"), "Improving", "warn")}
      ${gstat(countOf("done"), "Recovered", "ok")}
    </div>
    <div class="tabs tr-filter" role="group" aria-label="Filter plans">${Object.entries(GARDEN_FILTERS).map(([key, { label }]) =>
      `<button class="${gardenFilter === key ? "on" : ""}" data-gf="${key}" aria-pressed="${gardenFilter === key}">${label} · ${countOf(key)}</button>`).join("")}</div>` : ""}
    ${garden.length
      ? `<div class="cards ge-cards">${garden.map(gardenEntryHtml).join("")}</div>
         <p class="tr-empty" id="ge-empty" hidden>No plans in this group yet.</p>`
      : `<div class="empty">
           <span class="empty-ic">${GARDEN_ICONS.pot}</span>
           <h3>Nothing saved yet</h3>
           <p class="mut">Run a check and tap “Save to My Garden” to track your care steps here.</p>
         </div>`}
    <div class="nav"><span></span><button class="btn btn-ic" id="new-check"><span class="ico">${GARDEN_ICONS.plus}</span>New check</button></div>`;

  /** Show only the plans in the chosen group. */
  const applyGardenFilter = () => {
    const { match } = GARDEN_FILTERS[gardenFilter];
    let shown = 0;
    document.querySelectorAll(".ge-cards .ge").forEach((card) => {
      card.hidden = !match(card.dataset.status);
      if (!card.hidden) shown++;
    });
    const empty = $("#ge-empty");
    if (empty) empty.hidden = shown > 0;
  };
  document.querySelectorAll("[data-gf]").forEach((button) => {
    button.onclick = () => {
      gardenFilter = button.dataset.gf;
      document.querySelectorAll("[data-gf]").forEach((other) => {
        other.classList.toggle("on", other === button);
        other.setAttribute("aria-pressed", other === button);
      });
      applyGardenFilter();
    };
  });
  applyGardenFilter();

  /** Load, change and save the garden, then redraw. */
  const updateGarden = (change) => {
    const current = loadGarden();
    change(current);
    saveGarden(current);
    renderGarden();
  };

  document.querySelectorAll("input[type=checkbox]").forEach((box) => {
    box.onchange = () => updateGarden((list) => {
      const entry = list[Number(box.dataset.entry)];
      entry.done[Number(box.dataset.step)] = box.checked;
      if (entry.status === "started" && entry.done.some(Boolean)) entry.status = "progress"; // first tick = in progress
    });
  });

  // Tick a day of the care plan (today, or a past day that was forgotten)
  document.querySelectorAll("[data-day-entry]").forEach((button) => {
    button.onclick = () => updateGarden((list) => {
      const entry = list[Number(button.dataset.dayEntry)];
      const day = Number(button.dataset.day);
      if (entry.checked[day]) delete entry.checked[day];
      else entry.checked[day] = true;
      if (entry.status === "started" && Object.keys(entry.checked).length) entry.status = "progress";
    });
  });

  // Weekly check-in: how is the plant now?
  document.querySelectorAll("[data-wk-entry]").forEach((button) => {
    button.onclick = () => updateGarden((list) => {
      const entry = list[Number(button.dataset.wkEntry)];
      const week = Number(button.dataset.wkDay);
      entry.weekly[week] = button.dataset.wk;
      if (button.dataset.wk === "better" && entry.status !== "done") {
        entry.status = week >= entry.days ? "done" : "better"; // better at the last check-in = recovered
      } else if (button.dataset.wk === "worse") {
        entry.status = "progress";
      } else if (entry.status === "started") {
        entry.status = "progress";
      }
    });
  });

  document.querySelectorAll("[data-extend]").forEach((button) => {
    button.onclick = () => updateGarden((list) => {
      list[Number(button.dataset.extend)].days += 7;
    });
  });

  document.querySelectorAll("[data-status-entry]").forEach((select) => {
    select.onchange = () => updateGarden((list) => {
      list[Number(select.dataset.statusEntry)].status = select.value;
    });
  });

  document.querySelectorAll("[data-delete]").forEach((button) => {
    button.onclick = () => updateGarden((list) => {
      list.splice(Number(button.dataset.delete), 1);
    });
  });

  $("#new-check").onclick = () => {
    resetCheck();
    session.view = null;
    render();
  };
}

/* ---------- Natural fertilizers (guide) ---------- */

const NATURAL_FERTILIZERS = [
  {
    name: "Fish amino acid",
    good: "A natural nitrogen boost for leafy growth, yellowing leaves and poor growth.",
    get: "Made from fish scraps (heads, bones, guts) and brown sugar, which are cheap or free at home.",
    how: [
      "Mix fish scraps with brown sugar, about 1 part sugar to 1 part fish by weight, in a container.",
      "Cover with a cloth (not airtight) and keep it in the shade for about 2–4 weeks, stirring now and then, until the fish has turned into liquid.",
      "Strain it. Mix it very weak: start with about 1 part to 500 parts water (around 2 teaspoons in 5 liters).",
      "Water the soil or spray the leaves in the morning or late afternoon, every 1–2 weeks. Test a few leaves first.",
    ],
    care: "It smells strong, so keep it covered. A mix that is too strong can burn the leaves.",
  },
  {
    name: "Compost",
    good: "All-round soil food. Helps with poor growth, pale leaves and tired soil.",
    get: "Made from kitchen scraps (fruit and vegetable peels, eggshells), dry leaves and garden trimmings.",
    how: [
      "Layer wet scraps and dry leaves in a bin or pile, and turn it about once a week.",
      "It is ready in about 2–3 months, when it is dark, crumbly and smells like soil.",
      "Mix a handful into the soil, or spread a thin layer around the plant.",
    ],
    care: "Don’t add meat, oily food or diseased plant parts.",
  },
  {
    name: "Vermicast (worm castings)",
    good: "Gentle feed for seedlings and potted plants. Also gives small amounts of micronutrients such as iron.",
    get: "Sold by local farms and garden shops, or made in a small worm bin.",
    how: [
      "Mix a small handful into the soil of each pot, or mix it into the soil when planting.",
      "Or sprinkle a thin layer on top of the soil and water it in.",
    ],
    care: "It is mild, so it is hard to overdo, but don’t pile it against the stem.",
  },
  {
    name: "Well-rotted manure",
    good: "Strong feed for hungry plants such as tomato, eggplant and okra.",
    get: "Chicken, goat or cow manure from a local farm, often cheap.",
    how: [
      "Use only manure that has been composted for several months until it is dark and has no sharp smell.",
      "Mix a small amount into the soil before planting, or work a thin layer in around the plant.",
    ],
    care: "Fresh manure can burn roots and carry germs. Keep it away from leaves you will eat.",
  },
];

function renderFertilizers() {
  viewBody("fertilizers").innerHTML = `
    <div class="vh">
      <span class="vbig">${NAV_ICONS.fert}</span>
      <div>
        <h2>Natural fertilizers</h2>
        <p class="mut">Recommended by the plant professional we interviewed. They are made from things you may already have, so they cost less than store-bought chemical fertilizers.</p>
      </div>
    </div>

    <div class="cards">${NATURAL_FERTILIZERS.map(({ name, good, get, how, care }) => `
      <article class="res fert">
        <h3>${name}</h3>
        <p class="fert-good">${good}</p>
        <p><b>Where to get it:</b> ${get}</p>
        <div class="todo">
          <h4><span class="ico">${RESULT_ICONS.tip}</span>How to use it</h4>
          <ul>${how.map((step) => `<li>${step}</li>`).join("")}</ul>
        </div>
        <p class="plan-note"><b>Be careful:</b> ${care}</p>
      </article>`).join("")}
    </div>

    <p class="mut pf-note">Amounts are a starting point. Feed on a schedule for a few weeks, and ask your local agriculture office to confirm the right mix for your plant. If leaves curl or turn brown after feeding, rinse the soil with plain water and wait 2 weeks.</p>
    <div class="nav"><span></span><button class="btn btn-ic" id="fert-new"><span class="ico">${GARDEN_ICONS.plus}</span>New check</button></div>`;

  $("#fert-new").onclick = () => {
    resetCheck();
    session.view = null;
    render();
  };
}

/* ---------- Accuracy test ---------- */

const TEST_ICONS = {
  pass: lineIcon(`<path d="M5 12.5l4.5 4.5L19 7.5"/>`),
  fail: lineIcon(`<path d="M6 6l12 12M18 6L6 18"/>`),
};

function testCaseHtml({ test, results, topPassed }) {
  const chips = (items, cls = "") =>
    `<div class="ev">${items.map((text) => `<span class="ev-chip ${cls}">${escapeHtml(text)}</span>`).join("")}</div>`;
  const symptoms = test.symptoms.map((key) => SYMPTOMS[key]);
  const answers = Object.entries(test.care || {}).map(([factor, value]) => careLabel(factor, value, test.veg));
  const expected = test.expected || (test.notExpected ? "not " + test.notExpected : "no match (out of scope)");

  // Ranked results: the first one is what the user would see on top
  const ranked = results.length
    ? `<ol class="tc-rank">${results.map((name, index) => {
        const cls = [index === 0 ? (topPassed ? "top ok" : "top bad") : "", name === test.expected ? "exp" : ""].join(" ").trim();
        return `<li class="${cls}"><span>${index + 1}</span>${escapeHtml(name)}</li>`;
      }).join("")}</ol>`
    : `<span class="tc-none">No match</span>`;

  return `
    <article class="tc ${topPassed ? "pass" : "fail"}" data-pass="${topPassed}" data-veg="${test.veg}">
      <div class="tc-head">
        <span class="tc-badge">${vegIcon(test.veg)}</span>
        <h3>${VEGETABLES[test.veg].name}</h3>
        <span class="tc-status">${TEST_ICONS[topPassed ? "pass" : "fail"]}${topPassed ? "Pass" : "Fail"}</span>
      </div>
      <div class="tc-sec"><span class="tc-lab">Symptoms</span>${chips(symptoms)}</div>
      ${answers.length ? `<div class="tc-sec"><span class="tc-lab">Care answers</span>${chips(answers, "soft")}</div>` : ""}
      <div class="tc-box">
        <div class="tc-row"><span class="tc-lab">Expected</span><b>${escapeHtml(expected)}</b></div>
        <div class="tc-row"><span class="tc-lab">Result</span>${ranked}</div>
      </div>
    </article>`;
}

async function renderAccuracyTests() {
  const body = viewBody("tests");
  body.innerHTML = `<p class="mut" role="status">Running Python accuracy tests…</p>`;
  const loading = body.firstElementChild;
  let outcomes;
  try {
    const response = await fetch("/api/tests");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    outcomes = await response.json();
  } catch (error) {
    if (!loading.isConnected || session.view !== "tests") return;
    body.innerHTML = `<p role="alert">Could not run the Python accuracy tests. Check the Flask server.</p><button class="btn" id="retry-tests">Retry</button>`;
    $("#retry-tests").onclick = () => renderAccuracyTests();
    return;
  }
  if (!loading.isConnected || session.view !== "tests") return;
  const total = outcomes.length;
  const topPassed = outcomes.filter((o) => o.topPassed).length;
  const inTopThree = outcomes.filter((o) => o.inTopThree).length;
  const failed = total - topPassed;
  const score = percent(topPassed / total);
  const stat = (number, label, cls = "") => `<div class="tr-stat ${cls}"><b>${number}</b><span>${label}</span></div>`;

  viewBody("tests").innerHTML = `
    <div class="vh">
      <div class="ring" style="--p:${score}"><span>${score}%</span></div>
      <div>
        <h2>Accuracy test</h2>
        <p class="mut">How often the right answer comes out on top, checked against ${total} test cases.</p>
      </div>
    </div>

    <div class="tr-stats">
      ${stat(topPassed, "Right answer first", "ok")}
      ${stat(inTopThree, "In the top 3")}
      ${stat(failed, "Need work", failed ? "bad" : "")}
    </div>

    <div class="tr-split" role="img" aria-label="${topPassed} passed, ${failed} failed">
      <i class="ok" style="width:${percent(topPassed / total)}%"></i><i class="bad" style="width:${percent(failed / total)}%"></i>
    </div>

    <div class="tr-bar">
      <div class="tabs tr-filter" role="group" aria-label="Filter test cases">
        <button class="on" data-f="all" aria-pressed="true">All · ${total}</button>
        <button data-f="pass" aria-pressed="false">Passed · ${topPassed}</button>
        <button data-f="fail" aria-pressed="false">Failed · ${failed}</button>
      </div>
      <select id="tr-veg" aria-label="Filter by plant">
        <option value="all">All plants</option>
        ${[...new Set(outcomes.map((o) => o.test.veg))].map((key) => `<option value="${key}">${VEGETABLES[key].name}</option>`).join("")}
      </select>
    </div>

    <div class="cards">${outcomes.map(testCaseHtml).join("")}</div>
    <p class="tr-empty" id="tr-empty" hidden>No test cases match this filter.</p>
    <p class="mut small">Expected answers come from common gardening guidance. Failed cases show where the rules need improvement.</p>
    <div class="nav"><span></span><button class="btn" id="tests-back">Back</button></div>`;

  // Two filters work together: pass / fail and plant
  let resultFilter = "all";
  const applyTestFilters = () => {
    const plant = $("#tr-veg").value;
    let shown = 0;
    document.querySelectorAll(".tc").forEach((card) => {
      const passed = card.dataset.pass === "true";
      const okResult = resultFilter === "all" || (resultFilter === "pass" ? passed : !passed);
      const okPlant = plant === "all" || card.dataset.veg === plant;
      card.hidden = !(okResult && okPlant);
      if (!card.hidden) shown++;
    });
    $("#tr-empty").hidden = shown > 0;
  };
  document.querySelectorAll("[data-f]").forEach((button) => {
    button.onclick = () => {
      resultFilter = button.dataset.f;
      document.querySelectorAll("[data-f]").forEach((other) => {
        other.classList.toggle("on", other === button);
        other.setAttribute("aria-pressed", other === button);
      });
      applyTestFilters();
    };
  });
  $("#tr-veg").onchange = applyTestFilters;

  $("#tests-back").onclick = () => {
    session.view = null;
    render();
  };
}

/* ==========================================================================
   7. ROUTER
   render() decides which screen to show from the current state, in this order:
   logged out -> login | no profile yet (or editing) -> onboarding
   -> garden / tests views -> diagnosis flow (picker, symptoms, care, result).
   ========================================================================== */

/** True for one draw after render(): lets animateMeters() know this is a new screen, not a small refresh. */
let animateMeterNext = false;

/**
 * Percentage rings count up and fill; progress bars grow from empty.
 * Only runs when a screen is opened, so ticking a box in My Garden
 * (which redraws the cards) doesn't replay it.
 */
function animateMeters() {
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const animate = animateMeterNext && !reduce;
  animateMeterNext = false;
  if (!animate) return;

  const DURATION = 1100;
  // Wait a little longer if a loading screen is still fading out
  const base = $("#loader").hidden ? 150 : 450;

  document.querySelectorAll("#app .ring, #view-float .ring").forEach((ring, index) => {
    const target = Number(ring.style.getPropertyValue("--p")) || 0;
    const label = ring.querySelector("span");
    ring.style.setProperty("--p", 0);
    label.textContent = "0%";
    const start = performance.now() + base + index * 120;
    const tick = (now) => {
      const t = Math.min(Math.max((now - start) / DURATION, 0), 1);
      const value = target * (1 - Math.pow(1 - t, 3)); // ease out
      ring.style.setProperty("--p", value);
      label.textContent = `${Math.round(value)}%`;
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });

  document.querySelectorAll("#app .bar i, #view-float .bar i").forEach((bar, index) => {
    const target = bar.style.width;
    bar.style.transition = "none";
    bar.style.width = "0%";
    bar.getBoundingClientRect(); // apply the empty state before animating
    bar.style.transition = `width 1s cubic-bezier(0.2, 0.8, 0.2, 1) ${base + index * 80}ms`;
    bar.style.width = target;
  });
}

function render() {
  animateMeterNext = true;
  renderScreen();
  animateMeters();
}

function renderScreen() {
  closeProfile();
  document.body.classList.toggle("auth", !session.user);
  document.body.classList.remove("in-check"); // set again by renderDiagnosisFlow once a vegetable is chosen

  // The side menu only shows once the user has a profile (not during login or setup).
  const hasProfile = !!(session.user && session.user.profile && !session.editingProfile);
  document.body.classList.toggle("has-side", hasProfile);
  const onboarding = !!session.user && !hasProfile;
  document.body.classList.toggle("onboarding", onboarding);
  setHero(onboarding);
  setDrawer(false);

  if (!session.user) {
    closeViewFloat();
    return renderAuth();
  }
  if (!hasProfile) {
    closeViewFloat();
    return renderOnboarding();
  }

  renderAccountMenu();

  // The page underneath always shows the diagnosis flow; garden / fertilizers / tests float over it.
  renderDiagnosisFlow();
  if (FLOAT_VIEWS[session.view]) FLOAT_VIEWS[session.view]();
  else closeViewFloat();
}

function renderDiagnosisFlow() {
  // Once a vegetable is chosen, the profile header steps aside so the questions get the screen
  document.body.classList.toggle("in-check", !!currentCheck.veg);
  renderProgressSteps();
  if (!FLOAT_VIEWS[session.view]) window.scrollTo({ top: 0 });

  if (!currentCheck.veg) return renderPlantPicker();

  switch (currentCheck.step) {
    case STEP_SYMPTOMS:
      return renderSymptomsStep();
    case STEP_DETAILS:
      return renderDetailsStep();
    case STEP_CARE:
      return renderCareStep();
    default:
      return renderResultStep();
  }
}


/* ==========================================================================
   8. START
   ========================================================================== */

const savedTheme = storage.get(THEME_KEY);
if (savedTheme === "light" || savedTheme === "dark") document.documentElement.dataset.theme = savedTheme;
{
  const capLogo = document.querySelector(".cap-logo");
  if (capLogo) capLogo.src = LOGO_LIGHT; // the photo panel is always dark
}

restoreSession();
render();
/**
 * Login screen: scale the card to the free space in the window.
 * It grows on tall screens and shrinks only when it would not fit, so the page
 * never scrolls. Phones and very short windows keep the normal layout.
 */
(function fitAuthCard() {
  const card = document.getElementById("app");
  if (!card || !("ResizeObserver" in window)) return;

  const MIN_SCALE = 0.6;
  const MAX_SCALE = 1.35;
  const desktop = window.matchMedia("(min-width: 801px) and (min-height: 460px)");
  let frame = 0;

  function apply() {
    frame = 0;
    if (!document.body.classList.contains("auth") || !desktop.matches) {
      card.style.scale = "";
      return;
    }
    const height = card.offsetHeight; // layout size: not changed by the scale below
    const width = card.offsetWidth;
    if (!height || !width) return;

    let scale = Math.min(MAX_SCALE, (window.innerHeight - 24) / height);
    if (scale > 1) scale = Math.min(scale, Math.max(1, (window.innerWidth * 0.5) / width)); // do not swallow the photo
    scale = Math.max(MIN_SCALE, scale);
    card.style.scale = Math.abs(scale - 1) < 0.01 ? "" : scale.toFixed(3);
  }

  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(apply);
  };

  new ResizeObserver(schedule).observe(card);
  new MutationObserver(schedule).observe(document.body, { attributes: true, attributeFilter: ["class"] });
  window.addEventListener("resize", schedule);
  schedule();
})();