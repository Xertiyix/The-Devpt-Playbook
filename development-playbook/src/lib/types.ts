// Shared types for The Development Playbook content models.
// These mirror the shapes you'll later fetch from a CMS, Supabase, or an API.

export type EssayCategory =
  | "Development"
  | "Capital"
  | "Architecture"
  | "Nairobi"
  | "REITs"
  | "AI for Real Estate"
  | "Urban Growth";

export type EssayBlock =
  | { type: "h2"; text: string }
  | { type: "p"; text: string } // supports [label](href) links and **bold**
  | { type: "quote"; text: string }
  | { type: "list"; items: string[] }
  | { type: "stat"; value: string; label: string; source?: string };

export interface Essay {
  slug: string;
  title: string;
  category: EssayCategory;
  summary: string;
  readingTime: number; // minutes
  date: string; // ISO 8601 (YYYY-MM-DD)
  featured?: boolean;
  updated?: string; // last-reviewed date (freshness signal)
  tldr?: string; // answer-first summary
  content?: EssayBlock[];
  faq?: { q: string; a: string }[];
  sources?: { label: string; href: string }[];
}

export type ToolStatus = "Available" | "Prototype" | "Coming soon";

export interface Tool {
  slug: string;
  name: string;
  helpsWith: string;
  status: ToolStatus;
  pillar: string;
  faq?: { q: string; a: string }[];
}

export interface Product {
  slug: string;
  name: string;
  summary: string;
  format: string; // e.g. "Excel model", "PDF + Notion"
  price: string; // display string; swap for Stripe price IDs later
  badge?: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  location: string;
  lesson: string;
  summary: string;
  pillar: string;
}

export interface Pillar {
  number: string;
  name: string;
  tagline: string;
  description: string;
}

export interface PlaybookStage {
  phase: string; // e.g. "01"
  short: string; // one-word label for the diagram (e.g. "Land")
  title: string; // full stage title
  summary: string;
  decisions: string[]; // key decisions in this stage
  gate: string; // the go / no-go question that ends the stage
}

export interface Playbook {
  slug: string;
  title: string;
  description: string;
  steps: number;
  category: string;
  intro?: string; // longer lede shown on the detail page
  stages?: PlaybookStage[]; // when present, renders the full guide + diagram
}

export type ReviewVerdict = "Essential" | "Worth it" | "Skim" | "Skip";

export interface Review {
  slug: string;
  title: string;
  author: string;
  year: number;
  category: string; // e.g. "Capital", "Urbanism", "Architecture"
  verdict: ReviewVerdict;
  rating: number; // 1-5, filled dots
  bestFor: string; // who should read it
  summary: string; // one-paragraph take
  takeaways: string[]; // 2-3 key lessons
}

export interface GlossaryTerm {
  slug: string; // anchor id
  term: string;
  abbr?: string;
  category: string;
  definition: string;
}
