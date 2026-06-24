import type { Product } from "@/lib/types";

// Display-only catalogue. Swap `price` for Stripe price IDs and wire checkout later.
export const products: Product[] = [
  {
    slug: "development-feasibility-template",
    name: "Development Feasibility Template",
    summary:
      "A structured Excel model that takes a site from inputs to residual land value and equity return — the workbook behind the calculator.",
    format: "Excel (.xlsx)",
    price: "KSh 12,500",
    badge: "Best seller",
  },
  {
    slug: "site-visit-checklist",
    name: "Site Visit Checklist",
    summary:
      "The questions a developer should answer on the ground — access, services, slope, neighbours, and the red flags that never make the brochure.",
    format: "PDF + Notion",
    price: "KSh 2,500",
  },
  {
    slug: "investment-memo-template",
    name: "Real Estate Investment Memo Template",
    summary:
      "A board-ready memo structure for presenting a deal: thesis, numbers, risks, and the recommendation — written the way committees actually read.",
    format: "Word + Google Docs",
    price: "KSh 4,500",
  },
  {
    slug: "apartment-underwriting-model",
    name: "Apartment Underwriting Model",
    summary:
      "Unit-mix, phasing, absorption, and debt all in one model, built to stress-test a residential scheme before you commit capital.",
    format: "Excel (.xlsx)",
    price: "KSh 18,000",
    badge: "New",
  },
  {
    slug: "development-lifecycle-canvas",
    name: "Development Lifecycle Canvas",
    summary:
      "A single-page canvas that maps a project from land to operations — designed for teams that need a shared mental model fast.",
    format: "PDF + Figma",
    price: "KSh 3,500",
  },
  {
    slug: "nairobi-node-research-pack",
    name: "Nairobi Node Research Pack",
    summary:
      "Comparable data, infrastructure timelines, and demand signals across Nairobi's key nodes — the desk research, already done.",
    format: "PDF + dataset",
    price: "KSh 9,000",
  },
];
