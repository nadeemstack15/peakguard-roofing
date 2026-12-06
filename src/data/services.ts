/**
 * PeakGuard Roofing — service catalogue (single source of truth).
 *
 * 12 services. 9 are routed as pages; 3 (wind damage, asphalt shingle,
 * emergency repair) are shown as full sections on the /services hub and can
 * be promoted to full routes by adding ONE route folder that renders
 * <ServicePage service={getService("slug")} /> — see README.md.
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
  category: "Replacement & Installation" | "Repair" | "Storm & Damage" | "Materials" | "Property Type";
  intro: string[];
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
    relatedSlugs: ["roof-installation", "asphalt-shingle-roofing", "metal-roofing", "roof-inspection"],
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
    relatedSlugs: ["roof-inspection", "storm-damage-roof-repair", "emergency-roof-repair", "roof-replacement"],
  },
  {
    slug: "roof-installation",
    name: "Roof Installation",
    shortName: "Installation",
    tagline: "New roofs for new builds and additions, installed to specification.",
    heroImage: "/images/roof-installation.jpg",
    heroImageAlt: "Roofer installing shingles on a new roof with a nail gun",
    route: "/services/roof-installation",
    category: "Replacement & Installation",
    intro: [
      "A new roof installation — for a new build, an addition, or a garage — is the one time every layer of the roofing system is built from scratch. Done right, it sets up decades of protection. Done poorly, it creates problems that are expensive to find and fix later.",
      "PeakGuard Roofing connects you with local roofing professionals who install the full system in the correct order: deck, underlayment, flashing, ventilation, and the finished roofing material — each layer installed to the manufacturer's specifications so the system works as designed.",
    ],
    benefits: [
      { title: "Built in the right order", text: "Every layer — deck, underlayment, flashing, ventilation, roofing — is installed in sequence, so nothing is skipped or trapped." },
      { title: "Material matched to the home", text: "Pitch, climate, budget, and the look of the house all shape the right material choice. Your roofer explains the trade-offs." },
      { title: "Ventilation from day one", text: "New installations are the best time to get attic ventilation right, which protects both the roof and the home below it." },
      { title: "Clean, documented work", text: "You receive a clear scope, a schedule, and a final walkthrough — no open ends." },
    ],
    process: [
      { title: "Plans & measurements", text: "Your roofer reviews the plans, measures the roof, and confirms pitch, material, and ventilation requirements." },
      { title: "Written estimate", text: "Materials, labor, and schedule are listed in one written estimate before work begins." },
      { title: "Deck & underlayment", text: "The deck is prepared, underlayment is installed, and flashing is set at every valley, wall, and penetration." },
      { title: "Roofing & ventilation", text: "The roofing material is installed along with ridge caps and the ventilation system." },
      { title: "Final inspection", text: "The finished roof is inspected with you, debris is cleared, and the site is left clean." },
    ],
    faqs: [
      { question: "What is the difference between installation and replacement?", answer: "Installation is a new roof on a new structure (or an addition) — there is no old roof to remove. Replacement removes an existing roof first. The installation work itself is similar, but replacement includes tear-off and deck repair." },
      { question: "How do I choose a roofing material for a new build?", answer: "Consider pitch, local climate, budget, weight, and appearance. Asphalt shingles are the most common choice; metal lasts longer and costs more; tile and slate suit specific styles and structures. Your roofer can walk you through honest pros and cons for your home." },
      { question: "Does a new roof installation need a permit?", answer: "In many areas, yes — roofing work is often subject to local building codes and permits. Your local roofing professional can tell you what your municipality requires." },
      { question: "How long does a new roof installation take?", answer: "It depends on the size and complexity of the roof and the material. A straightforward single-family roof typically takes a few days; larger or more complex roofs take longer. Your roofer will give you a schedule in the estimate." },
    ],
    relatedSlugs: ["roof-replacement", "asphalt-shingle-roofing", "metal-roofing", "residential-roofing"],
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
    relatedSlugs: ["hail-damage-roof-repair", "wind-damage-roof-repair", "emergency-roof-repair", "roof-inspection"],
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
    relatedSlugs: ["storm-damage-roof-repair", "wind-damage-roof-repair", "roof-inspection", "roof-replacement"],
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
    relatedSlugs: ["roof-replacement", "asphalt-shingle-roofing", "residential-roofing", "roof-installation"],
  },
  {
    slug: "residential-roofing",
    name: "Residential Roofing",
    shortName: "Residential",
    tagline: "Roofing for single-family homes, townhouses, and everything in between.",
    heroImage: "/images/residential.jpg",
    heroImageAlt: "Elegant suburban home with a shingled roof in sunlight",
    route: "/residential-roofing",
    category: "Property Type",
    intro: [
      "Your home's roof is the first line of defense for everything underneath it — your family, your belongings, and the structure itself. Residential roofing is about getting that protection right for the specific home: its pitch, its climate, its age, and the way you live in it.",
      "PeakGuard Roofing connects homeowners with local roofing professionals who work on homes like yours every day. Whether it is a repair on a townhouse, a full replacement on a family home, or a new roof on a new build, the approach is the same: inspect first, explain plainly, and do the work properly.",
    ],
    benefits: [
      { title: "Every home type covered", text: "Single-family homes, townhouses, duplexes, and multi-family properties — each with its own roofing needs." },
      { title: "Materials for any style", text: "Architectural shingles, metal, tile, and slate — matched to the home's look and the local climate." },
      { title: "Respect for your home", text: "Landscaping is protected, debris is cleared daily, and the site is left clean." },
      { title: "Clear communication", text: "You know the schedule, the scope, and the price before work starts — and you are kept updated while it runs." },
    ],
    process: [
      { title: "Free inspection & estimate", text: "A local roofer inspects your roof and gives you a written estimate with the recommended scope." },
      { title: "Plan & materials", text: "You choose the material and color; your roofer confirms the schedule and any preparation needed." },
      { title: "Work & daily cleanup", text: "The work is completed with daily cleanup and protection for your landscaping and property." },
      { title: "Final walkthrough", text: "You inspect the finished roof together with your roofer before the job is signed off." },
    ],
    faqs: [
      { question: "What roofing material is best for a typical home?", answer: "Architectural asphalt shingles are the most common choice — a good balance of cost, appearance, and service life. Metal suits homeowners who want longer service life and lower maintenance. The right answer depends on your home's pitch, your climate, and your budget." },
      { question: "How long will my family be disrupted during a roof replacement?", answer: "Most residential replacements take one to three days. There will be noise during work hours, but you can usually stay in the home. Your roofer will explain the schedule and what to expect." },
      { question: "Do you work on townhouses and multi-family homes?", answer: "Yes. Townhouses and multi-family properties have their own considerations — shared walls, HOA rules, access — and your local roofing professional will account for them in the estimate." },
      { question: "What should I do to prepare my home before roofing work?", answer: "Move vehicles away from the house, cover items in the attic, and let your roofer know about fragile landscaping or outdoor items. Your roofer will walk you through the preparation list before the start date." },
    ],
    relatedSlugs: ["roof-replacement", "roof-repair", "asphalt-shingle-roofing", "metal-roofing"],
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
    relatedSlugs: ["roof-repair", "roof-installation", "metal-roofing", "roof-inspection"],
  },
  {
    slug: "wind-damage-roof-repair",
    name: "Wind Damage Roof Repair",
    shortName: "Wind Damage",
    tagline: "Lifted, creased, and missing shingles after high winds — repaired right.",
    heroImage: "/images/storm-damage.jpg",
    heroImageAlt: "House exterior with roof damage after a storm",
    route: null,
    category: "Storm & Damage",
    intro: [
      "High winds do not have to tear a roof off to damage it. Wind lifts shingle edges, breaks the sealant bond, and creases shingles at the fold — damage that is easy to miss from the ground but lets water in for months afterward. A wind-damaged roof often looks fine until the first heavy rain after the storm.",
      "PeakGuard Roofing connects you with local roofing professionals who inspect wind damage the right way: checking the seal on every shingle in the affected area, looking for creasing and nail pull-through, and testing whether the shingles will reseal or need replacing.",
    ],
    benefits: [
      { title: "Seal failure found, not guessed", text: "Wind damage is checked shingle by shingle — lifted edges and broken seals are found by hand, not by eye from the ground." },
      { title: "Creased shingles replaced", text: "A creased shingle will not reseal properly and is a leak waiting to happen. It gets replaced, not patched over." },
      { title: "Full-roof check", text: "Wind hits ridges, hips, and edges hardest — the whole roof is checked, not just the slope facing the storm." },
      { title: "Documentation for claims", text: "Photos and a written assessment record the damage for your insurance conversations." },
    ],
    process: [
      { title: "Wind inspection", text: "Your roofer checks shingle seals, creasing, and flashing across the whole roof, with attention to ridges and edges." },
      { title: "Repair plan", text: "You receive a written plan: which shingles must be replaced, which can reseal, and what it costs." },
      { title: "Repair", text: "Damaged shingles are replaced and seals are restored, with matching materials where available." },
      { title: "Verification", text: "The repaired areas are checked for proper sealing so the next wind does not lift them again." },
    ],
    faqs: [
      { question: "How do I know if wind damaged my roof?", answer: "Look for missing shingles, shingles lying in the yard, and debris in the gutters. But wind also breaks shingle seals without removing the shingle — the damage is invisible from the ground. A professional inspection after any high-wind event is the reliable check." },
      { question: "Can lifted shingles reseal themselves?", answer: "Sometimes, in warm weather, a lifted shingle can reseal on its own. But a creased shingle will not, and a seal that has been broken and re-exposed may fail again. Your roofer can test whether the seal has recovered or the shingle needs replacing." },
      { question: "Is wind damage covered by homeowner's insurance?", answer: "Wind damage is often covered, depending on your policy and the condition of the roof. A documented inspection with photos gives you the record you need for your insurer, who decides the claim." },
      { question: "Should I get an inspection after every windstorm?", answer: "After any storm with strong gusts — especially if you see debris or missing shingles — yes. A quick inspection is cheap; an undetected seal failure is not." },
    ],
    relatedSlugs: ["storm-damage-roof-repair", "hail-damage-roof-repair", "roof-inspection", "roof-repair"],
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
    relatedSlugs: ["roof-replacement", "roof-installation", "metal-roofing", "residential-roofing"],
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
];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getRoutedServices(): Service[] {
  return SERVICES.filter((s) => s.route !== null);
}
