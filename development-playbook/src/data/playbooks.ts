import type { Playbook } from "@/lib/types";

export const playbooks: Playbook[] = [
  {
    slug: "development-lifecycle",
    title: "The Development Lifecycle",
    description:
      "The full arc of a project — land, concept, feasibility, approvals, finance, construction, leasing, operations — with the decisions and gates at each stage.",
    steps: 8,
    category: "Development Logic",
    intro:
      "Every building moves through the same eight stages, whether it is a single apartment block or a city block. What changes is how disciplined the team is at each gate. This playbook walks the full arc — from securing land to running the finished asset — and names the decision that has to be made, and the question that has to be answered, before capital moves to the next stage. Treat the gates as real. Most projects fail not because the idea was wrong, but because a stage was waved through before its question was honestly answered.",
    stages: [
      {
        phase: "01",
        short: "Land",
        title: "Land & Site Control",
        summary:
          "Securing the right to build on a site whose price the end value can actually carry. The deal is half-won or half-lost here.",
        decisions: [
          "Target node, plot ratio, and permitted use",
          "Offer price tested against a land-residual, not the asking price",
          "Title, encumbrances, and access verified before commitment",
          "Services — water, power, sewerage, road — confirmed or costed",
        ],
        gate: "Is the site controllable at a price the end value can bear?",
      },
      {
        phase: "02",
        short: "Concept",
        title: "Concept & Brief",
        summary:
          "Turning a parcel into a credible idea — the massing, the mix, and the design intent that the market and the budget will both accept.",
        decisions: [
          "Highest-and-best use for this site and this cycle",
          "Massing, gross floor area, and unit or tenant mix",
          "Design ambition reconciled against an early cost ceiling",
        ],
        gate: "Does a credible scheme fit the envelope and the market?",
      },
      {
        phase: "03",
        short: "Feasibility",
        title: "Feasibility & Underwriting",
        summary:
          "Proving the numbers. The scheme is converted into a model — cost, revenue, programme, and return — and stress-tested against conservative assumptions.",
        decisions: [
          "Cost plan, revenue assumptions, and absorption profile",
          "Programme and the cost of time in the capital stack",
          "Required return, and the sensitivities that break it",
        ],
        gate: "Does it pencil under conservative assumptions?",
      },
      {
        phase: "04",
        short: "Approvals",
        title: "Approvals & Statutory",
        summary:
          "Earning the right to proceed. Planning, environmental, and building consents are pursued — and the approvals calendar is treated as a cost, not a formality.",
        decisions: [
          "Planning and zoning route, change-of-use where needed",
          "Environmental and statutory clearances (EIA, utilities, NEMA)",
          "The approvals timeline, built into the model and the financing",
        ],
        gate: "Are approvals achievable within the modelled time and cost?",
      },
      {
        phase: "05",
        short: "Finance",
        title: "Finance & Capital Structure",
        summary:
          "Assembling the stack. Debt and equity are arranged, terms negotiated, and conditions precedent cleared before a shovel touches the ground.",
        decisions: [
          "Debt-to-equity mix and sponsor equity commitment",
          "Facility terms, drawdown schedule, and security",
          "Conditions precedent and the cost of capital across the build",
        ],
        gate: "Is the full capital stack committed and its conditions met?",
      },
      {
        phase: "06",
        short: "Construction",
        title: "Procurement & Construction",
        summary:
          "Building it. The procurement route and contractor are chosen, the contract is structured to hold risk, and delivery is managed against programme, budget, and spec.",
        decisions: [
          "Procurement route and contract form (the risk allocation)",
          "Contractor selection, contingency, and quality assurance",
          "Variation control — the discipline that protects the return",
        ],
        gate: "Is it being delivered on programme, on budget, and to spec?",
      },
      {
        phase: "07",
        short: "Leasing",
        title: "Leasing & Sales",
        summary:
          "Converting space into income. Pricing, absorption, and tenant or buyer quality are managed to hit the levels the underwriting assumed.",
        decisions: [
          "Pricing, incentives, and the absorption curve",
          "Tenant mix and covenant strength, or buyer profile",
          "Pre-let or off-plan strategy to de-risk ahead of completion",
        ],
        gate: "Is income being secured at the underwritten levels?",
      },
      {
        phase: "08",
        short: "Operations",
        title: "Operations & Asset Management",
        summary:
          "Running it for yield. The finished asset is operated, costs are controlled, and the hold-versus-exit question is kept under active review.",
        decisions: [
          "Facilities management and operating-cost discipline",
          "Renewals, capex planning, and value-add opportunities",
          "Hold, refinance, or exit — and the timing of each",
        ],
        gate: "Is the asset performing to plan — and what is the exit?",
      },
    ],
  },
  {
    slug: "site-acquisition-checklist",
    title: "Site Acquisition Checklist",
    description:
      "What to verify before you commit to a parcel: title, services, zoning, access, ground conditions, and the diligence that protects the price.",
    steps: 12,
    category: "Development Logic",
  },
  {
    slug: "apartment-feasibility",
    title: "Apartment Feasibility",
    description:
      "A repeatable method for testing a residential scheme — unit mix, rentable area, cost, absorption, and the return the structure can support.",
    steps: 6,
    category: "Capital & Underwriting",
  },
  {
    slug: "reit-investment-framework",
    title: "REIT Investment Framework",
    description:
      "How to evaluate a listed property vehicle from the inside: asset quality, lease profile, capital structure, and the alignment of the manager.",
    steps: 7,
    category: "Capital & Underwriting",
  },
  {
    slug: "densification-and-liveability",
    title: "Densification & Liveability",
    description:
      "The thresholds that keep added density habitable — light, air, public realm, and the infrastructure that has to scale with floor area.",
    steps: 5,
    category: "Urban Growth",
  },
  {
    slug: "nairobi-node-analysis",
    title: "Nairobi Node Analysis",
    description:
      "A framework for reading a city node before the market does — infrastructure timing, demand drivers, comparable supply, and the turning point.",
    steps: 6,
    category: "Urban Growth",
  },
];
