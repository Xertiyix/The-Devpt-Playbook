import type { Essay } from "@/lib/types";

// Local editorial archive. Replace or extend with a CMS / MDX loader later.
export const essays: Essay[] = [
  {
    slug: "why-capital-decides-the-skyline",
    title: "Why the cost of capital decides the skyline",
    category: "Capital",
    summary:
      "Long before an architect drafts a floor plate, the required return has already chosen the building's height, mix, and finish. A walk through how underwriting writes the brief.",
    readingTime: 9,
    date: "2026-06-12",
    featured: true,
  },
  {
    "slug": "studio-apartment-boom-nairobi",
    "title": "The studio apartment boom and what it is really pricing",
    "category": "Nairobi",
    "summary": "Nairobi's micro-units are not a design trend - they are a financing response to land prices and the math of rentable area. Reading the signal behind the supply.",
    "readingTime": 9,
    "date": "2026-05-28",
    "featured": true,
    "updated": "2026-06-24",
    "tldr": "Nairobi's studio and one-bed boom was a financing response, not a design fashion. With prime inner-suburb land near KES 420 million an acre, the smallest units squeeze the most sellable homes - and the most affordable ticket prices - out of an expensive plot. But the same residual arithmetic led every developer to build the same product, and supply has now outrun demand: one-bed and studio vacancy in Kilimani has passed 15% while rents sit flat. Unit size follows capital - and the edge disappears the moment everyone can see it.",
    "content": [
      {
        "type": "h2",
        "text": "Why the smallest units multiplied fastest"
      },
      {
        "type": "p",
        "text": "Walk through Kilimani, Kileleshwa or the denser pockets of Westlands and the same building repeats: slim blocks of studios and one-beds, marketed at first-time buyers and the buy-to-let crowd. It looks like a style. It is really a spreadsheet. The decision to build small is made on the [residual land value](/glossary#residual-land-value) line long before an architect is briefed."
      },
      {
        "type": "p",
        "text": "Start with the land. An acre in Kilimani changes hands at around **KES 420 million**, and Kileleshwa is not far behind. At those prices the only way the numbers work is to extract the maximum sellable area the [plot ratio](/glossary#plot-ratio) allows, and then slice that area into the largest possible number of separately sellable units. Small units do both."
      },
      {
        "type": "stat",
        "value": "KES 420M",
        "label": "Approximate price of an acre in Kilimani - the land cost that pushes developers toward the smallest sellable unit.",
        "source": "HassConsult Land Index, 2025-26"
      },
      {
        "type": "p",
        "text": "Two forces compound. Revenue per square metre is highest at the small end - a 45 sqm studio sells for around **KES 5.2 million** in a new Kilimani scheme, far more per square metre than a 120 sqm three-bed in the same block. And the ticket price stays inside what a salaried buyer or a leveraged investor can fund. The result is predictable: apartments now make up **71% of Nairobi's sales market**, up from under a quarter in 2001, with the studio and one-bed at the centre of that shift."
      },
      {
        "type": "h2",
        "text": "The number under the narrative"
      },
      {
        "type": "p",
        "text": "The brochure says lifestyle. The model says revenue per square metre, absorption, and the cost of capital. Every developer working an expensive inner-suburb plot runs the same [feasibility](/tools/development-feasibility-calculator): high land cost, fixed plot ratio, so maximise unit count and revenue density. When the inputs are the same, the output is the same - which is why the product converged on a narrow band of small, similar units."
      },
      {
        "type": "quote",
        "text": "Unit size is a financing decision wearing an architectural costume."
      },
      {
        "type": "p",
        "text": "This is the quiet danger of a residual model that everyone can run. The arithmetic that makes a studio scheme pencil for the first mover makes it pencil for the next twenty. Each one is individually rational; collectively they build the same thing, into the same submarket, at the same time. The edge that let the early studio blocks sell out is competed away the moment the math becomes common knowledge."
      },
      {
        "type": "h2",
        "text": "What the boom is now pricing"
      },
      {
        "type": "p",
        "text": "The bill is arriving as vacancy. In Kilimani, average vacancy for one-bedroom units passed **15% in 2024**, against roughly 8% for two-beds in the same area - a direct signal that the small-unit segment has been over-supplied relative to demand. Rents have followed: Kilimani apartment rents moved about **+0.1% year-on-year** into early 2026, essentially flat, and Westlands apartment prices fell **11.5%** across 2025 as new stock met softer demand."
      },
      {
        "type": "stat",
        "value": "15%+",
        "label": "One-bed and studio vacancy in Kilimani in 2024, versus about 8% for two-beds - the over-supply showing up as empty units.",
        "source": "Cytonn, 2025 Annual Market Review"
      },
      {
        "type": "p",
        "text": "None of this means the studio was a mistake. It means the window has closed in the inner suburbs. A buyer underwriting a studio in Kilimani today faces longer letting times and flatter rents than the brochure comparables from five years ago imply - and the yield arithmetic that justified the product has quietly weakened."
      },
      {
        "type": "h2",
        "text": "Gross flatters; net is what is left"
      },
      {
        "type": "p",
        "text": "Headlines help the confusion. Nairobi's city-wide rental yield reached **7.4% in late 2025, its highest in nearly two decades** - a genuinely strong number, driven by rents rising while prices grew slowly. But a city average is not your unit, and a gross figure is not what you keep. Run a real studio through the [rental yield calculator](/tools/rental-yield-calculator) with an honest void and operating-cost assumption and the [net yield](/glossary#gross-vs-net-yield) lands well below the gross - and in an over-supplied submarket, the void line is the one doing the damage."
      },
      {
        "type": "p",
        "text": "That gap, gross to net, is the whole game in a softening segment. A 7-8% gross yield can become 4-5% net once you price in the months a unit sits empty, the management, the service-charge shortfalls and the wear of the high tenant turnover that small units attract. The developers still winning are the ones who underwrote to net from the start."
      },
      {
        "type": "h2",
        "text": "Reading the next one before it prices in"
      },
      {
        "type": "p",
        "text": "The money has already moved. The stronger yields now sit where the arithmetic still has room: satellite towns posted around **5.2%** - their best since 2019 - and modest units priced **KES 3-6 million** in Syokimau, Ruiru, Kitengela and Juja are generating 7-10% with real occupancy. Same residual logic, earlier in its cycle, before everyone arrives."
      },
      {
        "type": "p",
        "text": "The transferable lesson is not that studios are bad or satellite towns are good. It is that unit size follows capital, and that a residual model everyone shares stops being an edge the moment it is shared. The discipline is to run your own [feasibility](/tools/development-feasibility-calculator) and [land residual](/tools/land-residual-calculator) to net, price the void honestly, and be early to the node rather than loud in it. Read the building, not the brochure."
      }
    ],
    "faq": [
      {
        "q": "Why are there so many studio apartments in Nairobi?",
        "a": "Because high inner-suburb land prices - around KES 420 million an acre in Kilimani - push developers to maximise the number of separately sellable units and the revenue per square metre. Small units do both, and their lower ticket price keeps them within reach of salaried buyers and leveraged investors. The shape of the supply is a financing decision more than a design one."
      },
      {
        "q": "Are studio apartments a good investment in Nairobi in 2026?",
        "a": "It depends heavily on location. In over-supplied inner suburbs like Kilimani, one-bed and studio vacancy passed 15% in 2024 and rents have gone flat, weakening the yield case. Better net yields are currently found in satellite towns and modest KES 3-6 million units, where 7-10% gross yields with real occupancy are reported. Always underwrite to net yield, not the headline gross."
      },
      {
        "q": "What is a good rental yield in Nairobi?",
        "a": "Nairobi's city-wide gross rental yield reached about 7.4% in late 2025, the highest in nearly 20 years. But that is a gross, city-average figure; your unit's net yield, after vacancy and operating costs, is typically several points lower. Reason from net, and treat anything below your cost of capital as a warning."
      }
    ],
    "sources": [
      {
        "label": "HassConsult / Business Quest - Nairobi rental yields reach a 20-year high",
        "href": "https://www.businessquest.co.ke/hass-consultnairobi-city-rental-yields-reach-highest-level-in-20yrs/"
      },
      {
        "label": "Cytonn - Nairobi Metropolitan Area Residential Report 2025",
        "href": "https://cytonnreport.com/topicals/nairobi-metropolitan-area-32"
      },
      {
        "label": "Tuko - List of Nairobi land prices per acre, 2025",
        "href": "https://www.tuko.co.ke/business-economy/597520-list-33-areas-nairobi-land-prices-prices-acre-july-2025/"
      },
      {
        "label": "Integrum - 2025 Construction Costs in Kenya",
        "href": "https://integrum.co.ke/2025-construction-costs-in-kenya-322/"
      }
    ]
  },
  {
    slug: "land-story-to-underwriting-truth",
    title: "From the land story to the underwriting truth",
    category: "Development",
    summary:
      "Every site comes wrapped in a story. The job of feasibility is to find the number under the narrative — and to know which assumptions are doing all the work.",
    readingTime: 8,
    date: "2026-05-14",
  },
  {
    slug: "reits-and-the-patient-capital-gap",
    title: "REITs and the patient-capital gap in East Africa",
    category: "REITs",
    summary:
      "Listed property promised to democratise real estate ownership. Why uptake has lagged, what the structures actually reward, and where the next vehicle could work.",
    readingTime: 12,
    date: "2026-04-30",
  },
  {
    slug: "densification-without-liveability",
    title: "Densification without liveability is just crowding",
    category: "Urban Growth",
    summary:
      "Adding floor area is easy; adding a place worth living in is not. The infrastructure, light, and public-realm thresholds that separate density from decline.",
    readingTime: 10,
    date: "2026-04-16",
  },
  {
    slug: "ai-feasibility-co-analyst",
    title: "AI as a feasibility co-analyst, not an oracle",
    category: "AI for Real Estate",
    summary:
      "Where models genuinely speed up development research — comparables, sensitivity, document review — and where deferring to them quietly imports someone else's assumptions.",
    readingTime: 7,
    date: "2026-04-02",
  },
  {
    slug: "approvals-as-a-cost-of-capital",
    title: "Treat approvals as a cost of capital, not a formality",
    category: "Development",
    summary:
      "Time in the approvals queue is time the capital stack is bleeding. Why the planning calendar belongs in the model, not the appendix.",
    readingTime: 6,
    date: "2026-03-19",
  },
  {
    slug: "reading-a-node-before-it-prices-in",
    title: "Reading a node before the market prices it in",
    category: "Nairobi",
    summary:
      "Westlands, Kilimani, Ruaka — each turned at a moment that was legible in advance. A framework for spotting where infrastructure and demand are about to meet.",
    readingTime: 9,
    date: "2026-03-05",
  },
  {
    slug: "the-feasibility-finish-trap",
    title: "The finish trap: when spec eats the return",
    category: "Architecture",
    summary:
      "Premium materials feel like value and often destroy it. How to test whether a finish level earns its rent or simply flatters the brochure.",
    readingTime: 8,
    date: "2026-02-19",
  },
  {
    slug: "office-development-logic-riverside",
    title: "The logic of a Riverside office, line by line",
    category: "Architecture",
    summary:
      "Working backwards from a real office brief: floor plate, core efficiency, parking ratio, and the small geometric decisions that decide whether it pencils.",
    readingTime: 11,
    date: "2026-02-05",
  },
];
