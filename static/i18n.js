(function () {
  "use strict";

  const LANG_KEY = "pp_lang";
  const LANGS = ["en", "fil"];

  /* ---------- Saved choice (or the device language the first time) ---------- */

  function initialLang() {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (LANGS.includes(saved)) return saved;
    } catch (error) { /* storage unavailable */ }
    const device = (navigator.language || "").toLowerCase();
    return device.startsWith("fil") || device.startsWith("tl") ? "fil" : "en";
  }

  let lang = initialLang();

  /* ---------- Vegetable names ---------- */

  /** English name (lowercase) -> Filipino name (lowercase), used inside sentences. */
  const VEG_LOWER = {
    "tomato": "kamatis",
    "chili": "sili",
    "eggplant": "talong",
    "okra": "okra",
    "bitter gourd": "ampalaya",
    "string beans": "sitaw",
    "pechay": "pechay",
    "kangkong": "kangkong",
    "squash": "kalabasa",
    "moringa": "malunggay",
    "spring onion": "sibuyas na dahon",
    "mung beans": "monggo",
  };
  const vegLower = (name) => VEG_LOWER[name.toLowerCase()] || name;

  /* ---------- Exact translations: English text -> Filipino text ---------- */

  const DICT = new Map(Object.entries({
    /* Vegetable cards: names swap with their local names */
    "Tomato": "Kamatis", "Kamatis": "Tomato",
    "Chili": "Sili", "Sili": "Chili",
    "Eggplant": "Talong", "Talong": "Eggplant",
    "Bitter gourd": "Ampalaya", "Ampalaya": "Bitter gourd",
    "String beans": "Sitaw", "Sitaw": "String beans",
    "Squash": "Kalabasa", "Kalabasa": "Squash",
    "Moringa": "Malunggay", "Malunggay": "Moringa",
    "Spring onion": "Sibuyas na dahon", "Sibuyas": "Spring onion",
    "Mung beans": "Monggo", "Monggo": "Mung beans",

    /* Plant facts */
    "Type": "Uri",
    "How to grow": "Paraan ng pagtatanim",
    "Best temperature": "Pinakamainam na temperatura",
    "Days to harvest": "Araw bago anihin",
    "Fruiting": "Namumunga",
    "Vine": "Baging",
    "Leafy": "Madahon",
    "Leafy / stem": "Madahon / tangkay",
    "Sprout": "Usbong",
    "Edible landscaping or container": "Nakakaing landscaping o sa lalagyan",
    "Jar or tray sprouting": "Pagtutubo sa garapon o tray",
    "60–90 days from transplant": "60–90 araw mula sa paglilipat-tanim",
    "75–100 days": "75–100 araw",
    "70–90 days from transplant": "70–90 araw mula sa paglilipat-tanim",
    "55–65 days": "55–65 araw",
    "60–80 days from sowing": "60–80 araw mula sa pagtatanim ng binhi",
    "30–45 days": "30–45 araw",
    "30–45 days from cuttings, 50–60 days from seed": "30–45 araw mula sa pinutol na sanga, 50–60 araw mula sa binhi",
    "Leaves 6–8 months, pods 8–12 months from cutting": "Dahon: 6–8 buwan, bunga: 8–12 buwan mula sa pinutol na sanga",
    "4–6 months": "4–6 na buwan",
    "2–3 days for sprouts, 60–75 days from dry seeds": "2–3 araw para sa usbong, 60–75 araw mula sa tuyong binhi",

    /* Symptoms */
    "Yellow leaves": "Naninilaw na dahon",
    "Wilting or drooping": "Nalalanta o lumulupaypay",
    "Brown spots": "Kayumangging batik",
    "Brown leaf tips": "Kayumangging dulo ng dahon",
    "Poor growth": "Mabagal o hindi lumalaki",
    "Leaves dropping": "Nalalagas na dahon",
    "White powder on leaves": "Puting pulbos sa dahon",
    "Tiny insects or sticky leaves": "Maliliit na insekto o malagkit na dahon",
    "Long, stretched stems": "Mahaba at nag-uunat na tangkay",
    "Pale or faded leaves": "Namumutla o kumukupas na dahon",
    "Curling leaves": "Kumukulot na dahon",
    "Mushy stem or black roots": "Malambot na tangkay o itim na ugat",
    "Holes or chewed leaves": "May butas o kinagat na dahon",
    "Flowers falling off, no fruit": "Nalalagas ang bulaklak, walang bunga",
    "Dark or sunken spot on fruit": "Maitim o lubog na batik sa bunga",
    "Purple or darkened leaves": "Lila o umitim na dahon",
    "Bleached, papery or dead patches": "Namumuti, manipis na parang papel, o patay na bahagi",
    "Droops in the hot afternoon, recovers by evening": "Lumulupaypay sa mainit na hapon, bumabawi pagsapit ng gabi",
    "Foul or sour smell": "Mabaho o maasim na amoy",
    "Slimy or brown sprouts": "Malapot o kayumangging usbong",
    "Dry or shriveled sprouts": "Tuyo o kulubot na usbong",

    /* Symptom groups */
    "Leaves": "Mga dahon",
    "Whole plant": "Buong halaman",
    "Stems & roots": "Tangkay at ugat",
    "Pests & mold": "Peste at amag",
    "Flowers & fruit": "Bulaklak at bunga",
    "Sprouts (jar or tray)": "Usbong (garapon o tray)",

    /* Care questions */
    "How often do you water?": "Gaano kadalas kang magdilig?",
    "Almost daily": "Halos araw-araw",
    "Every 2–3 days to weekly": "Tuwing 2–3 araw hanggang isang beses sa isang linggo",
    "Rarely (2+ weeks)": "Bihira (2 linggo o higit pa)",
    "How much sunlight does it get?": "Gaano karaming sikat ng araw ang natatanggap nito?",
    "Shade, or under 6 hours of direct sun": "Lilim, o wala pang 6 na oras ng direktang araw",
    "About 6 hours of sun, or bright light": "Mga 6 na oras ng araw, o maliwanag na ilaw",
    "Strong, direct sun most of the day": "Matinding direktang araw halos buong araw",
    "How does the soil feel?": "Ano ang pakiramdam ng lupa?",
    "Stays wet for days": "Basa nang ilang araw",
    "Dries in a few days": "Natutuyo sa loob ng ilang araw",
    "Bone dry or cracked": "Tuyong-tuyo o may bitak",

    /* Problem ("doctor") questions */
    "When did you first notice the problem?": "Kailan mo unang napansin ang problema?",
    "In the last few days": "Nitong nakaraang ilang araw",
    "Noticed recently": "Kamakailan lang napansin",
    "1–2 weeks ago": "1–2 linggo na ang nakalipas",
    "Noticed 1–2 weeks ago": "Napansin 1–2 linggo na ang nakalipas",
    "More than 2 weeks ago": "Mahigit 2 linggo na ang nakalipas",
    "Noticed 2+ weeks ago": "Napansin mahigit 2 linggo na ang nakalipas",
    "Was the damage sudden or gradual?": "Biglaan ba o unti-unti ang pinsala?",
    "Sudden (overnight or in 1–2 days)": "Biglaan (magdamag o sa loob ng 1–2 araw)",
    "Sudden onset": "Biglaang simula",
    "Gradual (slowly getting worse)": "Unti-unti (dahan-dahang lumalala)",
    "Gradual onset": "Unti-unting simula",
    "How old is the plant?": "Gaano na katanda ang halaman?",
    "Seedling (under 3 weeks)": "Punla (wala pang 3 linggo)",
    "Seedling": "Punla",
    "Growing (3–8 weeks)": "Lumalaki (3–8 linggo)",
    "Growing plant": "Lumalaking halaman",
    "Mature (over 8 weeks)": "Malaki na (mahigit 8 linggo)",
    "Mature plant": "Malaking halaman",
    "How much of the plant is affected?": "Gaano karami sa halaman ang apektado?",
    "Less than a quarter": "Wala pang one-fourth",
    "Under 25% affected": "Wala pang 25% ang apektado",
    "About a quarter to half": "Mga one-fourth hanggang kalahati",
    "25–50% affected": "25–50% ang apektado",
    "More than half": "Mahigit kalahati",
    "Over half affected": "Mahigit kalahati ang apektado",
    "How severe is the damage?": "Gaano kalala ang pinsala?",
    "Mild: small marks, still looks healthy": "Bahagya: maliliit na marka, mukhang malusog pa rin",
    "Mild damage": "Bahagyang pinsala",
    "Moderate: clearly unhealthy": "Katamtaman: halatang hindi malusog",
    "Moderate damage": "Katamtamang pinsala",
    "Severe: wilting badly or dying": "Malala: matinding nalalanta o namamatay",
    "Severe damage": "Malalang pinsala",

    /* Sprout care */
    "How often do you rinse them?": "Gaano kadalas mo sila binabanlawan?",
    "More than 3 times a day": "Higit sa 3 beses sa isang araw",
    "Rinsed very often": "Madalas na binabanlawan",
    "2–3 times a day": "2–3 beses sa isang araw",
    "Rinsed 2–3 times a day": "Binabanlawan 2–3 beses sa isang araw",
    "Once a day or less": "Isang beses sa isang araw o mas madalang",
    "Rinsed rarely": "Bihirang banlawan",
    "After rinsing, does the water drain out?": "Pagkatapos banlawan, umaagos ba palabas ang tubig?",
    "No, water stays in the jar or tray": "Hindi, naiiwan ang tubig sa garapon o tray",
    "Water doesn’t drain": "Hindi umaagos ang tubig",
    "Yes, it drains well": "Oo, maayos itong umaagos",
    "Drains well": "Maayos ang agos ng tubig",
    "They dry out between rinses": "Natutuyo sila sa pagitan ng mga banlaw",
    "Dries out between rinses": "Natutuyo sa pagitan ng banlaw",

    /* Urgency */
    "Low urgency": "Hindi masyadong apurahan",
    "Medium urgency": "Katamtamang apurahan",
    "High urgency": "Lubhang apurahan",
    "Caught early. Follow the steps below and check your plant again in a week.": "Maagang nahuli. Sundin ang mga hakbang sa ibaba at tingnan muli ang halaman mo pagkalipas ng isang linggo.",
    "Act within the next day or two, and check your plant every day.": "Kumilos sa loob ng isa o dalawang araw, at tingnan ang halaman mo araw-araw.",
    "Act today. Remove badly damaged parts and keep the plant away from others. If it keeps getting worse, ask your local agriculture office or nursery for help.": "Kumilos ngayon din. Tanggalin ang mga lubhang napinsalang bahagi at ilayo ang halaman sa iba. Kung patuloy itong lumalala, humingi ng tulong sa inyong lokal na tanggapan ng agrikultura o nursery.",

    /* Causes (rule names) */
    "Overwatering": "Sobrang pagdilig",
    "Underwatering": "Kulang sa pagdilig",
    "Root rot": "Pagkabulok ng ugat",
    "Not enough sunlight": "Kulang sa sikat ng araw",
    "Sunburn (too much sun)": "Sunog sa araw (sobrang init ng araw)",
    "Nutrient deficiency": "Kulang sa sustansya",
    "Fungal leaf spot": "Batik ng dahon dahil sa fungus",
    "Powdery mildew": "Powdery mildew (puting amag)",
    "Pests (aphids or mealybugs)": "Peste (aphids o mealybugs)",
    "Low humidity or fertilizer salts": "Mababang halumigmig o asin mula sa pataba",
    "Transplant shock or natural leaf drop": "Transplant shock o natural na paglagas ng dahon",
    "Poor drainage or compacted soil": "Mahinang drainage o siksik na lupa",
    "Blossom end rot": "Blossom end rot (pagkabulok sa dulo ng bunga)",
    "Anthracnose (fruit rot)": "Anthracnose (pagkabulok ng bunga)",
    "Leaf curl virus": "Leaf curl virus (virus na nagpapakulot ng dahon)",
    "Bacterial or fungal wilt (soil-borne)": "Bacterial o fungal na pagkalanta (galing sa lupa)",
    "Leaf-eating caterpillars or beetles": "Mga higad o salagubang na kumakain ng dahon",
    "Flower drop (heat or stress)": "Paglagas ng bulaklak (init o stress)",
    "Dry soil (kangkong needs very wet soil)": "Tuyong lupa (kailangan ng kangkong ng napakabasang lupa)",
    "Fruit fly damage": "Pinsala ng fruit fly (langaw ng prutas)",
    "Bean rust": "Kalawang ng sitaw (bean rust)",
    "Eggplant fruit and shoot borer": "Fruit and shoot borer ng talong",
    "Early blight": "Early blight (maagang pagkasunog ng dahon)",
    "Phosphorus deficiency": "Kulang sa phosphorus",
    "Sudden cold stress": "Biglaang stress dahil sa lamig",
    "Sunscald (moved into strong sun too fast)": "Sunscald (biglang inilipat sa matinding araw)",
    "Iron deficiency": "Kulang sa iron",
    "Midday heat wilt": "Pagkalanta dahil sa init ng tanghali",
    "Heat stress (above 35°C)": "Heat stress (higit sa 35°C)",
    "Stagnant moisture (water not draining)": "Nakatigil na tubig (hindi umaagos)",
    "Sprouts drying out": "Natutuyong usbong",

    /* Tips (what to do) */
    "Let the top 2–3 cm of soil dry before watering again.": "Hayaang matuyo ang ibabaw ng lupa (mga 2–3 cm) bago magdilig ulit.",
    "Make sure the pot has drainage holes.": "Tiyaking may butas sa ilalim ng paso para sa tubig.",
    "Empty any water left in the saucer.": "Itapon ang tubig na natira sa platito.",
    "Water deeply until it drains out the bottom.": "Diligan nang malalim hanggang tumulo ang tubig sa ilalim.",
    "Set a simple watering schedule.": "Gumawa ng simpleng iskedyul ng pagdilig.",
    "Add mulch to keep moisture in.": "Maglagay ng mulch para manatili ang halumigmig ng lupa.",
    "Take the plant out and cut off black or mushy roots.": "Hukayin ang halaman at putulin ang itim o malambot na ugat.",
    "Repot in fresh, well-draining soil.": "Ilipat sa paso na may sariwang lupang maayos ang drainage.",
    "Water less until new growth appears.": "Bawasan ang pagdilig hanggang may tumubong bagong dahon.",
    "Move it to a spot with at least 6 hours of direct sun a day. Tomato, chili, eggplant and spring onion especially need it.": "Ilipat sa lugar na may hindi bababa sa 6 na oras ng direktang sikat ng araw bawat araw. Lalo itong kailangan ng kamatis, sili, talong at sibuyas na dahon.",
    "Rotate the pot weekly for even growth.": "Paikutin ang paso linggo-linggo para pantay ang paglaki.",
    "Trim stretched stems to encourage fuller growth.": "Putulin ang mga nag-uunat na tangkay para mas lumago ang tubo.",
    "Move it to bright, indirect light or give midday shade.": "Ilipat sa maliwanag na lugar na hindi direktang tinatamaan ng araw, o bigyan ng lilim sa tanghali.",
    "Water in the early morning.": "Magdilig nang maaga sa umaga.",
    "Trim badly scorched leaves.": "Putulin ang mga dahong lubhang nasunog.",
    "Feed with a natural fertilizer first: diluted fish amino acid, compost or vermicast. They are cheap and easy to find.": "Unahing gumamit ng natural na pataba: tinunaw na fish amino acid, compost o vermicast. Mura at madaling hanapin ang mga ito.",
    "Leafy plants like pechay, kangkong and spring onion use up nitrogen fast, so feed them every 1–2 weeks.": "Mabilis maubos ang nitrogen sa mga madahong halaman gaya ng pechay, kangkong at sibuyas na dahon, kaya patabain sila tuwing 1–2 linggo.",
    "Keep feeding on a schedule for 2–4 weeks. One feeding will not fix it.": "Ipagpatuloy ang pagpapataba ayon sa iskedyul sa loob ng 2–4 na linggo. Hindi sapat ang minsanang pagpapataba.",
    "Remove and throw away affected leaves.": "Tanggalin at itapon ang mga apektadong dahon.",
    "Water at the soil, not on the leaves.": "Magdilig sa lupa, hindi sa mga dahon.",
    "Improve air flow around the plant.": "Padaliin ang daloy ng hangin sa paligid ng halaman.",
    "Remove badly affected leaves.": "Tanggalin ang mga dahong lubhang apektado.",
    "Spray with a mix of 1 tsp baking soda in 1 liter of water.": "Ispreyan ng halo ng 1 kutsaritang baking soda sa 1 litrong tubig.",
    "Give the plant more space and air.": "Bigyan ang halaman ng mas maluwag na espasyo at hangin.",
    "Wipe leaves with soapy water or rubbing alcohol on cotton.": "Punasan ang mga dahon gamit ang bulak na may tubig na may sabon o rubbing alcohol.",
    "Isolate the plant from others.": "Ihiwalay ang halaman sa iba.",
    "Check under the leaves every few days.": "Silipin ang ilalim ng mga dahon tuwing ilang araw.",
    "Mist or group plants together to raise humidity.": "Ispreyan ng tubig o pagsama-samahin ang mga halaman para tumaas ang halumigmig.",
    "Flush the soil with plain water.": "Banlawan ang lupa ng malinis na tubig.",
    "Use filtered or rested water if possible.": "Gumamit ng sinalang tubig o tubig na pinahinga muna kung maaari.",
    "Keep the plant in a stable spot.": "Panatilihin ang halaman sa iisang lugar.",
    "Avoid moving or repotting it again for now.": "Iwasan munang ilipat ito o ilipat ng paso.",
    "Give it 1–2 weeks to adjust.": "Bigyan ito ng 1–2 linggo para makapag-adjust.",
    "Mix in perlite or coarse sand for better drainage.": "Haluan ng perlite o magaspang na buhangin para gumanda ang drainage.",
    "Use a pot with drainage holes.": "Gumamit ng paso na may butas sa ilalim.",
    "Loosen the top layer of soil gently.": "Dahan-dahang paluwagin ang ibabaw ng lupa.",
    "Water evenly. Don’t let the soil swing between dry and soaked.": "Diligan nang pantay. Huwag hayaang paiba-iba ang lupa mula tuyo hanggang sobrang basa.",
    "Mulch with rice hay or dry leaves to hold moisture.": "Maglagay ng mulch na dayami o tuyong dahon para manatili ang halumigmig.",
    "Add crushed eggshell or garden lime for calcium.": "Magdagdag ng dinurog na balat ng itlog o garden lime para sa calcium.",
    "Pick and throw away infected fruits.": "Pitasin at itapon ang mga bungang apektado.",
    "Water at the base, not over the leaves.": "Magdilig sa puno, hindi sa ibabaw ng mga dahon.",
    "Rotate crops and use clean seeds next season.": "Magpalit-palit ng tanim at gumamit ng malinis na binhi sa susunod na taniman.",
    "Remove and destroy badly curled plants so it doesn’t spread.": "Bunutin at sirain ang mga halamang lubhang kulot para hindi kumalat.",
    "Control whiteflies and aphids, which carry the virus.": "Kontrolin ang mga whitefly at aphids na nagdadala ng virus.",
    "Start with clean, healthy seedlings next planting.": "Magsimula sa malinis at malusog na mga punla sa susunod na pagtatanim.",
    "Pull out and discard wilted plants. Don’t compost them.": "Bunutin at itapon ang mga nalantang halaman. Huwag gawing compost.",
    "Don’t plant tomato, chili, or eggplant in that spot for 2–3 seasons.": "Huwag magtanim ng kamatis, sili, o talong sa lugar na iyon sa loob ng 2–3 panahon ng pagtatanim.",
    "Use raised beds with good drainage and resistant seedlings.": "Gumamit ng nakataas na taniman na may magandang drainage at mga punlang matibay sa sakit.",
    "Check under leaves in the early morning or evening and hand-pick them.": "Silipin ang ilalim ng mga dahon sa madaling-araw o gabi at kunin sila gamit ang kamay.",
    "Spray a mix of crushed garlic, chili, and soapy water.": "Ispreyan ng halo ng dinurog na bawang, sili, at tubig na may sabon.",
    "Cover young pechay or kangkong with a fine net.": "Takpan ng pinong lambat ang mga murang pechay o kangkong.",
    "Water steadily, especially in hot weather.": "Magdilig nang tuluy-tuloy, lalo na kapag mainit ang panahon.",
    "Avoid too much nitrogen fertilizer, which gives leaves but few fruits.": "Iwasan ang sobrang nitrogen na pataba, na nagbibigay ng maraming dahon pero kakaunting bunga.",
    "Give light shade during extreme heat.": "Bigyan ng bahagyang lilim kapag matindi ang init.",
    "Keep the soil soaked, or grow it in shallow standing water.": "Panatilihing basang-basa ang lupa, o itanim sa mababaw na tubig.",
    "Water twice a day in hot weather.": "Magdilig dalawang beses sa isang araw kapag mainit ang panahon.",
    "Mulch to hold moisture.": "Maglagay ng mulch para manatili ang halumigmig.",
    "Wrap young fruits in paper or cloth bags.": "Balutin ng papel o supot na tela ang mga murang bunga.",
    "Pick and bury infested fruits. Don’t leave them on the ground.": "Pitasin at ibaon ang mga bungang may uod. Huwag iwanan sa lupa.",
    "Set up fruit fly traps near the plants.": "Maglagay ng bitag para sa fruit fly malapit sa mga halaman.",
    "Remove badly spotted leaves.": "Tanggalin ang mga dahong maraming batik.",
    "Avoid watering over the leaves.": "Iwasang diligan ang ibabaw ng mga dahon.",
    "Space plants for good airflow and rotate crops.": "Bigyan ng sapat na pagitan ang mga halaman para sa daloy ng hangin at magpalit-palit ng tanim.",
    "Cut and destroy wilted shoots and bored fruits right away.": "Putulin at sirain agad ang mga nalantang usbong at bungang may butas ng uod.",
    "Harvest often so fruits don’t stay on the plant.": "Mag-ani nang madalas para hindi magtagal ang mga bunga sa halaman.",
    "Use pheromone traps and clear old plant parts from the area.": "Gumamit ng pheromone trap at linisin ang mga lumang bahagi ng halaman sa paligid.",
    "Remove spotted lower leaves.": "Tanggalin ang mga batikang dahon sa ibaba.",
    "Mulch so soil doesn’t splash onto the leaves.": "Maglagay ng mulch para hindi tumalsik ang lupa sa mga dahon.",
    "Water at the base and rotate crops each season.": "Magdilig sa puno at magpalit-palit ng tanim kada panahon.",
    "Use natural fertilizers such as compost, well-rotted manure or diluted fish amino acid. Save chemical fertilizer as a last resort.": "Gumamit ng natural na pataba gaya ng compost, bulok na dumi ng hayop o tinunaw na fish amino acid. Gawing huling opsyon ang kemikal na pataba.",
    "Mix compost or well-rotted manure into the soil and keep feeding every 1–2 weeks.": "Ihalo ang compost o bulok na dumi ng hayop sa lupa at ipagpatuloy ang pagpapataba tuwing 1–2 linggo.",
    "Avoid cold, soggy soil, which makes it harder for roots to take up phosphorus.": "Iwasan ang malamig at basang-basang lupa, dahil mahirap para sa mga ugat na sumipsip ng phosphorus.",
    "Move the plant to a warmer, more sheltered spot, especially at night.": "Ilipat ang halaman sa mas mainit at may masisilungang lugar, lalo na sa gabi.",
    "Cover young plants on cold nights with cloth or a clear cover.": "Takpan ng tela o malinaw na takip ang mga murang halaman kapag malamig ang gabi.",
    "Wait for steady warm weather before transplanting or moving plants outdoors.": "Hintaying maging tuloy-tuloy ang mainit na panahon bago maglipat-tanim o ilabas ang mga halaman.",
    "Move it to bright, indirect light or give shade during the hottest hours.": "Ilipat sa maliwanag na lugar na hindi direktang tinatamaan ng araw, o bigyan ng lilim sa pinakamainit na oras.",
    "Bring it back into full sun slowly over 1–2 weeks so the leaves can adjust.": "Dahan-dahan itong ibalik sa buong sikat ng araw sa loob ng 1–2 linggo para makapag-adjust ang mga dahon.",
    "Leave the papery patches alone. They won’t recover, but new leaves will grow normally.": "Huwag nang galawin ang mga manipis at patay na bahagi. Hindi na sila gagaling, pero normal na tutubo ang mga bagong dahon.",
    "Check that the soil isn’t too alkaline, since iron is hard for roots to absorb then.": "Tiyaking hindi masyadong alkaline ang lupa, dahil mahirap sumipsip ng iron ang mga ugat kapag ganoon.",
    "Mix compost or vermicast into the soil. They release iron and other micronutrients slowly.": "Ihalo ang compost o vermicast sa lupa. Dahan-dahan nilang ibinibigay ang iron at iba pang micronutrients.",
    "Spray diluted fish amino acid on the leaves in the morning, every 1–2 weeks.": "Ispreyan ang mga dahon ng tinunaw na fish amino acid tuwing umaga, kada 1–2 linggo.",
    "Check the soil first. If it is still damp, don’t add more water. The plant is just saving moisture in the heat.": "Tingnan muna ang lupa. Kung basa pa, huwag nang dagdagan ng tubig. Nagtitipid lang ng tubig ang halaman dahil sa init.",
    "Water deeply in the early morning or evening, not at midday.": "Magdilig nang malalim sa madaling-araw o gabi, hindi sa tanghali.",
    "Give light shade with a net or cloth in the hottest hours, and mulch to keep the roots cool.": "Bigyan ng bahagyang lilim gamit ang lambat o tela sa pinakamainit na oras, at maglagay ng mulch para manatiling malamig ang mga ugat.",
    "Give shade cloth or partial shade from late morning to mid-afternoon.": "Maglagay ng shade cloth o bahagyang lilim mula huling bahagi ng umaga hanggang kalagitnaan ng hapon.",
    "Water early in the morning and again in the evening.": "Magdilig nang maaga sa umaga at muli sa gabi.",
    "Mulch the soil to keep the roots cool and hold moisture.": "Lagyan ng mulch ang lupa para manatiling malamig ang mga ugat at hindi agad matuyo.",
    "Throw these sprouts away. Fermenting, slimy sprouts can carry harmful bacteria, so don’t eat them.": "Itapon ang mga usbong na ito. Ang mga umaasim at malapot na usbong ay maaaring may mapaminsalang bacteria, kaya huwag kainin.",
    "Wash the jar or tray well before starting a new batch.": "Hugasan nang mabuti ang garapon o tray bago magsimula ng bagong batch.",
    "Next time, drain completely after every rinse. Tilt the jar upside down at an angle so no water pools.": "Sa susunod, patuluin nang lubusan ang tubig pagkatapos ng bawat banlaw. Ihilig nang baliktad ang garapon para walang maipong tubig.",
    "Rinse 2–3 times a day with clean water, then drain well.": "Banlawan 2–3 beses sa isang araw gamit ang malinis na tubig, at patuluin nang maayos.",
    "Keep the sprouts damp but never sitting in water.": "Panatilihing mamasa-masa ang mga usbong pero huwag hayaang nakababad sa tubig.",
    "Cover the jar or tray with a cloth to hold in humidity.": "Takpan ng tela ang garapon o tray para manatili ang halumigmig.",

    /* Daily care routines */
    "Check the soil with your finger. Water only if the top 2–3 cm is dry.": "Damhin ang lupa gamit ang daliri. Magdilig lang kung tuyo ang ibabaw na 2–3 cm.",
    "Make sure water drains out and the saucer is empty.": "Tiyaking umaagos palabas ang tubig at walang laman ang platito.",
    "Loosen the top of the soil gently and remove any yellow or mushy leaves.": "Dahan-dahang paluwagin ang ibabaw ng lupa at tanggalin ang anumang dilaw o malambot na dahon.",
    "Water in the morning until water drains out of the bottom.": "Magdilig sa umaga hanggang tumulo ang tubig sa ilalim.",
    "Touch the soil in the afternoon. If it is dry, water again.": "Damhin ang lupa sa hapon. Kung tuyo, magdilig ulit.",
    "Add mulch (dry leaves or rice hull) to hold in moisture.": "Maglagay ng mulch (tuyong dahon o ipa) para manatili ang halumigmig.",
    "Water at about the same time each day. Keep the soil evenly moist, not soggy.": "Magdilig sa halos parehong oras araw-araw. Panatilihing pantay ang halumigmig ng lupa, hindi sobrang basa.",
    "Look at new growth and fruit for any improvement.": "Tingnan ang bagong tubo at bunga kung may pagbuti.",
    "Add mulch to keep the soil moisture even.": "Maglagay ng mulch para pantay ang halumigmig ng lupa.",
    "Put the plant where it gets at least 6 hours of direct sun.": "Ilagay ang halaman kung saan may hindi bababa sa 6 na oras ng direktang araw.",
    "Turn the pot a little so every side gets light.": "Paikutin nang bahagya ang paso para maarawan ang bawat gilid.",
    "Support or trim stems that are stretched and weak.": "Suportahan o putulin ang mga tangkay na nag-uunat at mahina.",
    "Check the plant at midday. Give shade if leaves droop or look scorched.": "Tingnan ang halaman sa tanghali. Bigyan ng lilim kung lumulupaypay o mukhang sunog ang mga dahon.",
    "Water in the early morning or evening, not under the hot sun.": "Magdilig sa madaling-araw o gabi, hindi sa ilalim ng mainit na araw.",
    "Check your mulch and shade cloth and fix any gaps.": "Suriin ang mulch at shade cloth at ayusin ang anumang butas.",
    "Check the new leaves. Are they getting greener and growing well?": "Tingnan ang mga bagong dahon. Lumuluntian ba sila at maayos bang lumalaki?",
    "Water as usual and keep the soil lightly moist.": "Magdilig gaya ng dati at panatilihing bahagyang basa ang lupa.",
    "Feed with a natural fertilizer: diluted fish amino acid, compost or vermicast.": "Patabain ng natural na pataba: tinunaw na fish amino acid, compost o vermicast.",
    "Check under the leaves and along the stems for pests.": "Silipin ang ilalim ng mga dahon at ang mga tangkay para sa peste.",
    "Remove pests by hand or rinse them off, and pick off badly damaged leaves.": "Alisin ang peste gamit ang kamay o banlawan sila, at tanggalin ang mga dahong lubhang napinsala.",
    "Wash the leaves gently and check nearby plants for the same pests.": "Dahan-dahang hugasan ang mga dahon at tingnan ang mga kalapit na halaman kung may parehong peste.",
    "Remove and throw away affected leaves or fruit. Don’t compost them.": "Tanggalin at itapon ang mga apektadong dahon o bunga. Huwag gawing compost.",
    "Water at the base of the plant and keep the leaves dry.": "Magdilig sa puno ng halaman at panatilihing tuyo ang mga dahon.",
    "Clean your tools and check nearby plants for the same signs.": "Linisin ang mga gamit mo at tingnan ang mga kalapit na halaman kung may parehong palatandaan.",
    "Rinse 2–3 times a day with clean water.": "Banlawan 2–3 beses sa isang araw gamit ang malinis na tubig.",
    "Drain completely each time. Tilt the jar or tray so no water pools.": "Patuluin nang lubusan sa bawat banlaw. Ihilig ang garapon o tray para walang maipong tubig.",
    "Wash the jar or tray with soap and hot water before the next batch.": "Hugasan ng sabon at mainit na tubig ang garapon o tray bago ang susunod na batch.",
    "Look over your plant: leaves, stems and soil.": "Suriin ang halaman mo: dahon, tangkay at lupa.",
    "Water if the top of the soil is dry.": "Magdilig kung tuyo ang ibabaw ng lupa.",
    "Compare how the plant looks now with Day 1.": "Ikumpara ang itsura ng halaman ngayon sa Araw 1.",

    /* Results */
    "Strong match": "Malakas na tugma",
    "Likely": "Malamang",
    "Possible": "Posible",
    "What to do": "Ano ang gagawin",
    "See the natural fertilizer guide": "Tingnan ang gabay sa natural na pataba",
    "Save this to My Garden to follow a day-by-day plan.": "I-save ito sa Aking Hardin para masundan ang plano araw-araw.",
    "One day of care is not enough.": "Hindi sapat ang isang araw na pag-aalaga.",
    "Save to My Garden": "I-save sa Aking Hardin",
    "Saved": "Na-save",
    "No match found": "Walang nahanap na tugma",
    "Ranked by how well your answers match each rule.": "Nakaayos ayon sa kung gaano katugma ang mga sagot mo sa bawat patakaran.",
    "PlantpAI only knows the problems in its knowledge base. Try changing your answers, or ask a local nursery for help.": "Ang mga problemang nasa knowledge base lang ang alam ng PlantpAI. Subukang baguhin ang mga sagot mo, o magtanong sa isang lokal na nursery.",

    /* Buttons and common words */
    "Back": "Bumalik",
    "Next": "Susunod",
    "Done": "Tapos na",
    "Diagnose": "I-diagnose",
    "Change plant": "Palitan ang halaman",
    "Cancel": "Kanselahin",
    "Save": "I-save",
    "Save changes": "I-save ang mga pagbabago",
    "Close": "Isara",
    "New check": "Bagong pagsusuri",
    "All": "Lahat",
    "Active": "Aktibo",
    "Improving": "Gumagaling",
    "Recovered": "Gumaling na",

    /* Progress steps */
    "Plant": "Halaman",
    "Symptoms": "Sintomas",
    "Details": "Detalye",
    "Care": "Pag-aalaga",
    "Result": "Resulta",

    /* Plant picker */
    "Which vegetable are you growing?": "Anong gulay ang itinatanim mo?",
    "PlantpAI focuses on common Philippine vegetables.": "Nakatuon ang PlantpAI sa mga karaniwang gulay sa Pilipinas.",
    "Pick the plant you want to check. You can change it later.": "Piliin ang halamang gusto mong suriin. Mababago mo ito mamaya.",
    "Pinakbet vegetables": "Mga gulay sa pinakbet",
    "Our focus": "Pokus namin",
    "These are among the easier plants to grow in Parañaque, and the ones PlantpAI knows best.": "Kabilang ang mga ito sa mas madaling itanim sa Parañaque, at sila ang pinakakilala ng PlantpAI.",
    "Other vegetables": "Iba pang gulay",

    /* Symptoms step */
    "Select everything that applies.": "Piliin ang lahat ng naaangkop.",
    "Look at the leaves, stems, and soil. Pick what you actually see, even if you’re not sure what it means.": "Tingnan ang mga dahon, tangkay, at lupa. Piliin ang talagang nakikita mo, kahit hindi ka sigurado kung ano ang ibig sabihin nito.",
    "Please select at least one symptom.": "Pumili ng kahit isang sintomas.",
    "Noting your symptoms…": "Itinatala ang mga sintomas mo…",

    /* Details and care steps */
    "Tell us about the problem": "Ikuwento sa amin ang problema",
    "A few quick questions, like a plant doctor would ask. Answer all of them so we can judge how urgent it is.": "Ilang mabilis na tanong, gaya ng itatanong ng isang plant doctor. Sagutin lahat para matantiya namin kung gaano ito kaapurahan.",
    "Not sure? Pick the closest answer. You can always go back and change it.": "Hindi sigurado? Piliin ang pinakamalapit na sagot. Maaari kang bumalik at magbago anumang oras.",
    "Looking at your plant’s care…": "Tinitingnan ang pag-aalaga sa halaman mo…",
    "How do you care for it?": "Paano mo ito inaalagaan?",
    "How do you look after them?": "Paano mo sila inaalagaan?",
    "Answer all three so we can give you an accurate result.": "Sagutin ang lahat ng tatlo para makapagbigay kami ng tumpak na resulta.",
    "Answer all two so we can give you an accurate result.": "Sagutin ang dalawa para makapagbigay kami ng tumpak na resulta.",
    "These tell us how you’re looking after your plant.": "Sinasabi nito sa amin kung paano mo inaalagaan ang halaman mo.",
    "These tell us how you’re looking after your sprouts.": "Sinasabi nito sa amin kung paano mo inaalagaan ang mga usbong mo.",

    /* Analysis loader */
    "Analyzing your plant…": "Sinusuri ang halaman mo…",
    "Weighing your answers": "Tinitimbang ang mga sagot mo",
    "Matching likely causes": "Hinahanap ang mga posibleng sanhi",
    "Preparing your care plan": "Inihahanda ang plano mo sa pag-aalaga",
    "Your results are ready": "Handa na ang mga resulta mo",

    /* Loader messages */
    "Loading your garden…": "Kinukuha ang hardin mo…",
    "Preparing your garden…": "Inihahanda ang hardin mo…",
    "Creating your garden…": "Ginagawa ang hardin mo…",
    "Welcome back…": "Maligayang pagbabalik…",
    "Saving your answers…": "Sine-save ang mga sagot mo…",
    "Setting up your garden…": "Inaayos ang hardin mo…",

    /* Login and sign up */
    "Start your garden": "Simulan ang iyong hardin",
    "Welcome back": "Maligayang pagbabalik",
    "Save your plant checks and care plans in one place.": "I-save ang mga pagsusuri at plano sa pag-aalaga ng halaman mo sa iisang lugar.",
    "Log in to pick up where your garden left off.": "Mag-log in para ipagpatuloy kung saan ka huminto sa hardin mo.",
    "Log in": "Mag-log in",
    "Create account": "Gumawa ng account",
    "Full name": "Buong pangalan",
    "At least 6 characters": "Hindi bababa sa 6 na character",
    "Show password": "Ipakita ang password",
    "Hide password": "Itago ang password",
    "Caps Lock is on.": "Naka-on ang Caps Lock.",
    "Remember my email": "Tandaan ang email ko",
    "Try it as a guest": "Subukan bilang bisita",
    "or": "o",
    "Demo accounts are saved only in this browser, and passwords are stored hashed.": "Ang mga demo account ay naka-save lang sa browser na ito, at naka-hash ang mga password.",
    "Too short": "Masyadong maikli",
    "Weak": "Mahina",
    "Good": "Maayos",
    "Strong": "Malakas",
    "Enter your name.": "Ilagay ang pangalan mo.",
    "Enter a valid email, like name@gmail.com.": "Maglagay ng wastong email, gaya ng name@gmail.com.",
    "Use at least 6 characters.": "Gumamit ng hindi bababa sa 6 na character.",
    "That email already has an account. Switch to Log in.": "May account na ang email na iyon. Lumipat sa Mag-log in.",
    "The email or password doesn’t match. Check both and try again.": "Hindi tugma ang email o password. Suriin ang dalawa at subukan muli.",
    "Grow healthier. Greener. Together.": "Mas malusog. Mas luntian. Magkasama.",

    /* Setup questions */
    "Update your answers": "I-update ang mga sagot mo",
    "Two quick questions. You can change them later in your profile.": "Dalawang mabilis na tanong. Mababago mo ito mamaya sa profile mo.",
    "How experienced are you with plants?": "Gaano ka kaexperienced sa mga halaman?",
    "Which best describes you?": "Alin ang pinakamainam na naglalarawan sa iyo?",
    "Beginner": "Baguhan",
    "I’m new to plants": "Bago ako sa mga halaman",
    "Some experience": "May kaunting karanasan",
    "I know the basics": "Alam ko ang mga basic",
    "Experienced": "May karanasan",
    "I’ve been growing plants for years": "Ilang taon na akong nagtatanim",
    "Home gardener": "Hardinero sa bahay",
    "Student": "Estudyante",
    "Beginner plant owner": "Baguhang may-ari ng halaman",
    "Pots or small garden": "Mga paso o maliit na hardin",
    "You’ll see extra tips along the way.": "Makakakita ka ng karagdagang tips habang nagpapatuloy.",
    "You’ll see fewer tips and get to the results faster.": "Mas kaunting tips ang makikita mo at mas mabilis kang makararating sa resulta.",
    "Choose how experienced you are to continue.": "Piliin kung gaano ka kaexperienced para makapagpatuloy.",
    "Choose what describes you best to continue.": "Piliin kung ano ang pinakamainam na naglalarawan sa iyo para makapagpatuloy.",
    "Start diagnosing": "Simulan ang pag-diagnose",
    "Welcome to your garden. Answer two quick questions and we’ll tune the advice to you.": "Maligayang pagdating sa hardin mo. Sagutin ang dalawang mabilis na tanong at iaayon namin ang payo sa iyo.",
    "Pick your vegetable and tell us what you see. We’ll suggest what may be wrong and how to help it.": "Piliin ang gulay mo at sabihin kung ano ang nakikita mo. Imumungkahi namin kung ano ang maaaring mali at paano ito matutulungan.",

    /* Profile card and side menu */
    "Guest": "Bisita",
    "In garden": "Sa hardin",
    "Edit profile": "I-edit ang profile",
    "My garden": "Aking hardin",
    "My Garden": "Aking Hardin",
    "Open my profile": "Buksan ang aking profile",
    "Diagnose a plant": "I-diagnose ang halaman",
    "Open menu": "Buksan ang menu",
    "Main menu": "Pangunahing menu",
    "Guest mode": "Guest mode",
    "Exit guest mode": "Lumabas sa guest mode",
    "Log out": "Mag-log out",
    "Natural fertilizers": "Natural na pataba",
    "Accuracy test": "Pagsubok sa katumpakan",
    "Profile": "Profile",
    "Appearance": "Hitsura",
    "Color theme": "Kulay ng tema",
    "Light": "Maliwanag",
    "Dark": "Madilim",
    "Language": "Wika",
    "My profile": "Aking profile",

    /* Profile dialog */
    "Close profile": "Isara ang profile",
    "Change your photo, name and description.": "Palitan ang litrato, pangalan at paglalarawan mo.",
    "Upload photo": "Mag-upload ng litrato",
    "Remove photo": "Alisin ang litrato",
    "Description": "Paglalarawan",
    "Tell us about you and your garden…": "Ikuwento ang tungkol sa iyo at sa hardin mo…",
    "Guest changes are lost when you leave.": "Mawawala ang mga pagbabago ng bisita kapag umalis ka.",
    "Please choose an image file.": "Pumili ng image file.",
    "We couldn’t read that image. Try another one.": "Hindi namin mabasa ang larawang iyon. Subukan ang iba.",
    "Please enter your name.": "Ilagay ang pangalan mo.",
    "We couldn’t find your account. Please log in again.": "Hindi namin mahanap ang account mo. Mag-log in ulit.",
    "Profile saved.": "Na-save ang profile.",

    /* My Garden */
    "Follow a day-by-day care plan for each problem.": "Sundan ang plano sa pag-aalaga araw-araw para sa bawat problema.",
    "Steady care over days and weeks matters more than one big fix.": "Mas mahalaga ang tuloy-tuloy na pag-aalaga sa loob ng mga araw at linggo kaysa isang malaking solusyon.",
    "Guest saves are lost when you leave.": "Mawawala ang mga na-save ng bisita kapag umalis ka.",
    "Active plans": "Aktibong plano",
    "Filter plans": "I-filter ang mga plano",
    "No plans in this group yet.": "Wala pang plano sa grupong ito.",
    "Nothing saved yet": "Wala pang naka-save",
    "Run a check and tap “Save to My Garden” to track your care steps here.": "Magsagawa ng pagsusuri at pindutin ang “I-save sa Aking Hardin” para masubaybayan dito ang mga hakbang mo sa pag-aalaga.",
    "Just started": "Kasisimula pa lang",
    "In progress": "Ginagawa",
    "Getting better": "Bumubuti",
    "Status": "Katayuan",
    "Better": "Bumuti",
    "Same": "Pareho",
    "Worse": "Lumala",
    "Plan finished": "Tapos na ang plano",
    "Keep up the routine, or add 7 more days if your plant is still recovering.": "Ipagpatuloy ang routine, o magdagdag ng 7 pang araw kung gumagaling pa ang halaman mo.",
    "Plants need regular care, so try to check in every day.": "Kailangan ng halaman ng regular na pag-aalaga, kaya subukang mag-check in araw-araw.",
    "Today’s care isn’t done yet.": "Hindi pa tapos ang pag-aalaga ngayong araw.",
    "Today’s care is done.": "Tapos na ang pag-aalaga ngayong araw.",
    "See you tomorrow!": "Hanggang bukas!",
    "Today’s care": "Pag-aalaga ngayong araw",
    "This week:": "Ngayong linggo:",
    "Done for today": "Tapos na ngayong araw",
    "Mark today as done": "Markahan bilang tapos ngayong araw",
    "How is your plant now, compared with Day 1?": "Kumusta na ang halaman mo ngayon, kumpara noong Araw 1?",
    "Not getting better?": "Hindi bumubuti?",
    "Run a new check.": "Magsagawa ng bagong pagsusuri.",
    "The cause may be different.": "Maaaring iba ang sanhi.",
    "Care days": "Mga araw ng pag-aalaga",
    "Green = done · Red = missed · Tap a day to change it": "Berde = tapos · Pula = hindi nagawa · Pindutin ang isang araw para baguhin",
    "Do these first": "Gawin muna ang mga ito",
    "Add 7 more days": "Magdagdag ng 7 pang araw",
    "Delete entry": "Burahin ang entry",
    "done": "tapos",
    "missed": "hindi nagawa",
    "today, not done yet": "ngayong araw, hindi pa tapos",
    "not yet": "hindi pa",

    /* Natural fertilizers */
    "Recommended by the plant professional we interviewed. They are made from things you may already have, so they cost less than store-bought chemical fertilizers.": "Inirekomenda ng plant professional na kinapanayam namin. Gawa ang mga ito sa mga bagay na maaaring mayroon ka na, kaya mas mura kaysa sa mga kemikal na pataba sa tindahan.",
    "Fish amino acid": "Fish amino acid",
    "A natural nitrogen boost for leafy growth, yellowing leaves and poor growth.": "Natural na dagdag na nitrogen para sa paglago ng dahon, naninilaw na dahon at mahinang paglaki.",
    "Made from fish scraps (heads, bones, guts) and brown sugar, which are cheap or free at home.": "Gawa sa tira-tirang isda (ulo, buto, lamang-loob) at pulang asukal, na mura o libre sa bahay.",
    "Mix fish scraps with brown sugar, about 1 part sugar to 1 part fish by weight, in a container.": "Paghaluin sa isang lalagyan ang tira-tirang isda at pulang asukal, mga 1 bahagi ng asukal sa 1 bahagi ng isda ayon sa timbang.",
    "Cover with a cloth (not airtight) and keep it in the shade for about 2–4 weeks, stirring now and then, until the fish has turned into liquid.": "Takpan ng tela (hindi airtight) at ilagay sa lilim nang mga 2–4 na linggo, haluin paminsan-minsan, hanggang maging likido ang isda.",
    "Strain it. Mix it very weak: start with about 1 part to 500 parts water (around 2 teaspoons in 5 liters).": "Salain ito. Gawing napakahina ang timpla: magsimula sa mga 1 bahagi sa 500 bahagi ng tubig (mga 2 kutsarita sa 5 litro).",
    "Water the soil or spray the leaves in the morning or late afternoon, every 1–2 weeks. Test a few leaves first.": "Idilig sa lupa o ispreya sa mga dahon sa umaga o hapon, tuwing 1–2 linggo. Subukan muna sa ilang dahon.",
    "It smells strong, so keep it covered. A mix that is too strong can burn the leaves.": "Matapang ang amoy nito kaya takpan. Ang sobrang lakas na timpla ay maaaring makasunog ng mga dahon.",
    "Compost": "Compost",
    "All-round soil food. Helps with poor growth, pale leaves and tired soil.": "Pagkain ng lupa na pang-lahat. Nakakatulong sa mabagal na paglaki, namumutlang dahon at pagod na lupa.",
    "Made from kitchen scraps (fruit and vegetable peels, eggshells), dry leaves and garden trimmings.": "Gawa sa tira-tirang pagkain sa kusina (balat ng prutas at gulay, balat ng itlog), tuyong dahon at pinutol na halaman.",
    "Layer wet scraps and dry leaves in a bin or pile, and turn it about once a week.": "Patong-patungin ang basang tira-tira at tuyong dahon sa isang lalagyan o tambak, at haluin mga isang beses sa isang linggo.",
    "It is ready in about 2–3 months, when it is dark, crumbly and smells like soil.": "Handa na ito sa mga 2–3 buwan, kapag maitim, madurog at amoy-lupa.",
    "Mix a handful into the soil, or spread a thin layer around the plant.": "Maghalo ng isang dakot sa lupa, o maglagay ng manipis na patong sa paligid ng halaman.",
    "Don’t add meat, oily food or diseased plant parts.": "Huwag maglagay ng karne, mamantikang pagkain o may sakit na bahagi ng halaman.",
    "Vermicast (worm castings)": "Vermicast (dumi ng bulate)",
    "Gentle feed for seedlings and potted plants. Also gives small amounts of micronutrients such as iron.": "Banayad na pataba para sa mga punla at halamang nasa paso. Nagbibigay din ng kaunting micronutrients tulad ng iron.",
    "Sold by local farms and garden shops, or made in a small worm bin.": "Ibinebenta ng mga lokal na sakahan at tindahan ng halaman, o ginagawa sa maliit na worm bin.",
    "Mix a small handful into the soil of each pot, or mix it into the soil when planting.": "Maghalo ng maliit na dakot sa lupa ng bawat paso, o ihalo sa lupa kapag nagtatanim.",
    "Or sprinkle a thin layer on top of the soil and water it in.": "O budburan ng manipis na patong ang ibabaw ng lupa at diligan.",
    "It is mild, so it is hard to overdo, but don’t pile it against the stem.": "Banayad ito kaya mahirap lumampas, pero huwag itong ipatong nang tambak sa tangkay.",
    "Well-rotted manure": "Bulok na dumi ng hayop",
    "Strong feed for hungry plants such as tomato, eggplant and okra.": "Matapang na pataba para sa mga halamang matakaw sa sustansya gaya ng kamatis, talong at okra.",
    "Chicken, goat or cow manure from a local farm, often cheap.": "Dumi ng manok, kambing o baka mula sa lokal na sakahan, kadalasang mura.",
    "Use only manure that has been composted for several months until it is dark and has no sharp smell.": "Gumamit lang ng dumi na na-compost nang ilang buwan hanggang maitim at wala nang matapang na amoy.",
    "Mix a small amount into the soil before planting, or work a thin layer in around the plant.": "Maghalo ng kaunti sa lupa bago magtanim, o ihalo ang manipis na patong sa paligid ng halaman.",
    "Fresh manure can burn roots and carry germs. Keep it away from leaves you will eat.": "Ang sariwang dumi ay maaaring makasunog ng ugat at magdala ng mikrobyo. Ilayo ito sa mga dahong kakainin mo.",
    "Where to get it:": "Saan ito makukuha:",
    "How to use it": "Paano gamitin",
    "Be careful:": "Mag-ingat:",
    "Amounts are a starting point. Feed on a schedule for a few weeks, and ask your local agriculture office to confirm the right mix for your plant. If leaves curl or turn brown after feeding, rinse the soil with plain water and wait 2 weeks.": "Panimulang gabay lang ang mga sukat. Magpataba ayon sa iskedyul sa loob ng ilang linggo, at magtanong sa inyong lokal na tanggapan ng agrikultura para makumpirma ang tamang timpla para sa halaman mo. Kung kumulot o naging kayumanggi ang mga dahon pagkatapos magpataba, banlawan ang lupa ng malinis na tubig at maghintay ng 2 linggo.",

    /* Accuracy test */
    "Right answer first": "Tamang sagot sa una",
    "In the top 3": "Nasa top 3",
    "Need work": "Kailangang ayusin",
    "Filter test cases": "I-filter ang mga test case",
    "Passed": "Pumasa",
    "Failed": "Bumagsak",
    "Filter by plant": "I-filter ayon sa halaman",
    "All plants": "Lahat ng halaman",
    "No test cases match this filter.": "Walang test case na tugma sa filter na ito.",
    "Expected answers come from common gardening guidance. Failed cases show where the rules need improvement.": "Ang mga inaasahang sagot ay galing sa karaniwang gabay sa paghahalaman. Ipinapakita ng mga bumagsak na case kung saan kailangang pagbutihin ang mga patakaran.",
    "Pass": "Pasa",
    "Fail": "Bagsak",
    "Care answers": "Mga sagot sa pag-aalaga",
    "Expected": "Inaasahan",
    "No match": "Walang tugma",
    "no match (out of scope)": "walang tugma (labas sa saklaw)",

    /* Page footer */
    "Rule-based expert system": "Expert system na batay sa patakaran",
    "Group 9": "Pangkat 9",
    "These are suggestions only and don’t guarantee that a plant will recover.": "Mungkahi lamang ang mga ito at hindi garantiya na gagaling ang halaman.",
    "Healthy Plants. Happier Garden. ♡": "Malulusog na Halaman. Mas Masayang Hardin. ♡",
  }));

  /* ---------- Translations that contain numbers or plant names ---------- */

  const PATTERNS = [
    [/^Hi (.+), let’s tailor PlantpAI to you$/, (m) => `Kumusta, ${m[1]}! I-angkop natin ang PlantpAI para sa iyo`],
    [/^(\d+) of (\d+) answered$/, (m) => `${m[1]} sa ${m[2]} ang nasagot`],
    [/^(\d+) of (\d+) days checked$/, (m) => `${m[1]} sa ${m[2]} araw ang na-check`],
    [/^(\d+) of (\d+)$/, (m) => `${m[1]} sa ${m[2]}`],
    [/^(\d+) selected$/, (m) => `${m[1]} ang napili`],
    [/^Getting your (.+) ready…$/, (m) => `Inihahanda ang iyong ${vegLower(m[1])}…`],
    [/^What do you see on your (.+)\?$/, (m) => `Ano ang nakikita mo sa iyong ${vegLower(m[1])}?`],
    [/^About your (.+)$/, (m) => `Tungkol sa iyong ${vegLower(m[1])}`],
    [/^Possible causes for your (.+)$/, (m) => `Mga posibleng sanhi ng problema ng iyong ${vegLower(m[1])}`],
    [/^Common in (.+)$/, (m) => `Karaniwan sa ${vegLower(m[1])}`],
    [/^Your (.+) grows best at (.+)\.$/, (m) => `Pinakamainam tumubo ang iyong ${vegLower(m[1])} sa ${m[2]}.`],
    [/^Reading (\d+) symptoms?$/, (m) => `Binabasa ang ${m[1]} sintomas`],
    [/^Please answer all (\d+) questions\.$/, (m) => `Pakisagot ang lahat ng ${m[1]} tanong.`],
    [/^Then keep up the care for (\d+) days\.$/, (m) => `Pagkatapos, ipagpatuloy ang pag-aalaga sa loob ng ${m[1]} araw.`],
    [/^(\d+)-day plan started$/, (m) => `nasimulan ang ${m[1]}-araw na plano`],
    [/^started (.+)$/, (m) => `nagsimula noong ${m[1]}`],
    [/^(\d+)% match$/, (m) => `${m[1]}% tugma`],
    [/^Day (\d+) of (\d+)$/, (m) => `Araw ${m[1]} ng ${m[2]}`],
    [/^Plan finished: (\d+) of (\d+) days checked\.$/, (m) => `Tapos na ang plano: ${m[1]} sa ${m[2]} araw ang na-check.`],
    [/^You missed (\d+) days\.$/, (m) => `Hindi mo nagawa ang pag-aalaga sa ${m[1]} araw.`],
    [/^Day (\d+): (.+)$/, (m) => `Araw ${m[1]}: ${tr(m[2])}`],
    [/^Day (\d+)$/, (m) => `Araw ${m[1]}`],
    [/^Week (\d+) check-in$/, (m) => `Check-in sa Linggo ${m[1]}`],
    [/^Week (\d+): (.+)$/, (m) => `Linggo ${m[1]}: ${tr(m[2])}`],
    [/^How often the right answer comes out on top, checked against (\d+) test cases\.$/, (m) => `Gaano kadalas lumalabas na nasa itaas ang tamang sagot, sinuri sa ${m[1]} na test case.`],
    [/^(\d+) passed, (\d+) failed$/, (m) => `${m[1]} ang pumasa, ${m[2]} ang bumagsak`],
    [/^not (?!yet$)(.+)$/, (m) => `hindi ${tr(m[1])}`],
  ];

  /* ---------- Translating one piece of text ---------- */

  /** Translate text that has no leading / trailing spaces. */
  function tr(text) {
    if (DICT.has(text)) return DICT.get(text);

    for (const [pattern, build] of PATTERNS) {
      const match = pattern.exec(text);
      if (match) return build(match);
    }

    // Hint lines start with a light-bulb emoji
    if (text.startsWith("💡 ")) return "💡 " + tr(text.slice(3));

    // "Next · 2 selected", "Tomato · started …": translate each part
    if (text.includes(" · ")) {
      const parts = text.split(" · ");
      const out = parts.map(tr);
      if (out.some((part, index) => part !== parts[index])) return out.join(" · ");
    }

    // Several sentences in one text: translate each sentence
    const sentences = text.replace(/([.!?])\s+/g, "$1\u0000").split("\u0000");
    if (sentences.length > 1) {
      const out = sentences.map(tr);
      if (out.some((sentence, index) => sentence !== sentences[index])) return out.join(" ");
    }

    return text;
  }

  /** Keeps the spaces around the text, and skips text with no letters (numbers, icons). */
  function translate(raw) {
    if (!/[A-Za-z]/.test(raw)) return raw;
    const [, lead, core, tail] = /^(\s*)([\s\S]*?)(\s*)$/.exec(raw);
    const result = tr(core.replace(/\s+/g, " "));
    return result === core ? raw : lead + result + tail;
  }

  /* ---------- Applying it to the page ---------- */

  const ATTRS = ["placeholder", "aria-label", "title", "alt"];
  const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "NOSCRIPT"]);   // not translated at all
  const SKIP_TEXT_IN = new Set(["TEXTAREA"]);                    // text typed by the user, but its placeholder is translated

  // What each node said in English, and what we last wrote into it.
  const textState = new WeakMap();
  const attrState = new WeakMap();

  function applyText(node) {
    let state = textState.get(node);
    if (!state || node.nodeValue !== state.shown) {
      state = { orig: node.nodeValue, shown: node.nodeValue }; // new text from script.js
      textState.set(node, state);
    }
    const out = lang === "en" ? state.orig : translate(state.orig);
    if (out !== node.nodeValue) node.nodeValue = out;
    state.shown = out;
  }

  function applyAttr(element, name) {
    if (!element.hasAttribute(name)) return;
    let states = attrState.get(element);
    if (!states) attrState.set(element, (states = {}));
    const current = element.getAttribute(name);
    let state = states[name];
    if (!state || current !== state.shown) {
      state = { orig: current, shown: current };
      states[name] = state;
    }
    const out = lang === "en" ? state.orig : translate(state.orig);
    if (out !== current) element.setAttribute(name, out);
    state.shown = out;
  }

  /** Translate a node and everything inside it. */
  function applyTree(root) {
    if (root.nodeType === Node.TEXT_NODE) {
      const parent = root.parentNode && root.parentNode.tagName;
      if (!SKIP_TAGS.has(parent) && !SKIP_TEXT_IN.has(parent)) applyText(root);
      return;
    }
    if (root.nodeType !== Node.ELEMENT_NODE || SKIP_TAGS.has(root.tagName)) return;

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode: (node) =>
        node.nodeType === Node.ELEMENT_NODE && SKIP_TAGS.has(node.tagName)
          ? NodeFilter.FILTER_REJECT
          : NodeFilter.FILTER_ACCEPT,
    });
    for (let node = root; node; node = walker.nextNode()) {
      if (node.nodeType === Node.TEXT_NODE) {
        if (!SKIP_TEXT_IN.has(node.parentNode.tagName)) applyText(node);
      } else {
        ATTRS.forEach((name) => applyAttr(node, name));
      }
    }
  }

  const observer = new MutationObserver((mutations) => {
    if (lang === "en") return; // English is what script.js writes, nothing to do
    for (const mutation of mutations) {
      if (mutation.type === "childList") mutation.addedNodes.forEach(applyTree);
      else if (mutation.type === "characterData") applyText(mutation.target);
      else if (mutation.type === "attributes") applyAttr(mutation.target, mutation.attributeName);
    }
  });

  function startObserving() {
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ATTRS,
    });
  }

  /* ---------- Language switch buttons ---------- */

  function markButtons() {
    document.querySelectorAll("[data-lang-btn]").forEach((button) =>
      button.setAttribute("aria-pressed", button.dataset.langBtn === lang)
    );
  }

  /** Small floating switch for the login and setup screens (there is no side menu there). */
  function addFloatingSwitch() {
    const box = document.createElement("div");
    box.id = "lang-fab";
    box.setAttribute("role", "group");
    box.setAttribute("aria-label", "Language");
    box.innerHTML = `
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg>
      <button type="button" data-lang-btn="en" aria-label="English">EN</button>
      <button type="button" data-lang-btn="fil" aria-label="Filipino">FIL</button>`;
    document.body.appendChild(box);
  }

  document.addEventListener("click", (event) => {
    const button = event.target.closest && event.target.closest("[data-lang-btn]");
    if (button) setLang(button.dataset.langBtn);
  });

  function setLang(next) {
    if (!LANGS.includes(next) || next === lang) return;
    lang = next;
    try { localStorage.setItem(LANG_KEY, lang); } catch (error) { /* ignore */ }
    document.documentElement.lang = lang === "fil" ? "fil" : "en";
    markButtons();
    applyTree(document.body);
  }

  /* ---------- Start ---------- */

  document.documentElement.lang = lang === "fil" ? "fil" : "en";
  addFloatingSwitch();
  markButtons();
  startObserving();
  applyTree(document.body);

  window.I18N = {
    get lang() { return lang; },
    set: setLang,
    t: (text) => (lang === "en" ? text : translate(text)),
    /** Used by the test harness: every English text we know how to translate. */
    _dict: DICT,
    _translate: translate,
  };
})();
