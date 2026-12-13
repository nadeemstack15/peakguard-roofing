/**
 * PeakGuard Roofing — service catalogue (single source of truth).
 *
 * 12 services. 10 are routed as pages; 2 (asphalt shingle, emergency
 * repair) are shown as full sections on the /services hub and can be
 * promoted to full routes by adding ONE route folder that renders
 * <ServicePage service={getService("slug")} /> — see README.md.
 *
 * 13 Dec 2026 keyword-plan changes: added Roof Leak Repair, Gutter
 * Installation and Flat Roofing pages; Wind Damage merged into Storm
 * Damage, Roof Installation merged into Roof Replacement, Residential
 * Roofing folded into the homepage (old URLs 301-redirect — see
 * next.config.ts).
 *
 * Content rules: every service has unique, non-duplicated copy. No invented
 * business credentials, reviews, ratings, licences, or guarantees anywhere.
 */

export type ServiceFaq = { question: string; answer: string };

export type Service = {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  heroImage: string;
  heroImageAlt: string;
  /** Route path, or null for hub-only services. */
  route: string | null;
  category: "Replacement & Installation" | "Repair" | "Storm & Damage" | "Materials" | "Property Type" | "Gutters & Exterior";
  intro: string[];
  /** Optional keyword-focused content sections (H2 + paragraphs). */
  sections?: { heading: string; paragraphs: string[] }[];
  benefits: { title: string; text: string }[];
  process: { title: string; text: string }[];
  faqs: ServiceFaq[];
  relatedSlugs: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "roof-replacement",
    name: "Roof Replacement",
    shortName: "Replacement",
    tagline: "A full new roof, installed right — from tear-off to final inspection.",
    heroImage: "/images/roof-replacement.jpg",
    heroImageAlt: "Roofing crew installing a new roof on a brick house",
    route: "/services/roof-replacement",
    category: "Replacement & Installation",
    intro: [
      "When repairs stop making sense — widespread leaks, curling or missing shingles across large areas, or a roof that has simply reached the end of its service life — a full roof replacement is the honest answer. PeakGuard Roofing connects you with experienced local roofing professionals who replace the entire roofing system, not just the visible shingles: underlayment, flashing, ventilation, and drip edge included.",
      "A replacement starts with a clear, written estimate that lists the materials, the scope of the tear-off, and what happens to the old roofing. There are no surprise line items after the work begins. Your local roofing team removes the old roof, checks the deck underneath, installs the new system to the manufacturer's specifications, and leaves the property clean.",
    ],
    sections: [
      {
        heading: "How much does a new roof cost?",
        paragraphs: [
          "Roof replacement cost is the first question most homeowners ask, and the honest answer is a range, not a single number. Angi's 2026 cost data puts the average roof replacement at $9,611, with most homeowners paying between $5,903 and $13,380. Your price depends on the size and pitch of the roof, the material you choose, and the condition of the deck underneath.",
          "Material drives a large part of the cost to replace a roof. Architectural asphalt shingles typically run about $4 to $6 per square foot installed, while metal roofing runs about $5 to $16 per square foot and lasts far longer. A free roof replacement estimate gives you the real number for your home, itemized in writing — materials, tear-off, disposal, and labor listed separately so there are no surprises.",
        ],
      },
      {
        heading: "Roof installation for new builds and additions",
        paragraphs: [
          "A new roof installation — on a new build, an addition, or a garage — is the one time every layer of the roofing system is built from scratch: deck, underlayment, flashing, ventilation, and the finished roofing material, each installed in the correct order and to the manufacturer's specifications. Done right, it sets up decades of protection. Done poorly, it creates problems that are expensive to find and fix later.",
          "The difference between installation and replacement is simple: installation has no old roof to remove, while replacement includes tear-off and deck repair. The installation work itself is the same, which is why both are covered on this page. For a new build, your roofer reviews the plans, confirms pitch and ventilation, and helps you match the material to the home's style, climate, and budget before any work begins.",
        ],
      },
      {
        heading: "Signs you need a roof replacement, not another repair",
        paragraphs: [
          "Age, spread, and frequency are the three signals. If leaks keep returning in different places, shingles are curling or losing granules across large areas, or the roof is near the end of its expected service life, replacement is usually the more honest — and often cheaper long-term — option than repeated repairs. A free inspection with photos shows you exactly where your roof stands, so the repair-or-replace decision is based on evidence, not a sales pitch.",
        ],
      },
    ],
    benefits: [
      { title: "A fresh start for the whole system", text: "Tear-off exposes the deck, so soft spots, rot, and bad flashing get fixed — not covered up." },
      { title: "One written estimate", text: "Materials, labor, tear-off, and disposal are listed up front, so you can compare quotes fairly." },
      { title: "Material choice, explained plainly", text: "Architectural shingles, metal, tile, and flat systems — with honest pros, cons, and cost ranges for each." },
      { title: "Ventilation done properly", text: "A replacement is the right time to fix poor attic ventilation, which is a common cause of premature roof failure." },
      { title: "Curb appeal and resale value", text: "A new roof is one of the most visible improvements you can make to a home." },
    ],
    process: [
      { title: "Free inspection & estimate", text: "A local roofer inspects the roof, measures it, and explains whether replacement — or repair — is the right call." },
      { title: "Material selection", text: "You choose the roofing material and color. Your roofer confirms availability and lead time." },
      { title: "Tear-off & deck check", text: "The old roofing comes off and the deck is inspected. Any damaged decking is replaced before the new roof goes on." },
      { title: "Installation", text: "Underlayment, flashing, shingles or panels, ridge caps, and ventilation are installed in the correct order." },
      { title: "Cleanup & final walkthrough", text: "Debris and nails are cleared with a magnetic sweep, and you walk the finished roof with your roofer." },
    ],
    faqs: [
      { question: "How do I know if I need a replacement instead of a repair?", answer: "Age, spread, and frequency are the three signals. If leaks keep returning in different places, shingles are curling or losing granules across large areas, or the roof is near the end of its expected service life, replacement is usually the more honest — and often cheaper long-term — option than repeated repairs." },
      { question: "How long does a roof replacement take?", answer: "Most single-family homes take one to three days, depending on roof size, pitch, weather, and material. Your roofer will give you a schedule before work starts." },
      { question: "Can a new roof be installed over the old one?", answer: "Sometimes, but it is not always the right choice. A second layer hides deck problems and adds weight. A full tear-off lets the roofer inspect and fix the deck, and it is the standard recommendation for a long-lasting result." },
      { question: "What happens to the old roofing material?", answer: "Your roofing team removes it, hauls it away, and disposes of it. Disposal is part of the written estimate — ask for it to be itemized if it is not." },
      { question: "What affects the cost of a roof replacement?", answer: "Roof size and pitch, the material you choose, whether the old roof is torn off or overlaid, the condition of the deck underneath, ventilation and flashing work, access to the roof, and local permit requirements. Because every roof is different, there is no single price — your written estimate lists each of these for your home, so you can see exactly what you are paying for." },
    ],
    relatedSlugs: ["roof-leak-repair", "asphalt-shingle-roofing", "metal-roofing", "roof-inspection"],
  },
  {
    slug: "roof-repair",
    name: "Roof Repair",
    shortName: "Repair",
    tagline: "Targeted fixes for leaks, missing shingles, and flashing failures.",
    heroImage: "/images/roof-repair.jpg",
    heroImageAlt: "Roofing crew repairing a shingle roof on a brick house",
    route: "/services/roof-repair",
    category: "Repair",
    intro: [
      "Most roof problems start small: a few missing shingles after a windy night, a slow leak around a vent pipe, flashing that has pulled away from a chimney. Caught early, these are straightforward repairs — and they cost far less than the water damage they cause if ignored.",
      "PeakGuard Roofing connects you with local roofing professionals who diagnose the actual source of the problem, not just the stain on your ceiling. A good repair fixes the cause — the failed flashing, the cracked boot, the lifted shingle — and checks the surrounding area so the same leak does not come back next month.",
    ],
    benefits: [
      { title: "Fix the cause, not the symptom", text: "Leaks often show up far from where water gets in. A proper diagnosis traces the water to its entry point." },
      { title: "Small cost now, big savings later", text: "A repaired flashing today can prevent rotted decking, insulation damage, and mold remediation later." },
      { title: "Fast turnaround", text: "Most common repairs are completed in a single visit once the problem is found." },
      { title: "Honest scope", text: "If a repair will not hold — or the roof is too far gone — your roofer will say so rather than sell you a temporary patch." },
      { title: "Matching materials", text: "Shingles and flashing are matched to your existing roof as closely as current stock allows." },
    ],
    process: [
      { title: "Leak inspection", text: "Your roofer inspects the roof surface, attic, and the area around the leak to find the entry point." },
      { title: "Clear estimate", text: "You get a written description of the repair, the materials, and the price — before any work starts." },
      { title: "Repair", text: "Damaged shingles, flashing, boots, or sealant are replaced or resealed, and the surrounding area is checked." },
      { title: "Water test & check", text: "The repaired area is checked for proper sealing and drainage so the fix holds in the next rain." },
    ],
    faqs: [
      { question: "How much does a roof repair cost?", answer: "It depends on the cause, the location, and how much material must be replaced. A simple shingle replacement is a small job; a valley or chimney flashing rebuild is larger. A free inspection and written estimate is the only honest way to price your specific repair." },
      { question: "Can you repair a roof in the rain?", answer: "Emergency tarping can be done in wet weather to stop active water entry, but permanent repairs need a dry surface to seal properly. Your roofer will stabilize the roof first and return to finish the repair when conditions allow." },
      { question: "Will the repair match my existing shingles?", answer: "Your roofer will match color and style as closely as possible. Exact matches are not always possible — shingles fade over time and manufacturers change product lines — and a good roofer will tell you that up front." },
      { question: "How long does a roof repair last?", answer: "A properly done repair on a roof with remaining service life should last for years. If the roof itself is at the end of its life, repairs become shorter-lived, and replacement is the more honest recommendation." },
    ],
    relatedSlugs: ["roof-leak-repair", "roof-inspection", "storm-damage-roof-repair", "roof-replacement"],
  },
  {
    slug: "roof-inspection",
    name: "Roof Inspection",
    shortName: "Inspection",
    tagline: "A thorough, honest look at your roof's real condition — before you spend.",
    heroImage: "/images/roof-inspection.jpg",
    heroImageAlt: "Roofer in safety gear climbing a ladder to inspect a roof near a chimney",
    route: "/services/roof-inspection",
    category: "Repair",
    intro: [
      "A roof inspection answers one question: what shape is your roof actually in? It is the right first step before buying a home, after a storm, when a leak appears, or when your roof is simply getting older and you want to plan ahead instead of reacting to an emergency.",
      "PeakGuard Roofing connects you with local roofing professionals who inspect the roof surface, flashing, gutters, attic, and ventilation — then explain what they found in plain language, with photos where helpful, and a clear recommendation: monitor it, repair it, or plan a replacement.",
    ],
    benefits: [
      { title: "Know before you spend", text: "An inspection separates a $300 repair from a $15,000 replacement — before you commit to either." },
      { title: "Find hidden problems early", text: "Soft decking, failing flashing, and poor ventilation are invisible from the ground and cheap to fix early." },
      { title: "A written record", text: "You get a clear summary of the roof's condition, which helps with planning, insurance claims, and home sales." },
      { title: "No-pressure findings", text: "An inspection is a diagnosis, not a sales pitch. If the roof is fine, you will be told it is fine." },
    ],
    process: [
      { title: "Exterior inspection", text: "Shingles, flashing, valleys, chimneys, vents, and gutters are checked from the roof surface." },
      { title: "Attic & interior check", text: "The attic is inspected for leaks, daylight, ventilation, and insulation issues." },
      { title: "Findings explained", text: "Your roofer walks you through what was found, what matters now, and what can wait." },
      { title: "Written summary & estimate", text: "You receive a summary and, where work is needed, a written estimate for the repair or replacement." },
    ],
    faqs: [
      { question: "How often should I have my roof inspected?", answer: "A good rule is once a year, plus after any major storm with hail or high winds. If your roof is over 15 years old, annual inspections help you plan a replacement before it becomes an emergency." },
      { question: "What does a roof inspection cost?", answer: "Many roofing professionals offer a free basic inspection and estimate. A detailed written inspection report for a real-estate transaction may carry a fee — ask what is included before you book." },
      { question: "Can I inspect my own roof?", answer: "You can look for obvious signs from the ground — missing shingles, sagging, debris in gutters — but climbing onto a roof is dangerous and easy to get wrong. A professional inspection covers the attic and flashing details that are not visible from below." },
      { question: "Will an inspection help with an insurance claim?", answer: "A documented inspection with photos gives you a clear record of the roof's condition and any storm damage, which is useful when you talk to your insurer. Your roofer can explain what was found; your insurer decides coverage." },
    ],
    relatedSlugs: ["roof-repair", "storm-damage-roof-repair", "hail-damage-roof-repair", "roof-replacement"],
  },
  {
    slug: "storm-damage-roof-repair",
    name: "Storm Damage Roof Repair",
    shortName: "Storm Damage",
    tagline: "Fast, careful repairs after wind, hail, and heavy storms.",
    heroImage: "/images/storm-damage.jpg",
    heroImageAlt: "House exterior with roof and wall damage after a storm",
    route: "/services/storm-damage-roof-repair",
    category: "Storm & Damage",
    intro: [
      "A storm can damage a roof in an hour and leave problems that take months to show up: lifted shingles that look fine from the ground, cracked flashing, and small punctures that let water in slowly. After a storm, the most important step is a proper inspection — not a quick patch on the most visible damage.",
      "PeakGuard Roofing connects you with local roofing professionals who inspect storm damage thoroughly, stabilize the roof to stop further water entry, and document what they find so you have a clear record. If the damage is extensive, they will explain honestly whether repair or replacement is the right path.",
    ],
    sections: [
      {
        heading: "Wind damage roof repair: lifted and missing shingles",
        paragraphs: [
          "High winds do not have to tear a roof off to damage it. Wind lifts shingle edges, breaks the sealant bond, and creases shingles at the fold — damage that is easy to miss from the ground but lets water in for months afterward. Wind-blown shingles in the yard are the obvious sign; broken seals on shingles that stayed in place are the hidden one, and they are the reason a wind-damaged roof can look fine until the first heavy rain after the storm.",
          "A proper wind damage inspection checks the seal on shingles across the whole roof, with attention to ridges, hips, and edges where wind hits hardest. A creased shingle will not reseal properly and is a leak waiting to happen, so it gets replaced, not patched over. In warm weather a lifted shingle can sometimes reseal on its own — your roofer can test whether the seal has recovered or the shingle needs replacing, and document the damage with photos for your insurance claim.",
        ],
      },
      {
        heading: "Storm damage and your insurance claim",
        paragraphs: [
          "Storm damage roof repair and insurance go together, but the order matters: stop the water first, document everything, then file the claim. Emergency tarping keeps rain out while the full damage is assessed. Photos of missing shingles, dents, and debris — plus the date of the storm — give you a clear record before anything is moved or repaired.",
          "Coverage depends on your policy, the cause of the damage, and the age and condition of the roof. Deductibles for wind and hail can be a percentage of your home's insured value rather than a flat amount, so read that part of your policy before you file. Your roofer documents the damage in writing; your insurer decides the claim. No honest roofer can promise a coverage outcome, and you should be wary of anyone who does.",
        ],
      },
      {
        heading: "Repair or replacement after a storm?",
        paragraphs: [
          "Storm damage is often concentrated on one slope. When the rest of the roof is sound and has service life left, a targeted repair is the right scope. Replacement makes sense when damage is spread across the whole roof, when shingles are creased or bruised everywhere, or when the roof was already near the end of its life before the storm. A free storm damage inspection with a photo report shows you which case you are in — repair or replace, a straight answer either way.",
        ],
      },
    ],
    benefits: [
      { title: "Stop further damage first", text: "Emergency tarping and temporary sealing keep water out while the full repair is planned." },
      { title: "A full damage assessment", text: "The whole roof is checked — not just the obvious damage — so hidden problems are not missed." },
      { title: "Documentation for your records", text: "Photos and a written summary of the damage help with insurance conversations and planning." },
      { title: "Honest repair vs. replace advice", text: "Storm damage is often concentrated in one area. When a repair is enough, your roofer will say so." },
    ],
    process: [
      { title: "Safety check & tarping", text: "If water is entering the home, the roof is stabilized first with tarping or temporary sealing." },
      { title: "Full storm inspection", text: "Shingles, flashing, gutters, vents, and the attic are inspected and the damage is documented." },
      { title: "Repair plan & estimate", text: "You receive a written plan: what will be repaired, what materials are needed, and what it will cost." },
      { title: "Repair & verification", text: "The damaged sections are repaired or replaced, and the roof is checked for proper sealing and drainage." },
    ],
    faqs: [
      { question: "What should I do right after a storm damages my roof?", answer: "Stay safe first — do not climb onto a wet or damaged roof. If water is coming in, contain it with buckets and move valuables away. Then request an inspection: a roofer can tarp the damaged area to stop further water entry and assess the full extent of the damage." },
      { question: "How do I know if storm damage is serious?", answer: "Missing shingles, visible holes, fallen debris on the roof, and water stains inside are clear signs. But wind can lift shingles without removing them, and hail can crack shingles without obvious marks — which is why a professional inspection matters after any major storm." },
      { question: "Will my homeowner's insurance cover storm damage?", answer: "Storm damage is often covered, but coverage depends on your policy, the cause, and the age and condition of the roof. A documented inspection with photos gives you the record you need to talk to your insurer. Your roofer documents the damage; your insurer decides the claim." },
      { question: "Should I wait to see if leaks appear before calling?", answer: "No — waiting is how small storm damage becomes big water damage. A lifted shingle can let water in for months before a stain appears on your ceiling. An inspection right after the storm is the cheapest time to find the problem." },
    ],
    relatedSlugs: ["hail-damage-roof-repair", "emergency-roof-repair", "roof-leak-repair", "roof-inspection"],
  },
  {
    slug: "hail-damage-roof-repair",
    name: "Hail Damage Roof Repair",
    shortName: "Hail Damage",
    tagline: "Hail bruises shingles in ways you can't see from the ground.",
    heroImage: "/images/hail-damage.jpg",
    heroImageAlt: "Hailstones on a wet wooden surface after a storm",
    route: "/services/hail-damage-roof-repair",
    category: "Storm & Damage",
    intro: [
      "Hail damage is the hardest roof damage to spot. A hailstone can crack a shingle, knock off its protective granules, or bruise the mat underneath — and the roof can look almost normal from the street. The damage shows up later as leaks, premature aging, and shingles that fail years early.",
      "PeakGuard Roofing connects you with local roofing professionals who know what hail damage looks like up close: soft spots you can feel with a hand, granule loss in the gutters, cracked or dented flashing and vents. They inspect the whole roof, document what they find, and recommend repair or replacement based on how widespread the damage is.",
    ],
    benefits: [
      { title: "Damage you can actually find", text: "Hail bruising is felt as much as seen. A trained inspection finds what a ground-level look misses." },
      { title: "The whole roof is checked", text: "Hail hits everything — shingles, flashing, vents, gutters, and skylights. All of it gets inspected." },
      { title: "Documentation for claims", text: "Photos and a written assessment give you a solid record for insurance conversations." },
      { title: "The right scope, not the biggest one", text: "If only one slope is damaged, the repair is scoped to that slope — unless the roof's age makes replacement the honest call." },
    ],
    process: [
      { title: "Hail inspection", text: "Your roofer checks shingles by hand for bruising, looks for granule loss, and inspects flashing, vents, and gutters." },
      { title: "Damage report", text: "You get a written summary with photos showing where the hail hit and how widespread it is." },
      { title: "Repair or replace decision", text: "Localized damage is repaired; widespread damage across the roof is priced as a replacement." },
      { title: "Repair & cleanup", text: "Damaged sections are repaired or replaced, gutters are cleared of granules, and the site is left clean." },
    ],
    faqs: [
      { question: "How can I tell if hail damaged my roof?", answer: "Look for dents on gutters, downspouts, vents, and air-conditioning units, and for shingle granules collecting in gutters and downspouts. On the roof itself, hail leaves soft bruises you can feel. A professional inspection is the reliable way to confirm it." },
      { question: "Does hail damage always mean a full roof replacement?", answer: "No. If the damage is limited to one slope or a small area, a repair is often enough. Replacement makes sense when hail has damaged shingles across the whole roof or the roof is already near the end of its life." },
      { question: "How soon after a hailstorm should I get an inspection?", answer: "As soon as it is safe. Hail damage does not heal, and bruised shingles let water in over time. Early documentation also helps if you need to talk to your insurer." },
      { question: "Will hail damage void my shingle warranty?", answer: "Hail damage is generally considered an act of nature rather than a manufacturing defect, so it is usually an insurance matter rather than a warranty matter. Your roofer can explain what applies to your roof." },
      { question: "How does a hail damage insurance claim work?", answer: "Document the damage first — photos of dents on gutters, vents, and shingles, and the date of the storm — then get a professional inspection so the damage is recorded in writing. Contact your insurer promptly and file the claim; an adjuster will visit to confirm the damage. Keep every document and photo. Your roofer documents the damage, but the insurer decides the claim and the payout — no roofer can promise a coverage outcome." },
    ],
    relatedSlugs: ["storm-damage-roof-repair", "roof-leak-repair", "roof-inspection", "roof-replacement"],
  },
  {
    slug: "metal-roofing",
    name: "Metal Roofing",
    shortName: "Metal Roofing",
    tagline: "Long-lasting metal roofs for homes that want durability and a clean look.",
    heroImage: "/images/metal-roofing.jpg",
    heroImageAlt: "Workers installing metal roof panels on a brick house",
    route: "/services/metal-roofing",
    category: "Materials",
    intro: [
      "Metal roofing has moved well beyond barns and commercial buildings. Today's standing-seam and metal-shingle roofs suit modern and traditional homes alike, and they are chosen for one main reason: they last. A properly installed metal roof can protect a home for decades with very little maintenance.",
      "PeakGuard Roofing connects you with local roofing professionals experienced in metal systems — because metal installation is a different skill from shingle installation. Correct panel layout, fastening, flashing, and expansion handling are what make a metal roof perform for its full service life.",
    ],
    benefits: [
      { title: "Built to last", text: "Metal roofs are known for long service life and resistance to wind, hail, and fire when installed correctly." },
      { title: "Low maintenance", text: "No granule loss, no curling, no moss growth — metal needs far less upkeep than most roofing materials." },
      { title: "Energy performance", text: "Reflective metal roofing can reduce heat gain in sunny climates, which helps with summer cooling." },
      { title: "Clean, modern look", text: "Standing-seam lines and a wide range of colors suit both contemporary and classic homes." },
      { title: "Lightweight", text: "Metal is lighter than tile or slate, so it usually works with standard roof structures." },
    ],
    process: [
      { title: "Consultation & estimate", text: "Your roofer discusses panel styles, colors, and cost, and confirms your roof structure suits a metal system." },
      { title: "Measurement & ordering", text: "Panels are measured and ordered to fit your roof — metal is a precision material." },
      { title: "Preparation", text: "The old roofing is removed or prepared, underlayment is installed, and flashing points are set." },
      { title: "Panel installation", text: "Panels are installed with correct fastening and expansion gaps, and all seams and flashing are sealed." },
      { title: "Final walkthrough", text: "The finished roof is inspected with you, and care instructions are explained." },
    ],
    faqs: [
      { question: "Is a metal roof noisy in the rain?", answer: "A properly installed metal roof over solid decking and underlayment is not noticeably louder than other roofing materials. Noise is mainly an issue with metal installed over open framing without decking, which is not how residential metal roofs are done." },
      { question: "Does a metal roof attract lightning?", answer: "No — metal roofing does not increase the chance of a lightning strike, and it is non-combustible, so it will not catch fire if lightning does strike nearby." },
      { question: "Can a metal roof be installed over my existing shingles?", answer: "In some cases, yes, but it depends on local code, the condition of the existing roof, and the metal system. Your roofer will advise whether a tear-off is needed for your home." },
      { question: "How much does a metal roof cost compared to shingles?", answer: "Metal costs more up front than asphalt shingles, typically by a significant margin. Homeowners choose it for its long service life and low maintenance — the value is in the decades, not the first year." },
    ],
    relatedSlugs: ["roof-replacement", "asphalt-shingle-roofing", "flat-roofing", "gutter-installation"],
  },
  {
    slug: "commercial-roofing",
    name: "Commercial Roofing",
    shortName: "Commercial",
    tagline: "Flat and low-slope roofing for businesses, warehouses, and offices.",
    heroImage: "/images/commercial.jpg",
    heroImageAlt: "Contractors working on a flat commercial building roof",
    route: "/commercial-roofing",
    category: "Property Type",
    intro: [
      "Commercial roofs are a different world from residential ones: large flat or low-slope surfaces, heavy foot traffic from HVAC and maintenance crews, and drainage systems that have to work perfectly over thousands of square feet. A small mistake in a commercial roof becomes a big, expensive problem.",
      "PeakGuard Roofing connects businesses and property managers with local roofing professionals experienced in commercial systems — TPO, EPDM, modified bitumen, and metal — who plan the work around your operations so your business keeps running while the roof is repaired or replaced.",
    ],
    benefits: [
      { title: "Systems built for flat roofs", text: "TPO, EPDM, and modified bitumen systems designed for large, low-slope surfaces and standing water." },
      { title: "Minimal disruption", text: "Work is scheduled around your operations, with safety and access planned in advance." },
      { title: "Drainage done right", text: "Commercial roofs live or die by drainage. Scuppers, drains, and slope are checked and corrected." },
      { title: "Maintenance planning", text: "A commercial roof should be inspected regularly. Your roofer can set up a maintenance schedule that catches small issues early." },
    ],
    process: [
      { title: "Site assessment", text: "Your roofer surveys the roof, drainage, penetrations, and access, and reviews any existing roof history." },
      { title: "Scope & estimate", text: "You receive a written scope with the system, materials, schedule, and price." },
      { title: "Installation or repair", text: "The work is completed in phases where needed, with safety and business continuity planned." },
      { title: "Inspection & maintenance plan", text: "The finished roof is inspected with you, and a maintenance schedule is agreed." },
    ],
    faqs: [
      { question: "What is the best roofing system for a flat commercial roof?", answer: "It depends on the building, climate, and budget. TPO is popular for its reflectivity and weldable seams; EPDM is known for durability; modified bitumen suits many existing roofs. Your roofer will recommend the system that fits your building." },
      { question: "Can commercial roofing work happen while the business is open?", answer: "Usually, yes. Work is planned in phases, with safety barriers and access routes agreed in advance. Your roofer will coordinate the schedule with you so operations are disrupted as little as possible." },
      { question: "How often should a commercial roof be inspected?", answer: "Twice a year is a good standard — spring and fall — plus after any major storm. Regular inspections are the cheapest way to avoid emergency repairs and premature replacement." },
      { question: "How long does a commercial roof replacement take?", answer: "It depends on the size of the roof, the system, and the weather. A small commercial roof may take a few days; a large one can take weeks. Your roofer will give you a phased schedule in the estimate." },
    ],
    relatedSlugs: ["flat-roofing", "roof-repair", "metal-roofing", "roof-inspection"],
  },
  {
    slug: "asphalt-shingle-roofing",
    name: "Asphalt Shingle Roofing",
    shortName: "Asphalt Shingles",
    tagline: "America's most popular roofing material — done properly, at a fair price.",
    heroImage: "/images/gallery-shingles.jpg",
    heroImageAlt: "Close-up of black textured asphalt roof shingles",
    route: null,
    category: "Materials",
    intro: [
      "Asphalt shingles cover more American homes than any other roofing material — for good reasons. They are affordable, they suit almost any home style, they come in a wide range of colors, and they are quick to install. The difference between a shingle roof that lasts and one that fails early is almost always the installation.",
      "PeakGuard Roofing connects you with local roofing professionals who install architectural and three-tab shingles to the manufacturer's specifications: correct nailing, proper flashing, adequate ventilation, and clean valley work. The material is common; the craftsmanship is what matters.",
    ],
    benefits: [
      { title: "Best value for most homes", text: "Shingles offer the lowest installed cost of any major roofing material, with solid service life." },
      { title: "Style for any home", text: "Architectural shingles mimic wood shake and slate at a fraction of the cost, in colors to match any home." },
      { title: "Fast installation", text: "A shingle roof goes on quickly, which means less disruption and lower labor cost." },
      { title: "Easy to repair", text: "Individual damaged shingles can be replaced without disturbing the rest of the roof." },
    ],
    process: [
      { title: "Inspection & estimate", text: "Your roofer measures the roof, checks the deck and ventilation, and gives a written estimate." },
      { title: "Material selection", text: "You choose shingle style and color — architectural or three-tab — with honest guidance on the difference." },
      { title: "Installation", text: "Underlayment, flashing, and shingles are installed in the correct order, with proper nailing patterns." },
      { title: "Cleanup & walkthrough", text: "Debris is cleared, nails are swept magnetically, and the finished roof is walked with you." },
    ],
    faqs: [
      { question: "What is the difference between architectural and three-tab shingles?", answer: "Architectural (dimensional) shingles are thicker, look better, and generally last longer than three-tab shingles. Three-tab shingles are flatter and cheaper. For most homes, architectural shingles are the better long-term value." },
      { question: "How long does an asphalt shingle roof last?", answer: "It depends on the shingle quality, installation, ventilation, and climate. A well-installed architectural shingle roof commonly serves for two decades or more; poor ventilation or installation can shorten that significantly." },
      { question: "Can shingles be installed in cold weather?", answer: "Yes, with care — shingles need warmth to seal properly, so cold-weather installation uses hand-sealing and extra attention. Your roofer will explain what the conditions require." },
      { question: "Do asphalt shingles work on low-slope roofs?", answer: "Shingles need a minimum pitch to shed water properly. Very low-slope roofs need a different system, such as modified bitumen or a membrane. Your roofer will tell you if your pitch suits shingles." },
    ],
    relatedSlugs: ["roof-replacement", "metal-roofing", "roof-leak-repair", "gutter-installation"],
  },
  {
    slug: "emergency-roof-repair",
    name: "Emergency Roof Repair",
    shortName: "Emergency Repair",
    tagline: "When water is coming in now, fast help matters more than anything.",
    heroImage: "/images/storm-damage.jpg",
    heroImageAlt: "House exterior with roof damage after a storm",
    route: null,
    category: "Repair",
    intro: [
      "A roof emergency is simple to recognize: water is coming into your home, a section of roof is missing, or a tree has come down on the house. In that moment, the priority is not a perfect repair — it is stopping the water and making the roof safe until a permanent fix can be done.",
      "PeakGuard Roofing connects you with local roofing professionals who respond to emergencies with tarping and temporary sealing to stop further water entry, then schedule the permanent repair. If the damage is structural or unsafe, they will tell you to stay out of the affected area and call for help.",
    ],
    benefits: [
      { title: "Stop the water first", text: "Emergency tarping and sealing keep water out while the permanent repair is planned." },
      { title: "Safety first", text: "A damaged roof can be structurally unsafe. Your roofer will tell you honestly when an area is not safe to enter." },
      { title: "Clear next steps", text: "After stabilization, you get a written plan and estimate for the permanent repair — no pressure, no surprises." },
      { title: "Documentation for claims", text: "Emergency damage is documented with photos from the start, which helps with insurance conversations." },
    ],
    process: [
      { title: "Call & assess", text: "You describe the situation by phone. If it is unsafe, you are told to stay clear and call emergency services." },
      { title: "Stabilize", text: "A roofer tarps or temporarily seals the damaged area to stop water entry." },
      { title: "Inspect & plan", text: "Once the roof is stable, the full damage is inspected and a permanent repair plan is written up." },
      { title: "Permanent repair", text: "The damaged sections are repaired or replaced, and the roof is verified watertight." },
    ],
    faqs: [
      { question: "What counts as a roofing emergency?", answer: "Active water entering your home, a large section of missing roofing, a tree or heavy debris on the roof, or a sagging or collapsed roof section. If you are unsure, call and describe it — a roofer can tell you whether it needs emergency attention." },
      { question: "What should I do while waiting for emergency help?", answer: "Contain water with buckets and towels, move valuables and electronics away from the leak, and do not climb onto the roof or into a sagging attic. If there is a risk of electrical contact with water, turn off power to the affected area and call your utility if needed." },
      { question: "Will emergency tarping damage my roof further?", answer: "Properly installed tarping protects the roof; it does not damage it. It is a temporary cover, secured without tearing into sound roofing, and it is removed when the permanent repair is done." },
      { question: "How quickly can an emergency roofer arrive?", answer: "It depends on the time of day, weather, and how many homes were affected. Your call is routed to a local roofing professional who will give you a realistic arrival window — and if the situation is dangerous, you will be directed to emergency services first." },
    ],
    relatedSlugs: ["storm-damage-roof-repair", "roof-repair", "roof-inspection", "roof-replacement"],
  },
  {
    slug: "roof-leak-repair",
    name: "Roof Leak Repair",
    shortName: "Leak Repair",
    tagline: "Stop the leak first, then fix the real entry point — not just the stain.",
    heroImage: "/images/roof-repair.jpg",
    heroImageAlt: "Roof leak repair on a shingle roof in the United States",
    route: "/services/roof-leak-repair",
    category: "Repair",
    intro: [
      "A ceiling stain that grows after every rain is stressful, and it is also a warning. Water that gets into a roof does not stay in one place — it soaks insulation, rots decking, and feeds mold while the stain on your ceiling slowly spreads. Roof leak repair done early is a small job. The same leak left for a season can become a structural repair.",
      "PeakGuard Roofing connects you with local roofing professionals who find the real entry point before they quote anything. That matters, because the place where water shows up inside is rarely the place where it gets in. A good leak repair fixes the cause — the failed flashing, the cracked pipe boot, the lifted shingle — and checks the area around it so the leak does not come back with the next storm.",
    ],
    sections: [
      {
        heading: "How much does roof leak repair cost?",
        paragraphs: [
          "Roof leak repair cost depends on where the water is getting in and how much material has to come off to reach it. HomeAdvisor's cost data puts general roof repair between $395 and $1,970, with an average around $1,176. A simple pipe boot or a few shingles sits at the low end. A valley or chimney flashing rebuild sits higher, because more of the roof has to be opened up and rebuilt in the correct order.",
          "The only honest price is one based on your roof. That is why leak repair starts with a free inspection: your roofer traces the water to its entry point, shows you photos of what failed, and gives you a written, itemized estimate before any work starts. No pressure, no obligation — and no surprise line items after the repair begins.",
        ],
      },
      {
        heading: "Ceiling leak from the roof: where the water really gets in",
        paragraphs: [
          "Most roof leaks start at a detail, not in the middle of a shingle field. The common entry points are chimney flashing, vent pipe boots, skylight flashing, valleys where two roof slopes meet, and shingles lifted or creased by wind. Water then runs down the deck or along a rafter, sometimes several feet, before it drips onto your ceiling. That is why a ceiling leak from the roof can appear far from the actual hole.",
          "Roof leak detection means checking all of it: the roof surface, the flashing details, and the attic above the stain, where water trails and daylight tell the true story. Attic leak repair and skylight leak repair are part of the same job — the entry point is sealed or rebuilt, and any wet insulation or damaged decking found along the way is flagged in writing so you can decide how to handle it.",
        ],
      },
      {
        heading: "How to fix a roof leak so it stays fixed",
        paragraphs: [
          "A patch of roofing cement smeared over a leak is not a repair. It cracks, it traps water, and it hides the real problem until the damage underneath is worse. A lasting fix replaces the failed part: new flashing where flashing failed, a new boot where the boot cracked, new shingles where shingles lifted or tore — each layer put back in the order the roof was designed for, so water sheds over the repair instead of into it.",
          "Your roofer should also check the surrounding area while the roof is open. Flashing that failed in one place is often close to failing nearby, and a small repair now is big savings later. When the work is done, the repaired area is checked for proper sealing and drainage, and you get a clear summary of what was found and what was fixed — documented, with photos you keep.",
        ],
      },
      {
        heading: "Leaking roof repair near you — when to call now",
        paragraphs: [
          "Call right away if water is actively dripping, if the ceiling is sagging or bulging, or if the stain grows with every rain. Contain the water with buckets, move valuables and electronics away, and do not climb onto a wet roof yourself. If the leak is active and heavy, emergency tarping can stop the water first while the permanent repair is planned.",
          "If the stain is old and dry, you have more time — but not unlimited time. A slow leak is still wetting the deck every time it rains. A free inspection tells you whether you need a repair this week or can plan it calmly, and whether the roof as a whole still has enough life to make repair the right call. Repair or replace — you get a straight answer either way.",
        ],
      },
    ],
    benefits: [
      { title: "Find the real entry point", text: "Leaks are traced from the ceiling stain back to where water actually gets in — flashing, boots, valleys, or lifted shingles." },
      { title: "Stop the leak first", text: "Active leaks are stabilized fast, with emergency tarping when the weather will not wait." },
      { title: "Fixed at the cause", text: "Failed parts are replaced, not smeared over — so the repair holds through the next storm season." },
      { title: "Written, itemized estimate", text: "You see the scope and the price in writing before work starts. No surprises after." },
      { title: "Surrounding area checked", text: "Nearby flashing and shingles are inspected while the roof is open, so the next leak is caught early." },
    ],
    process: [
      { title: "Leak inspection", text: "Your roofer checks the roof surface, flashing details, and the attic above the stain to trace the water to its entry point." },
      { title: "Photo report & estimate", text: "You see photos of what failed and get a written, itemized estimate for the repair." },
      { title: "Repair", text: "The failed flashing, boot, or shingles are replaced in the correct order, and the surrounding area is checked." },
      { title: "Seal & drainage check", text: "The repaired area is verified for proper sealing and water shedding before the job is signed off." },
    ],
    faqs: [
      { question: "How much does roof leak repair cost?", answer: "It depends on the entry point and how much material must be replaced. HomeAdvisor puts general roof repair at $395 to $1,970, averaging about $1,176. A free inspection and written estimate is the only honest way to price your specific leak." },
      { question: "Why is my ceiling leaking when the roof looks fine?", answer: "Because water travels. It gets in at a flashing detail or a lifted shingle, runs down the deck or a rafter, and drips through the ceiling feet away from the hole. The roof can look normal from the ground while a small detail failure lets water in every rain." },
      { question: "Can a roof leak be repaired in the rain?", answer: "Emergency tarping can stop active water entry in wet weather, but permanent repairs need a dry surface to seal properly. Your roofer will stabilize the roof first and return to finish the repair when conditions allow." },
      { question: "Will one leak repair fix the problem for good?", answer: "A repair at the real entry point, on a roof with service life left, should hold for years. If leaks keep appearing in new places, the roof itself may be near the end of its life, and replacement becomes the honest recommendation." },
      { question: "Should I wait and watch a small stain?", answer: "A small stain means water is already inside the roof system, wetting insulation and decking. Watching it rarely makes it cheaper. A free inspection tells you how urgent it is and what the fix involves." },
    ],
    relatedSlugs: ["roof-repair", "roof-inspection", "storm-damage-roof-repair", "emergency-roof-repair"],
  },
  {
    slug: "gutter-installation",
    name: "Gutter Installation",
    shortName: "Gutters",
    tagline: "Seamless gutters that move water away from your roof, walls, and foundation.",
    heroImage: "/images/residential.jpg",
    heroImageAlt: "Seamless gutter installation on a suburban home in the United States",
    route: "/services/gutter-installation",
    category: "Gutters & Exterior",
    intro: [
      "Gutters do quiet, essential work. Every rainstorm sends hundreds of gallons of water off your roof, and the gutter system decides where that water goes — safely away from the house, or straight down the walls and into the foundation. Old, sagging, or undersized gutters are behind a long list of expensive problems: rotted fascia, stained siding, flooded basements, and washed-out landscaping.",
      "PeakGuard Roofing connects you with local professionals who install seamless gutter systems sized for your roof and your rainfall. Seamless gutters are formed on site from a single piece of material, so there are no joints along the run to leak, sag, or pull apart — just clean lines, correct slope, and downspouts placed where the water needs to go.",
    ],
    sections: [
      {
        heading: "How much does seamless gutter installation cost?",
        paragraphs: [
          "Seamless gutters cost less than most homeowners expect. HomeAdvisor's data puts seamless gutter installation between $658 and $1,798 for a typical home, depending on the size of the house, the material, and how many downspouts the roof needs. Aluminum is the most common choice — it does not rust, it takes color well, and it keeps the price reasonable. Copper and steel cost more and suit specific home styles.",
          "Gutter guards are the common add-on. HomeAdvisor puts gutter guard installation at roughly $7 to $10 per linear foot. Guards keep leaves and debris out so the system keeps flowing between cleanings — worth it most on homes under heavy tree cover. Your written estimate lists gutters, downspouts, and guards separately, so you can see exactly what each part costs and decide with clear numbers.",
        ],
      },
      {
        heading: "Gutter replacement: signs your system is done",
        paragraphs: [
          "Gutters tell you when they are finished. Rust spots and holes, seams that drip in every rain, sections that sag or pull away from the fascia, and water marks on the siding below the roofline all mean the system is no longer moving water where it should. Peeling paint on the fascia board and mildew near the foundation are later warnings — the water has been going to the wrong place for a while.",
          "Gutter repair makes sense for a single loose section or one leaking joint on an otherwise sound system. When the whole run is sagging, rusted, or undersized for the roof, gutter replacement is the better spend: one visit, one system, correct slope throughout, and downspouts sized and placed for the actual roof area. A free inspection shows you which case you are in, with photos.",
        ],
      },
      {
        heading: "Downspout installation and drainage done right",
        paragraphs: [
          "Gutters only collect the water — downspouts decide where it ends up. Too few downspouts, or downspouts that dump water beside the foundation, undo everything the gutters did. Proper downspout installation means enough outlets for the roof size, elbows and extensions that carry water several feet from the house, and splash blocks or drainage connections where the yard needs them.",
          "This is the part of the job that protects your foundation and basement. Water pooled against a foundation finds its way in through cracks and joints, and it does so quietly, storm after storm. Getting drainage right during gutter installation is far cheaper than waterproofing a basement later — and it keeps mulch, flower beds, and walkways from washing out every time it rains hard.",
        ],
      },
      {
        heading: "Gutters and your roof: one system, planned together",
        paragraphs: [
          "Gutters and roofing work as one system. The drip edge at the roof's edge should shed water into the gutter, not behind it. Gutters hung too high can trap water against the shingles; hung too low or with the wrong slope, they overflow in heavy rain. When gutters are installed with the roof in mind — correct height, correct slope, fascia checked and sound — both last longer.",
          "If you are already planning a roof replacement or repair, that is the ideal time to handle gutters too: one crew, one setup, and the roof edge details finished properly. If the roof is fine and only the gutters are failing, a standalone gutter installation is a one-day job for most homes. Either way, you get a free inspection, a photo report, and an itemized price in writing before you decide — no pressure, no obligation.",
        ],
      },
    ],
    benefits: [
      { title: "Seamless, formed on site", text: "No joints along the run means no seam leaks and a clean, straight line along the roof edge." },
      { title: "Sized for your roof", text: "Gutter and downspout capacity matched to your roof area and local rainfall, not a one-size guess." },
      { title: "Protects the foundation", text: "Downspouts carry water away from the house, where it cannot pool against the foundation." },
      { title: "Fascia checked first", text: "The board the gutters hang from is inspected, so new gutters are not mounted on rotted wood." },
      { title: "Itemized written estimate", text: "Gutters, downspouts, and guards priced separately in writing — clear numbers, no surprises." },
    ],
    process: [
      { title: "Inspection & measurement", text: "Your installer measures the roofline, checks the fascia, and plans downspout placement for proper drainage." },
      { title: "Written estimate", text: "You receive an itemized estimate for gutters, downspouts, and any guards — before work starts." },
      { title: "Installation", text: "Seamless gutters are formed on site, hung at the correct slope, and downspouts are fitted and extended away from the foundation." },
      { title: "Water check & cleanup", text: "The system is checked for flow and drainage, old material is hauled away, and the yard is left clean." },
    ],
    faqs: [
      { question: "How much does gutter installation cost?", answer: "HomeAdvisor puts seamless gutter installation at $658 to $1,798 for a typical home, depending on size, material, and downspout count. Gutter guards add roughly $7 to $10 per linear foot. A written estimate gives you the exact number for your home." },
      { question: "Are seamless gutters worth it over sectional gutters?", answer: "For most homes, yes. Sectional gutters have a joint every ten feet, and every joint is a future leak. Seamless gutters are formed in one piece on site, so they leak less, sag less, and look cleaner — for a modest difference in price." },
      { question: "Do I need gutter guards?", answer: "It depends on your trees. Homes under heavy leaf cover benefit most — guards keep the system flowing and cut cleaning to a minimum. On a home with few trees nearby, regular cleaning may be enough. Your installer will give you a straight answer for your situation." },
      { question: "How long does gutter installation take?", answer: "Most homes are done in a single day. The gutters are formed on site, so there is no waiting on factory lengths, and old gutters are removed and hauled away as part of the job." },
      { question: "Can gutters be replaced without replacing the roof?", answer: "Yes. Gutter installation is independent of the roof itself, as long as the fascia board is sound. If the fascia is rotted, it is repaired first so the new system hangs securely." },
    ],
    relatedSlugs: ["roof-replacement", "roof-repair", "roof-inspection", "roof-leak-repair"],
  },
  {
    slug: "flat-roofing",
    name: "Flat Roofing",
    shortName: "Flat Roofing",
    tagline: "Flat roof repair and replacement for homes, additions, and commercial buildings.",
    heroImage: "/images/commercial.jpg",
    heroImageAlt: "Flat roofing installation on a low-slope building roof in the United States",
    route: "/services/flat-roofing",
    category: "Materials",
    intro: [
      "Flat roofs are not truly flat — they are low-slope systems designed to move water slowly and surely to drains and scuppers. When they work, they are durable, economical, and easy to maintain. When they fail, they fail in a specific way: ponding water, seam leaks, and blisters that let moisture into the insulation below, often for a long time before anyone notices inside.",
      "PeakGuard Roofing connects you with local roofing professionals experienced in flat and low-slope systems — TPO, EPDM, modified bitumen, and roof coatings — for homes with flat sections, additions, garages, and commercial buildings. The right system depends on the building, the climate, and the budget, and the honest differences between them are explained plainly before you spend anything.",
    ],
    sections: [
      {
        heading: "Flat roof repair: ponding water, seams, and leaks",
        paragraphs: [
          "Flat roof repair starts with drainage. Water that ponds on a flat roof for more than a couple of days after rain is a warning sign — it adds weight, breaks down seams and coatings, and finds every pinhole in the membrane. Blocked drains and scuppers are the simplest cause and the cheapest fix. Low spots in the deck are the harder one, and they need tapered insulation or a corrected slope, not just another patch.",
          "Seams are the other common failure. On membrane roofs, the seams are the system: a seam that was not welded or sealed correctly will open slowly and leak in a way that is hard to trace, because water travels under the membrane before it shows inside. A proper flat roof inspection checks seams, flashing at walls and curbs, drains, and the surface for blisters and cracks — then documents what was found with photos so the repair scope is based on evidence.",
        ],
      },
      {
        heading: "TPO, EPDM, and modified bitumen: choosing a flat roof system",
        paragraphs: [
          "TPO roofing is the most common modern choice for flat and low-slope roofs. The membrane is heat-welded at the seams, which makes a strong, watertight joint, and its light color reflects heat in sunny climates. Installed TPO typically runs about $5.50 to $8.50 per square foot, depending on thickness, insulation, and how the membrane is attached.",
          "EPDM is a rubber membrane known for durability and flexibility in cold climates. Modified bitumen is an asphalt-based system, often installed in layers, that suits many existing roofs and smaller flat sections on homes. Roof coatings are a different option again: applied over a sound existing roof, a coating can extend its life and improve reflectivity for far less than a full replacement — but only if the roof underneath is dry and structurally sound. Your roofer explains which system fits your building and why, with cost ranges up front.",
        ],
      },
      {
        heading: "How much does flat roof replacement cost?",
        paragraphs: [
          "Flat roof replacement cost is driven by size, insulation, and what has to come off first. A recover — a new membrane over the existing roof — costs less than a full tear-off, but it is only honest if the existing roof and insulation are dry. Wet insulation trapped under a new membrane keeps rotting the deck, so a moisture check comes before any recover recommendation.",
          "Because every flat roof is different, the reliable number comes from an inspection and a written, itemized estimate: membrane, insulation, flashing, drains, and disposal listed separately. That lets you compare quotes fairly and see exactly what you are paying for. Financing options can be discussed at the same time, so the decision is based on clear numbers rather than a guess.",
        ],
      },
      {
        heading: "Flat roofs on homes and commercial buildings",
        paragraphs: [
          "Flat sections show up on homes more often than people think: additions, garages, porches, and modern-style houses. Shingles cannot go on a low slope — they need pitch to shed water — so these sections need a membrane system, tied into the sloped roof above it with correct flashing. Done right, the flat section stops being the weak point of the house.",
          "On commercial buildings, flat roofing is the standard, and the priorities shift to drainage over thousands of square feet, foot traffic from HVAC crews, and work planned around business operations. Either way, the rules are the same: drainage first, seams done properly, flashing at every wall and penetration, and a maintenance inspection once or twice a year to catch small issues before they become leaks. A free inspection and photo report is the right first step.",
        ],
      },
    ],
    benefits: [
      { title: "Drainage checked first", text: "Ponding water, blocked drains, and low spots are found and fixed — the root cause of most flat roof failures." },
      { title: "The right membrane for the building", text: "TPO, EPDM, modified bitumen, or coating — chosen for your climate, building, and budget, with honest trade-offs." },
      { title: "Seams done properly", text: "Welded or sealed seams are the heart of a flat roof. They are installed and checked to specification." },
      { title: "Recover only when honest", text: "A new membrane over the old roof is offered only when the existing roof is dry and sound — never over trapped moisture." },
      { title: "Itemized written estimate", text: "Membrane, insulation, flashing, and disposal priced separately in writing. No surprises." },
    ],
    process: [
      { title: "Flat roof inspection", text: "Your roofer checks drainage, seams, flashing, drains, and the surface for blisters, cracks, and ponding." },
      { title: "System & estimate", text: "You receive a written scope with the recommended system, materials, schedule, and itemized price." },
      { title: "Repair or installation", text: "The membrane, insulation, and flashing are installed in the correct order, with seams welded or sealed to specification." },
      { title: "Drainage check & walkthrough", text: "Drains and scuppers are verified clear and flowing, and the finished roof is walked with you." },
    ],
    faqs: [
      { question: "How long does a flat roof last?", answer: "It depends on the system, installation quality, and maintenance. A well-installed TPO or EPDM roof commonly serves for two decades or more. Ponding water and neglected seams are what shorten that life, which is why drainage and regular inspection matter so much." },
      { question: "Can a flat roof be repaired instead of replaced?", answer: "Often, yes. Seam repairs, flashing fixes, drain corrections, and coatings can extend a sound flat roof's life for years. Replacement is the honest call when insulation is wet, the membrane is failing across the whole surface, or repairs keep chasing new leaks." },
      { question: "What is ponding water and why does it matter?", answer: "Ponding is water that stands on a flat roof long after rain ends. It adds weight, breaks down seams and coatings, and accelerates membrane aging. It usually means blocked drains or low spots in the deck, and it should be corrected rather than ignored." },
      { question: "TPO or EPDM — which is better?", answer: "Neither is universally better. TPO offers welded seams and heat reflectivity, which suits sunny climates. EPDM is a proven rubber membrane that stays flexible in the cold. The right choice depends on your building and climate, and your roofer will explain the trade-offs plainly." },
      { question: "Can shingles go on a flat or low-slope roof?", answer: "No. Shingles need a minimum pitch to shed water. Low-slope sections need a membrane system such as TPO, EPDM, or modified bitumen, flashed correctly into the sloped roof above." },
    ],
    relatedSlugs: ["commercial-roofing", "roof-repair", "metal-roofing", "roof-inspection"],
  },
];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getRoutedServices(): Service[] {
  return SERVICES.filter((s) => s.route !== null);
}
