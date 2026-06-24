import { site } from "@/data/site";

const abs = (path: string) => `${site.url}${path}`;
const sameAs = site.social
  .filter((s) => s.href.startsWith("http"))
  .map((s) => s.href);

export const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  description: site.description,
  areaServed: "East Africa",
  knowsAbout: [
    "Real estate development",
    "Real estate finance",
    "Property feasibility",
    "REITs",
    "Urban planning",
    "Architecture",
    "AI for real estate",
  ],
  founder: { "@type": "Person", name: site.founder.name },
  ...(sameAs.length ? { sameAs } : {}),
};

export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
  description: site.description,
  inLanguage: "en",
  publisher: { "@type": "Organization", name: site.name },
};

export const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.founder.name,
  url: abs("/about"),
  jobTitle: "Architect, CFA charterholder, real estate executive",
  description:
    "Architect, CFA charterholder, and real estate executive in Nairobi, working at the intersection of design, capital, and AI.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Nairobi",
    addressCountry: "KE",
  },
  knowsAbout: [
    "Real estate development",
    "Real estate finance and underwriting",
    "REITs",
    "Urban growth",
    "Architecture",
    "AI for real estate",
  ],
  hasCredential: [
    {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "Chartered Financial Analyst (CFA)",
    },
    {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "Architect",
    },
  ],
  worksFor: { "@type": "Organization", name: site.name },
  ...(sameAs.length ? { sameAs } : {}),
};

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export function softwareAppLd(opts: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: opts.name,
    applicationCategory: "FinanceApplication",
    operatingSystem: "Web",
    url: abs(opts.path),
    description: opts.description,
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "KES" },
    creator: { "@type": "Person", name: site.founder.name },
    publisher: { "@type": "Organization", name: site.name },
  };
}

export function articleLd(opts: {
  title: string;
  description: string;
  path: string;
  datePublished?: string;
  section?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: opts.title,
    description: opts.description,
    mainEntityOfPage: abs(opts.path),
    ...(opts.datePublished ? { datePublished: opts.datePublished } : {}),
    ...(opts.section ? { articleSection: opts.section } : {}),
    author: { "@type": "Person", name: site.founder.name },
    publisher: { "@type": "Organization", name: site.name },
  };
}

export function reviewLd(opts: {
  title: string;
  author: string;
  year: number;
  rating: number;
  body: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Review",
    itemReviewed: {
      "@type": "Book",
      name: opts.title,
      author: { "@type": "Person", name: opts.author },
      datePublished: String(opts.year),
    },
    reviewRating: {
      "@type": "Rating",
      ratingValue: opts.rating,
      bestRating: 5,
      worstRating: 1,
    },
    author: { "@type": "Person", name: site.founder.name },
    publisher: { "@type": "Organization", name: site.name },
    reviewBody: opts.body,
    url: abs(opts.path),
  };
}

export function faqLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function definedTermSetLd(
  terms: { slug: string; term: string; abbr?: string; definition: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    name: "Real estate development glossary",
    description:
      "Plain-English definitions of the real estate development, capital, and valuation terms used across The Development Playbook.",
    url: abs("/glossary"),
    hasDefinedTerm: terms.map((t) => ({
      "@type": "DefinedTerm",
      name: t.term,
      ...(t.abbr ? { alternateName: t.abbr } : {}),
      description: t.definition,
      url: abs(`/glossary#${t.slug}`),
      inDefinedTermSet: abs("/glossary"),
    })),
  };
}
