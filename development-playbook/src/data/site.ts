// Central site configuration: edit nav, brand strings, founder note, and SEO here.

export const site = {
  name: "The Development Playbook",
  shortName: "Development Playbook",
  url: "https://thedevelopmentplaybook.com", // update to your production domain
  tagline: "Build better real estate decisions.",
  description:
    "A field guide for understanding how land, capital, design, approvals, construction, leasing, and operations shape real estate outcomes. Founded by Raphael Mwito.",
  founder: {
    name: "Raphael Mwito",
    role: "Architect · CFA charterholder · Real estate executive · AI practitioner",
    location: "Nairobi, Kenya",
    credibility:
      "Founded by Raphael Mwito — an architect, CFA charterholder, and real estate executive working at the intersection of design, capital, and AI.",
  },
  newsletter: {
    name: "The Development Brief",
    positioning:
      "A practical briefing on African real estate development, capital, cities, and AI.",
  },
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "X / Twitter", href: "https://x.com/" },
    { label: "Substack", href: "https://substack.com/" },
    { label: "Email", href: "mailto:hello@thedevelopmentplaybook.com" },
  ],
} as const;

export const nav = [
  { label: "Home", href: "/" },
  { label: "Essays", href: "/essays" },
  { label: "Playbooks", href: "/playbooks" },
  { label: "Tools", href: "/tools" },
  { label: "Products", href: "/products" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Library", href: "/library" },
  { label: "About", href: "/about" },
] as const;

export const footerLinks = [
  { label: "Essays", href: "/essays" },
  { label: "Tools", href: "/tools" },
  { label: "Products", href: "/products" },
  { label: "Library", href: "/library" },
  { label: "Glossary", href: "/glossary" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
