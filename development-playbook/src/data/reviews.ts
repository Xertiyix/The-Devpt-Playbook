import type { Review } from "@/lib/types";

// Book reviews for The Library. Real titles; the takes are editorial opinion.
export const reviews: Review[] = [
  {
    slug: "the-real-estate-game-poorvu",
    title: "The Real Estate Game",
    author: "William J. Poorvu",
    year: 1999,
    category: "Development",
    verdict: "Essential",
    rating: 5,
    bestFor: "Anyone learning how a deal actually fits together",
    summary:
      "Still the cleanest introduction to the logic of a real estate deal. Poorvu — who taught the subject at Harvard for decades — frames every project around people, property, capital, and the external environment, and shows how the four interact through a deal's life. It is dated on numbers and untouched by today's data tools, but the mental model has not aged a day.",
    takeaways: [
      "A deal is a system of people, property, and capital — not a spreadsheet",
      "The same framework scales from a duplex to a tower",
      "Risk lives in the assumptions you are least willing to examine",
    ],
  },
  {
    slug: "order-without-design-bertaud",
    title: "Order Without Design",
    author: "Alain Bertaud",
    year: 2018,
    category: "Urbanism",
    verdict: "Essential",
    rating: 5,
    bestFor: "Developers and policymakers who want to read a city like an economist",
    summary:
      "The most useful book on cities written for people who build in them. Bertaud, an urban planner who came to think like an economist, argues that cities are labour markets first and design objects second — and that land prices, mobility, and floor-area rules shape outcomes far more than master plans. Indispensable for anyone working in fast-growing African and Asian cities.",
    takeaways: [
      "A city is a labour market; everything else follows from access to it",
      "Floor-area and land-use rules quietly set what gets built and for whom",
      "Plans that ignore land markets get overwhelmed by them",
    ],
  },
  {
    slug: "triumph-of-the-city-glaeser",
    title: "Triumph of the City",
    author: "Edward Glaeser",
    year: 2011,
    category: "Cities",
    verdict: "Worth it",
    rating: 4,
    bestFor: "Readers who want the case for density made well",
    summary:
      "Glaeser's exuberant argument that cities are humanity's greatest invention — engines of productivity, ideas, and upward mobility. The optimism occasionally outruns the evidence, and the policy prescriptions travel less well to the Global South than he implies, but the core case for height, density, and proximity is made with rare clarity.",
    takeaways: [
      "Proximity compounds ideas; density is an economic asset, not a cost",
      "Restricting supply in productive cities is a tax on opportunity",
      "Read the optimism critically against local market realities",
    ],
  },
  {
    slug: "death-and-life-jacobs",
    title: "The Death and Life of Great American Cities",
    author: "Jane Jacobs",
    year: 1961,
    category: "Urbanism",
    verdict: "Essential",
    rating: 5,
    bestFor: "Anyone who designs or approves anything at street level",
    summary:
      "The book that taught a century to look at streets before plans. Jacobs' attack on top-down urban renewal — and her defence of mixed use, short blocks, and the sidewalk economy — remains the sharpest argument for liveability ever written. Every densification debate still runs on her terms, whether the participants know it or not.",
    takeaways: [
      "Liveability is made at the scale of the block and the sidewalk",
      "Mixed use and fine grain create the safety and vitality plans cannot",
      "Beware any scheme that erases the street to improve the city",
    ],
  },
  {
    slug: "how-buildings-learn-brand",
    title: "How Buildings Learn",
    author: "Stewart Brand",
    year: 1994,
    category: "Architecture",
    verdict: "Worth it",
    rating: 4,
    bestFor: "Architects and asset managers thinking past handover",
    summary:
      "Brand's study of what happens to buildings after they are finished — how they are adapted, abused, loved, and rebuilt over decades. His 'shearing layers' idea, that a building is several systems changing at different speeds, is the most useful thing an architect or an asset manager can carry into a project. A quiet corrective to the photograph-on-completion view of architecture.",
    takeaways: [
      "Buildings change at different speeds — design for the slow layers, flex the fast ones",
      "Adaptability is a financial property, not just an architectural one",
      "The completion photo is the beginning, not the end, of the story",
    ],
  },
  {
    slug: "the-box-levinson",
    title: "The Box",
    author: "Marc Levinson",
    year: 2006,
    category: "Capital",
    verdict: "Worth it",
    rating: 4,
    bestFor: "Anyone underwriting industrial, logistics, or port-adjacent assets",
    summary:
      "How the shipping container reshaped global trade — and, quietly, the geography of industrial real estate. Levinson's history is a masterclass in how a dull standard can move billions in value and strand whole districts. If you touch logistics, warehousing, or anything near a port or a corridor, the second-order lessons are worth the read.",
    takeaways: [
      "Standards and infrastructure relocate value faster than buildings can adjust",
      "Today's prime logistics node is yesterday's bet on a corridor",
      "Underwrite the network the asset sits in, not just the asset",
    ],
  },
];
