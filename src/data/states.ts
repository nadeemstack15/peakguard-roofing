// PeakGuard Roofing state pages content (31 states, first batch).
// Live since 6 Dec 2026 at /service-areas/[state]/ + /map/.
// Rules the user set: content must feel REAL, not AI-written; a different
// keyword focus per state; all copy about the roofing SERVICE; to the point,
// no filler; no fake numbers, no fake offices, no invented reviews.
//
// Each entry: short intro (2-3 sentences, varied openings), 3 local notes
// tied to that state's real climate + housing, biggest metros, a Pexels
// image subject, and a map marker (largest metro coords, approx).

export type StatePageData = {
  slug: string;
  name: string;
  keyword: string;
  headline: string;
  intro: string;
  localNotes: string[];
  cities: string[];
  imageSubject: string;
  photoCredit?: string;
  lat: number;
  lng: number;
};

export const STATE_PAGES: StatePageData[] = [
  {
    slug: "texas",
    name: "Texas",
    keyword: "roof replacement Texas",
    headline: "Roof replacement and repair across Texas",
    intro:
      "Texas roofs take more punishment than most. Hail in spring, brutal summer heat, and the occasional hurricane on the coast all shorten a roof's life — so a lot of Texas homeowners end up replacing sooner than they expected. A free inspection tells you whether yours needs a repair, a partial fix, or a full replacement.",
    localNotes: [
      "Hail is the big one — North Texas sees some of the heaviest hail in the country, and it bruises shingles long before leaks show.",
      "Heat and UV dry shingles out fast; impact-resistant shingles and metal hold up better here than basic three-tab.",
      "Gulf Coast homes need wind-rated systems and proper sealing against driving rain.",
    ],
    cities: ["Dallas–Fort Worth", "Houston", "San Antonio", "Austin"],
    imageSubject: "Dallas skyline at dusk",
    photoCredit: "Anat Morad",
    lat: 32.78,
    lng: -96.8,
  },
  {
    slug: "florida",
    name: "Florida",
    keyword: "hurricane roof repair Florida",
    headline: "Hurricane-ready roofing across Florida",
    intro:
      "In Florida, the roof is the first line of defence every hurricane season. Wind, flying debris, and days of driving rain find every weak spot — loose shingles, tired flashing, flat sections that pond. If your roof is more than a decade old, an inspection before storm season is the cheapest insurance there is.",
    localNotes: [
      "High-wind shingles and metal roofs rated for hurricane zones are the standard here, not an upgrade.",
      "Humidity and salt air eat fasteners and flashing — inspections should check both, not just the shingles.",
      "Flat and low-slope roofs need proper drainage; standing water after a storm is a red flag.",
    ],
    cities: ["Miami", "Orlando", "Tampa", "Jacksonville"],
    imageSubject: "Miami houses with tiled roofs",
    photoCredit: "Yaseen Yaseen",
    lat: 25.76,
    lng: -80.19,
  },
  {
    slug: "california",
    name: "California",
    keyword: "roof installation California",
    headline: "Roof installation and replacement across California",
    intro:
      "California roofs deal with a strange mix: blazing sun inland, salt fog on the coast, and wildfire embers in the hills. The right roof here depends a lot on where the house sits — tile and metal handle heat and embers well, while coastal homes need materials that stand up to salt air. Start with an inspection and a straight answer on what your roof actually needs.",
    localNotes: [
      "Fire-prone areas need Class A fire-rated roofing — metal, tile, and some asphalt systems qualify.",
      "Inland heat cooks shingles; lighter colours and good attic ventilation make a real difference.",
      "Coastal salt air corrodes flashing and fasteners faster than most owners expect.",
    ],
    cities: ["Los Angeles", "San Diego", "San Francisco Bay Area", "Sacramento"],
    imageSubject: "Los Angeles houses and hills",
    photoCredit: "Anastasiya Badun",
    lat: 34.05,
    lng: -118.24,
  },
  {
    slug: "new-york",
    name: "New York",
    keyword: "roof repair New York",
    headline: "Roof repair and replacement across New York",
    intro:
      "A New York roof works through snow, ice, spring rain, and summer heat — sometimes all in the same month. Freeze-thaw cycles open up small cracks, ice dams back water under shingles, and flat city roofs pond if drains clog. The fix starts with someone actually getting up there and looking.",
    localNotes: [
      "Ice dams are the winter problem: poor attic insulation and ventilation let snow melt and refreeze at the eaves.",
      "Flat roofs are common in the city — they need regular drain checks and seam inspections.",
      "Older homes often hide two or three layers of shingles; a replacement means stripping back to the deck.",
    ],
    cities: ["New York City", "Buffalo", "Rochester", "Albany"],
    imageSubject: "New York City brownstone rooftops",
    photoCredit: "Malcolm Hill",
    lat: 40.71,
    lng: -74.01,
  },
  {
    slug: "pennsylvania",
    name: "Pennsylvania",
    keyword: "roof replacement Pennsylvania",
    headline: "Roofing help across Pennsylvania",
    intro:
      "Pennsylvania weather doesn't give a roof much rest — snow and ice in winter, heavy rain in spring, humid summers. Row homes in Philadelphia and old farmhouses outside Pittsburgh often carry roofs that are older than the people living under them. An honest inspection sorts out what's a quick repair and what needs replacing.",
    localNotes: [
      "Snow load and ice dams wear on older roofs; proper underlayment and ice-and-water shield matter here.",
      "Slate is common on older homes and can last decades — but a slipped slate is a leak waiting to happen.",
      "Humid summers grow moss and algae on shaded slopes; it looks cosmetic until it lifts shingles.",
    ],
    cities: ["Philadelphia", "Pittsburgh", "Allentown", "Harrisburg"],
    imageSubject: "Philadelphia row houses rooftops",
    photoCredit: "K",
    lat: 39.95,
    lng: -75.16,
  },
  {
    slug: "illinois",
    name: "Illinois",
    keyword: "roofing contractors Illinois",
    headline: "Roofing contractors across Illinois",
    intro:
      "Chicago winters and downstate storms give Illinois roofs a hard time. Freeze-thaw opens seams, spring hail bruises shingles, and summer wind finds anything loose. A lot of roofs here fail at the flashing first — around chimneys, valleys, and skylights — which is why an inspection looks at the details, not just the shingles.",
    localNotes: [
      "Hail and high wind are the main storm risks; impact-resistant shingles are worth asking about.",
      "Flat and low-slope roofs on city buildings need drainage checks every year.",
      "Ice dams form fast when attic insulation is thin — ventilation and insulation are part of the fix.",
    ],
    cities: ["Chicago", "Springfield", "Rockford", "Naperville"],
    imageSubject: "Chicago skyline and rooftops",
    photoCredit: "Bhargava Marripati",
    lat: 41.88,
    lng: -87.63,
  },
  {
    slug: "ohio",
    name: "Ohio",
    keyword: "roof repair Ohio",
    headline: "Roof repair and replacement across Ohio",
    intro:
      "Ohio roofs see the full year: lake-effect snow up north, spring storms in the middle, and humid summers everywhere. Shingles age faster when they freeze and thaw all winter, and the valleys take the worst of it. If you have a leak you can't find, it's usually flashing or a valley — both are quick to check.",
    localNotes: [
      "Lake-effect snow piles up on northern roofs; weight and ice dams are the winter worries.",
      "Spring storms bring hail and wind — check the roof after every big one, even if nothing leaks yet.",
      "Algae streaks are common on shaded north-facing slopes; they shorten shingle life if ignored.",
    ],
    cities: ["Columbus", "Cleveland", "Cincinnati", "Toledo"],
    imageSubject: "Columbus Ohio skyline",
    photoCredit: "Chris F",
    lat: 39.96,
    lng: -82.99,
  },
  {
    slug: "georgia",
    name: "Georgia",
    keyword: "roofers in Georgia",
    headline: "Roofers across Georgia",
    intro:
      "Georgia heat and humidity are rough on roofs, and the storm season doesn't help — hail in spring, tropical remnants in late summer. Asphalt shingles are the default here, but they age fast when attic ventilation is poor. A free inspection will tell you where your roof stands before the next storm does.",
    localNotes: [
      "Humidity grows algae and moss on shaded roofs; it holds moisture against the shingles.",
      "Hail is a regular spring problem around Atlanta and the north of the state.",
      "Good attic ventilation matters more here than in cooler states — trapped heat cooks shingles from below.",
    ],
    cities: ["Atlanta", "Savannah", "Augusta", "Columbus"],
    imageSubject: "Atlanta skyline",
    photoCredit: "K",
    lat: 33.75,
    lng: -84.39,
  },
  {
    slug: "north-carolina",
    name: "North Carolina",
    keyword: "roof replacement North Carolina",
    headline: "Roof replacement and repair across North Carolina",
    intro:
      "From the Outer Banks to the mountains, North Carolina roofs face hurricanes on the coast and snow in the west — sometimes in the same season. Coastal wind ratings matter near the shore; inland, it's hail and heavy rain that do the damage. Either way, the right fix starts with an inspection, not a guess.",
    localNotes: [
      "Coastal homes need wind-rated shingles and sealed roof decks for hurricane season.",
      "Mountain snow and ice dams wear on older roofs in the west of the state.",
      "Humidity and tree cover grow moss fast on shaded slopes.",
    ],
    cities: ["Charlotte", "Raleigh", "Greensboro", "Wilmington"],
    imageSubject: "Charlotte skyline",
    photoCredit: "andres Nino",
    lat: 35.23,
    lng: -80.84,
  },
  {
    slug: "michigan",
    name: "Michigan",
    keyword: "roof repair Michigan",
    headline: "Roof repair and replacement across Michigan",
    intro:
      "Michigan winters are long, and they punish roofs. Snow sits for months, ice dams back up under shingles, and freeze-thaw works every seam loose a little more each year. Come spring, the leaks show up. An inspection in autumn costs nothing and catches most of it before the snow does.",
    localNotes: [
      "Ice dams are the classic Michigan problem — insulation and ventilation fix the cause, not just the symptom.",
      "Snow load is real on older, low-slope roofs; sagging or creaking is a warning sign.",
      "Lake-effect snow hits the west of the state hardest.",
    ],
    cities: ["Detroit", "Grand Rapids", "Ann Arbor", "Lansing"],
    imageSubject: "Detroit skyline winter",
    photoCredit: "Bruno Storchi Bergmann",
    lat: 42.33,
    lng: -83.05,
  },
  {
    slug: "new-jersey",
    name: "New Jersey",
    keyword: "roofing New Jersey",
    headline: "Roofing across New Jersey",
    intro:
      "New Jersey roofs deal with coastal storms, nor'easters, and humid summers — plus a lot of older housing stock with roofs that have seen better days. Wind-driven rain finds the weak points fast, usually at flashing and valleys. If your roof is over fifteen years old, it's worth a look before the next storm season.",
    localNotes: [
      "Coastal wind and salt air wear shingles and flashing faster than inland.",
      "Nor'easters bring heavy rain and wind that test every seam on the roof.",
      "Flat roofs are common and need clear drains — ponding water is the first sign of trouble.",
    ],
    cities: ["Newark", "Jersey City", "Trenton", "Atlantic City"],
    imageSubject: "Jersey City skyline",
    photoCredit: "Matthis Volquardsen",
    lat: 40.74,
    lng: -74.17,
  },
  {
    slug: "virginia",
    name: "Virginia",
    keyword: "roofers Virginia",
    headline: "Roofers across Virginia",
    intro:
      "Virginia roofs sit in a humid, stormy middle ground — hurricanes brush the coast, summer thunderstorms roll through the middle, and winter brings snow in the west. Most roofs here fail slowly: a little moss, a slipped shingle, flashing that has worked loose. Catching it early is a repair; catching it late is a replacement.",
    localNotes: [
      "Coastal Virginia needs wind-rated roofing for hurricane season.",
      "Humidity and shade grow algae streaks that age shingles early.",
      "Mountain snow and ice add weight and ice-dam risk in western Virginia.",
    ],
    cities: ["Virginia Beach", "Richmond", "Norfolk", "Arlington"],
    imageSubject: "Richmond Virginia skyline",
    photoCredit: "K",
    lat: 36.85,
    lng: -76.29,
  },
  {
    slug: "washington",
    name: "Washington",
    keyword: "roof repair Washington state",
    headline: "Roof repair and replacement across Washington",
    intro:
      "Washington rain is the story here — months of it, every year. Moss loves it, and it grows thick on shaded roofs, lifting shingles and holding moisture against the deck. Gutters clog, valleys pond, and small leaks go unnoticed until the ceiling stains. An annual inspection is the cheapest habit a Washington homeowner can have.",
    localNotes: [
      "Moss is the number-one roof problem in western Washington — it needs treatment, not just a wash.",
      "Heavy rain finds bad flashing fast, especially around chimneys and skylights.",
      "Metal roofs shed rain and moss well and are popular here for a reason.",
    ],
    cities: ["Seattle", "Spokane", "Tacoma", "Bellevue"],
    imageSubject: "Seattle skyline and roofs",
    photoCredit: "Thomas K",
    lat: 47.61,
    lng: -122.33,
  },
  {
    slug: "arizona",
    name: "Arizona",
    keyword: "roofing Arizona heat",
    headline: "Roofing built for Arizona heat",
    intro:
      "Arizona sun is brutal on roofs. Shingles dry out, crack, and curl years before their time, and flat roofs blister in the heat. Then the monsoon arrives with wind and sideways rain that finds every gap. Tile and metal handle this climate far better than basic asphalt — and a lighter roof colour helps more than most people think.",
    localNotes: [
      "UV and heat age shingles fast; tile and metal last far longer here.",
      "Monsoon winds lift loose shingles and drive rain under edges.",
      "Flat roofs need heat-resistant coatings and good drainage for monsoon downpours.",
    ],
    cities: ["Phoenix", "Tucson", "Mesa", "Scottsdale"],
    imageSubject: "Phoenix skyline desert houses",
    photoCredit: "Nicole Seidl",
    lat: 33.45,
    lng: -112.07,
  },
  {
    slug: "massachusetts",
    name: "Massachusetts",
    keyword: "roof replacement Massachusetts",
    headline: "Roof replacement and repair across Massachusetts",
    intro:
      "Massachusetts roofs go through nor'easters, heavy snow, and humid summers — and a lot of the housing is old. Ice dams are a winter staple, and coastal wind batters the Cape and the South Shore. If your roof is past fifteen years, an inspection before winter is worth more than a repair after it.",
    localNotes: [
      "Ice dams are common; attic insulation and ventilation are the real fix.",
      "Coastal wind and salt air shorten shingle life on the Cape and islands.",
      "Old homes often have slate or cedar — both need a roofer who knows the material.",
    ],
    cities: ["Boston", "Worcester", "Springfield", "Cambridge"],
    imageSubject: "Boston skyline rooftops",
    photoCredit: "Tan Nguyen",
    lat: 42.36,
    lng: -71.06,
  },
  {
    slug: "tennessee",
    name: "Tennessee",
    keyword: "roof repair Tennessee",
    headline: "Roof repair and replacement across Tennessee",
    intro:
      "Tennessee storms don't mess around — hail in spring, straight-line wind, and the occasional tornado. A lot of roofs here look fine from the ground while the shingles are bruised underneath. After any big storm, a free inspection is the smart move: hail damage is often covered, but only if it's documented early.",
    localNotes: [
      "Spring hail is the main threat — bruised shingles leak months later, not days.",
      "High wind tears at ridges and edges first; those are the spots an inspection checks.",
      "Humidity grows algae on shaded slopes, which shortens shingle life.",
    ],
    cities: ["Nashville", "Memphis", "Knoxville", "Chattanooga"],
    imageSubject: "Nashville skyline",
    photoCredit: "K",
    lat: 36.16,
    lng: -86.78,
  },
  {
    slug: "indiana",
    name: "Indiana",
    keyword: "roofing contractors Indiana",
    headline: "Roofing contractors across Indiana",
    intro:
      "Indiana roofs take snow in winter, hail in spring, and humid heat all summer. Freeze-thaw opens up small gaps every year, and by the time a leak shows inside, the deck may already be wet. A quick inspection — especially after a hailstorm — tells you whether it's a patch or a bigger job.",
    localNotes: [
      "Hail and wind are the spring risks; check the roof after every major storm.",
      "Freeze-thaw cycles wear valleys and flashing faster than the field shingles.",
      "Poor attic ventilation traps summer heat and cooks shingles from underneath.",
    ],
    cities: ["Indianapolis", "Fort Wayne", "Evansville", "South Bend"],
    imageSubject: "Indianapolis skyline",
    photoCredit: "K",
    lat: 39.77,
    lng: -86.16,
  },
  {
    slug: "maryland",
    name: "Maryland",
    keyword: "roofers Maryland",
    headline: "Roofers across Maryland",
    intro:
      "Maryland's mix of coastal storms, humid summers, and winter snow keeps roofs busy. The Bay area gets wind-driven rain; the west gets snow and ice. Either way, flashing and valleys are where most leaks start — and they're exactly what an inspection checks first. If your roof is ageing, don't wait for the stain on the ceiling.",
    localNotes: [
      "Coastal wind and salt air wear the roof faster near the Bay and the ocean.",
      "Humidity grows moss and algae on shaded, tree-covered slopes.",
      "Western Maryland snow brings ice dams on older, poorly insulated roofs.",
    ],
    cities: ["Baltimore", "Annapolis", "Columbia", "Frederick"],
    imageSubject: "Baltimore skyline harbor",
    photoCredit: "Styves Exantus",
    lat: 39.29,
    lng: -76.61,
  },
  {
    slug: "missouri",
    name: "Missouri",
    keyword: "roof replacement Missouri",
    headline: "Roof replacement and repair across Missouri",
    intro:
      "Missouri sits in the middle of storm country — hail, high wind, and tornadoes are part of life here, and roofs take the first hit. A lot of hail damage never shows as a leak right away; it shows up months later as a soft, bruised shingle. That's why an inspection after a storm matters more than waiting for water inside.",
    localNotes: [
      "Hail is the biggest threat — it bruises shingles and shortens their life even without an immediate leak.",
      "Tornadoes and straight-line wind tear at ridges, edges, and anything loose.",
      "Summer heat and humidity age shingles faster when attic ventilation is poor.",
    ],
    cities: ["Kansas City", "St. Louis", "Springfield", "Columbia"],
    imageSubject: "St Louis skyline Gateway Arch",
    photoCredit: "Jose Cruz",
    lat: 39.1,
    lng: -94.58,
  },
  {
    slug: "wisconsin",
    name: "Wisconsin",
    keyword: "roof repair Wisconsin",
    headline: "Roof repair and replacement across Wisconsin",
    intro:
      "Wisconsin winters are long and heavy, and roofs carry the load for months. Snow piles up, ice dams form at the eaves, and freeze-thaw works every seam. By spring, the damage shows. The best time to check a Wisconsin roof is autumn — before the snow, not after the leak.",
    localNotes: [
      "Ice dams are the winter problem; insulation and ventilation fix the cause.",
      "Heavy snow load strains older roofs — sagging or new cracks are warning signs.",
      "Spring thaw exposes the winter's damage; check valleys and flashing first.",
    ],
    cities: ["Milwaukee", "Madison", "Green Bay", "Kenosha"],
    imageSubject: "Milwaukee skyline winter",
    photoCredit: "Quang Vuong",
    lat: 43.04,
    lng: -87.91,
  },
  {
    slug: "colorado",
    name: "Colorado",
    keyword: "hail damage roof repair Colorado",
    headline: "Hail damage roof repair across Colorado",
    intro:
      "Colorado gets some of the worst hail in America — the Front Range is famous for it. One bad storm can bruise every shingle on a roof, and the damage is easy to miss from the ground. Add intense high-altitude sun and heavy spring snow, and roofs here age faster than the warranty suggests. After hail, get it looked at promptly.",
    localNotes: [
      "Hail is the headline risk; impact-resistant shingles are built for this market.",
      "High UV at altitude dries and cracks shingles early.",
      "Spring snow is heavy and wet — weight and ice dams matter on low-slope roofs.",
    ],
    cities: ["Denver", "Colorado Springs", "Aurora", "Fort Collins"],
    imageSubject: "Denver skyline mountains",
    photoCredit: "Andrew Patrick Photo",
    lat: 39.74,
    lng: -104.99,
  },
  {
    slug: "minnesota",
    name: "Minnesota",
    keyword: "roofing Minnesota ice dams",
    headline: "Roofing for Minnesota winters",
    intro:
      "Minnesota winters are the real test of a roof — months of snow, deep cold, and ice dams that back water under shingles for weeks. When the thaw finally comes, the leaks follow. A roof that survives Minnesota needs good insulation, good ventilation, and proper ice-and-water shield. An autumn inspection is the time to find out if yours has all three.",
    localNotes: [
      "Ice dams are the classic Minnesota failure — insulation and ventilation are the fix, not just new shingles.",
      "Snow load is heavy; older roofs should be checked for sagging.",
      "Summer storms bring hail too, so the roof gets no real off-season.",
    ],
    cities: ["Minneapolis", "St. Paul", "Rochester", "Duluth"],
    imageSubject: "Minneapolis skyline winter snow",
    photoCredit: "Andrew Patrick Photo",
    lat: 44.98,
    lng: -93.27,
  },
  {
    slug: "south-carolina",
    name: "South Carolina",
    keyword: "roofers South Carolina",
    headline: "Roofers across South Carolina",
    intro:
      "South Carolina roofs face hurricane season on the coast and heavy summer storms inland — plus humidity that never really lets up. Wind-driven rain finds loose flashing fast, and moss grows thick on shaded roofs. If your roof is ageing, an inspection before hurricane season beats a repair during it.",
    localNotes: [
      "Coastal homes need wind-rated roofing and sealed decks for hurricane season.",
      "Humidity and tree cover grow moss and algae that hold moisture on the roof.",
      "Inland hail and summer thunderstorms are the other regular threat.",
    ],
    cities: ["Charleston", "Columbia", "Greenville", "Myrtle Beach"],
    imageSubject: "Charleston houses rooftops",
    photoCredit: "Connor Scott McManus",
    lat: 32.78,
    lng: -79.93,
  },
  {
    slug: "alabama",
    name: "Alabama",
    keyword: "roof repair Alabama",
    headline: "Roof repair and replacement across Alabama",
    intro:
      "Alabama weather hits roofs from every side — Gulf hurricanes on the coast, tornadoes inland, and humidity everywhere. Shingles age fast in the heat, and storm damage often hides under a roof that looks fine from the street. After any big storm, a free inspection is worth more than a guess.",
    localNotes: [
      "Hurricanes and tropical storms are the coastal threat; wind ratings matter.",
      "Tornadoes and severe thunderstorms are regular inland — check the roof after each one.",
      "Heat and humidity shorten shingle life, especially with poor attic ventilation.",
    ],
    cities: ["Birmingham", "Huntsville", "Montgomery", "Mobile"],
    imageSubject: "Birmingham Alabama skyline",
    photoCredit: "K",
    lat: 33.52,
    lng: -86.8,
  },
  {
    slug: "louisiana",
    name: "Louisiana",
    keyword: "hurricane roof repair Louisiana",
    headline: "Hurricane roof repair across Louisiana",
    intro:
      "Louisiana roofs live in hurricane country. Wind, driving rain, and flying debris test every roof in the state, and humidity finishes what the storms start — moss, rot, and rusted flashing. After a storm, the most expensive mistake is waiting: document damage early, then get the roof properly inspected.",
    localNotes: [
      "Wind-rated shingles and sealed roof decks are the standard for hurricane zones.",
      "Humidity and standing water grow moss and rot flashing fast.",
      "Flat and low-slope roofs are common and need drainage that actually works.",
    ],
    cities: ["New Orleans", "Baton Rouge", "Shreveport", "Lafayette"],
    imageSubject: "New Orleans houses roofs",
    photoCredit: "K",
    lat: 30.07,
    lng: -89.93,
  },
  {
    slug: "kentucky",
    name: "Kentucky",
    keyword: "roof replacement Kentucky",
    headline: "Roof replacement and repair across Kentucky",
    intro:
      "Kentucky roofs get it all — spring hail, summer thunderstorms, winter snow and ice. The hills don't help: wind funnels through valleys and lifts anything loose. Most roofs here don't fail all at once; they wear out at the valleys and flashing first. An inspection finds that while it's still a small job.",
    localNotes: [
      "Spring hail and wind are the main storm risks across the state.",
      "Freeze-thaw in winter opens seams, especially on older roofs.",
      "Humidity grows algae streaks that age shingles if left alone.",
    ],
    cities: ["Louisville", "Lexington", "Bowling Green", "Owensboro"],
    imageSubject: "Louisville skyline",
    photoCredit: "Matt Ashworth",
    lat: 38.25,
    lng: -85.76,
  },
  {
    slug: "oregon",
    name: "Oregon",
    keyword: "roof repair Oregon",
    headline: "Roof repair and replacement across Oregon",
    intro:
      "Oregon rain is steady and long, and moss is the price of it. Roofs here grow a green carpet if nobody treats them, and moss lifts shingles and traps moisture against the deck. West of the Cascades it's rain and moss; east, it's sun, wind, and snow. Either way, the roof needs someone who knows the local pattern.",
    localNotes: [
      "Moss is the biggest problem west of the Cascades — treat it, don't just wash it off.",
      "Constant rain finds bad flashing quickly, especially around skylights.",
      "Eastern Oregon gets sun, wind, and snow instead — different wear, same need for inspection.",
    ],
    cities: ["Portland", "Salem", "Eugene", "Bend"],
    imageSubject: "Portland Oregon skyline",
    photoCredit: "Brett Sayles",
    lat: 45.52,
    lng: -122.68,
  },
  {
    slug: "oklahoma",
    name: "Oklahoma",
    keyword: "storm damage roof repair Oklahoma",
    headline: "Storm damage roof repair across Oklahoma",
    intro:
      "Oklahoma is tornado country, and roofs are the first thing a storm takes. Even without a tornado, hail and straight-line wind do plenty — bruised shingles, torn ridges, lifted flashing. A lot of that damage is invisible from the ground. After any severe storm, get the roof checked before the next rain finds the weak spot.",
    localNotes: [
      "Hail and tornadoes are the headline risks — impact-resistant shingles are worth it here.",
      "Wind tears at ridges and edges first; those get checked first.",
      "Hail damage is often covered by insurance, but only when it's documented promptly.",
    ],
    cities: ["Oklahoma City", "Tulsa", "Norman", "Broken Arrow"],
    imageSubject: "Oklahoma City skyline",
    photoCredit: "An Vuong",
    lat: 35.47,
    lng: -97.52,
  },
  {
    slug: "connecticut",
    name: "Connecticut",
    keyword: "roofers Connecticut",
    headline: "Roofers across Connecticut",
    intro:
      "Connecticut roofs handle nor'easters, snow, and humid summers — and plenty of the houses are old enough to have seen several roofs already. Coastal wind wears the shoreline towns; inland, it's snow load and ice dams. Either way, a roof past fifteen years deserves a proper look before winter sets in.",
    localNotes: [
      "Nor'easters bring wind and heavy rain that test every seam.",
      "Snow and ice dams are the winter worry, especially on older homes.",
      "Coastal salt air shortens shingle and flashing life near the shore.",
    ],
    cities: ["Bridgeport", "Hartford", "New Haven", "Stamford"],
    imageSubject: "Hartford Connecticut skyline",
    photoCredit: "Garrison Gao",
    lat: 41.77,
    lng: -72.67,
  },
  {
    slug: "utah",
    name: "Utah",
    keyword: "roof replacement Utah",
    headline: "Roof replacement and repair across Utah",
    intro:
      "Utah roofs deal with desert sun in the south, heavy mountain snow in the north, and big temperature swings everywhere in between. Shingles dry out and crack in the sun; snow loads up in the mountains. The right roof depends on which Utah your house sits in — and that's exactly what an inspection sorts out.",
    localNotes: [
      "High-altitude UV dries shingles fast; metal and tile hold up better.",
      "Mountain snow means weight and ice dams on northern roofs.",
      "Desert heat and wind lift loose shingles and drive dust under edges.",
    ],
    cities: ["Salt Lake City", "Provo", "Ogden", "St. George"],
    imageSubject: "Salt Lake City skyline mountains",
    photoCredit: "David Guerrero",
    lat: 40.76,
    lng: -111.89,
  },
  {
    slug: "nevada",
    name: "Nevada",
    keyword: "roofing Nevada",
    headline: "Roofing across Nevada",
    intro:
      "Nevada sun doesn't let up. Shingles bake, crack, and curl years early, and the desert wind finds anything loose. Tile is everywhere here for a reason — it handles heat far better than asphalt. If your roof is ageing in this sun, an inspection will tell you honestly how much life it has left.",
    localNotes: [
      "Extreme heat and UV age asphalt shingles fast; tile and metal last longer.",
      "Desert wind lifts loose shingles and drives dust into gaps.",
      "Flat roofs are common and need coatings that stand up to constant sun.",
    ],
    cities: ["Las Vegas", "Reno", "Henderson", "Sparks"],
    imageSubject: "Las Vegas skyline houses",
    photoCredit: "Yvon Douran",
    lat: 36.17,
    lng: -115.14,
  },
];
