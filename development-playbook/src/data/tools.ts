import type { Tool } from "@/lib/types";

export const tools: Tool[] = [
  {
    slug: "development-feasibility-calculator",
    name: "Development Feasibility Calculator",
    helpsWith:
      "Test whether a scheme pencils — land, build cost, GFA, sales/rent, and residual profit in one view.",
    status: "Available",
    pillar: "Capital & Underwriting",
    faq: [
      {
        q: "What does the development feasibility calculator do?",
        a: "It tests whether a scheme pencils. From your floor area, sale price, build cost, fees, finance and target return it computes gross development value, total development cost, profit on cost, the margin on GDV, and the residual land value the deal can bear.",
      },
      {
        q: "What is a good profit on cost for a development?",
        a: "Many developers target around 15-20% profit on cost (or a similar margin on gross development value) to compensate for risk. The right hurdle depends on the market, the cost of capital, and how much risk the scheme carries.",
      },
      {
        q: "How is residual land value calculated?",
        a: "Residual land value is gross development value divided by (1 + target profit on cost), minus all construction, fees, contingency, marketing and finance costs - what is left for the land once the scheme hits its target return.",
      },
    ],
  },
  {
    slug: "rental-yield-calculator",
    name: "Rental Yield Calculator",
    helpsWith:
      "Move between gross and net yield, factor in voids and operating costs, and compare assets on a like-for-like basis.",
    status: "Available",
    pillar: "Capital & Underwriting",
    faq: [
      {
        q: "What is the difference between gross and net rental yield?",
        a: "Gross yield is annual rent divided by the purchase price. Net yield is net operating income - rent after vacancy and operating costs - divided by the all-in invested amount including acquisition costs. Net yield is what you actually keep.",
      },
      {
        q: "What is a good rental yield in Kenya?",
        a: "Residential net yields in Nairobi commonly land around 4-6% after vacancy and operating costs, with gross yields a couple of points higher. Always reason from net yield, not the headline gross figure.",
      },
      {
        q: "What is a cap rate?",
        a: "The capitalisation rate is net operating income divided by the property price - a measure of the unlevered income return, used to compare and value income-producing assets.",
      },
    ],
  },
  {
    slug: "land-residual-calculator",
    name: "Land Residual Calculator",
    helpsWith:
      "Work backwards from end value and cost to the price a site can actually bear — before you overpay for the story.",
    status: "Available",
    pillar: "Development Logic",
    faq: [
      {
        q: "What is residual land value?",
        a: "It is the maximum price a site can bear: the end value of the scheme less all construction, fees, contingency, marketing and finance costs and the developer's required profit.",
      },
      {
        q: "How do you value land for development?",
        a: "By the residual method. Start from gross development value, subtract build and associated costs and the target profit, and what remains is what you can pay for the land.",
      },
      {
        q: "Why is my residual lower than the asking price?",
        a: "Either the end value is too low, costs are too high, or the target return is too demanding for that land price. The tool shows the headroom so you can negotiate the land, lift value, or cut cost.",
      },
    ],
  },
  {
    slug: "construction-cost-sensitivity-tool",
    name: "Construction Cost Sensitivity Tool",
    helpsWith:
      "See how the return moves as build cost, programme, and contingency shift — and which line item is doing the damage.",
    status: "Coming soon",
    pillar: "Design & Delivery",
  },
  {
    slug: "apartment-mix-optimizer",
    name: "Apartment Mix Optimizer",
    helpsWith:
      "Balance studios, one-beds, and larger units against rentable area, absorption, and revenue per square metre.",
    status: "Coming soon",
    pillar: "Development Logic",
  },
  {
    slug: "reit-acquisition-screener",
    name: "REIT Acquisition Screener",
    helpsWith:
      "Screen candidate assets against yield, WALE, tenant quality, and capital-structure fit for a listed vehicle.",
    status: "Coming soon",
    pillar: "Capital & Underwriting",
  },
];
