import type { GlossaryTerm } from "@/lib/types";

// Answer-first definitions — written to be quoted by readers and AI alike.
export const glossary: GlossaryTerm[] = [
  {
    slug: "gross-development-value",
    term: "Gross Development Value",
    abbr: "GDV",
    category: "Capital & valuation",
    definition:
      "The total market value of a completed development — what all the units or lettable space are worth once sold or capitalised. It is the starting point of almost every feasibility, because every cost and the land price are tested against it.",
  },
  {
    slug: "residual-land-value",
    term: "Residual Land Value",
    category: "Capital & valuation",
    definition:
      "The maximum a developer can pay for a site and still hit their target profit. It is GDV minus all construction, fees, marketing and finance costs and the required profit — what is left over for the land.",
  },
  {
    slug: "net-operating-income",
    term: "Net Operating Income",
    abbr: "NOI",
    category: "Capital & valuation",
    definition:
      "A property's annual income after vacancy and operating costs but before debt and tax. It is the number that drives value for an income-producing asset.",
  },
  {
    slug: "cap-rate",
    term: "Capitalisation Rate",
    abbr: "Cap rate",
    category: "Capital & valuation",
    definition:
      "NOI divided by the property's price or value, as a percentage. A lower cap rate means a more expensive — or lower-risk — asset; it is the income yield an unlevered buyer is willing to accept.",
  },
  {
    slug: "gross-vs-net-yield",
    term: "Gross vs Net Yield",
    category: "Capital & valuation",
    definition:
      "Gross yield is annual rent over price; net yield is income after vacancy and operating costs over the all-in invested amount. The gap between them — often two points or more — is the real cost of owning and running the asset.",
  },
  {
    slug: "profit-on-cost",
    term: "Profit on Cost vs Margin on GDV",
    category: "Capital & valuation",
    definition:
      "Two ways to express development profit: profit divided by total cost, or profit divided by GDV. They are not the same number, so agree which one a target refers to before comparing deals.",
  },
  {
    slug: "ltc-ltv",
    term: "Loan-to-Cost / Loan-to-Value",
    abbr: "LTC / LTV",
    category: "Capital & valuation",
    definition:
      "LTC is debt as a share of total project cost; LTV is debt as a share of value. Lenders size loans against both, and the gap is the equity the sponsor must find.",
  },
  {
    slug: "plot-ratio",
    term: "Plot Ratio",
    abbr: "FAR",
    category: "Development & design",
    definition:
      "The ratio of permitted gross floor area to site area, also called floor area ratio. It is the single biggest planning lever on what a site is worth, because it sets how much sellable area the land can carry.",
  },
  {
    slug: "gfa-vs-nsa",
    term: "Gross Floor Area vs Net Saleable Area",
    abbr: "GFA / NSA",
    category: "Development & design",
    definition:
      "GFA is the total built area; net saleable or lettable area is what you can actually sell or rent, after cores, corridors, walls and plant. The ratio between them quietly makes or breaks a scheme.",
  },
  {
    slug: "net-to-gross-efficiency",
    term: "Net-to-Gross Efficiency",
    category: "Development & design",
    definition:
      "Net saleable area as a percentage of gross floor area, typically 75–85% for apartments. Every point of lost efficiency is sellable area you paid to build but cannot sell.",
  },
  {
    slug: "highest-and-best-use",
    term: "Highest and Best Use",
    category: "Development & design",
    definition:
      "The legally permissible, physically possible, and financially optimal use of a site. Feasibility starts by asking what a parcel should become — not what the seller imagined.",
  },
  {
    slug: "contingency",
    term: "Contingency",
    category: "Development & design",
    definition:
      "A budgeted allowance for the costs you cannot yet name — design changes, ground surprises, price movement. Spending it is normal; not having it is how projects fail.",
  },
  {
    slug: "absorption-rate",
    term: "Absorption Rate",
    category: "Income & structures",
    definition:
      "How fast units sell or let, usually per month. Slow absorption ties up capital and runs up finance costs, so it belongs in the model, not the brochure.",
  },
  {
    slug: "wale",
    term: "Weighted Average Lease Expiry",
    abbr: "WALE",
    category: "Income & structures",
    definition:
      "The average unexpired lease term across a building's tenants, weighted by income. A long WALE means secure, predictable income; a short one means re-letting risk is near.",
  },
  {
    slug: "reit",
    term: "Real Estate Investment Trust",
    abbr: "REIT",
    category: "Income & structures",
    definition:
      "A listed or regulated vehicle that holds income-producing property and passes most of its rental income to investors. It lets people own real estate like a share, with liquidity and usually tax efficiency.",
  },
  {
    slug: "void",
    term: "Void / Vacancy",
    category: "Income & structures",
    definition:
      "The income lost while space is empty or rent goes uncollected. A realistic void assumption is what separates honest underwriting from optimistic underwriting.",
  },
];
