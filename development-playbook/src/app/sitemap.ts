import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { essays } from "@/data/essays";
import { caseStudies } from "@/data/caseStudies";
import { reviews } from "@/data/reviews";
import { playbooks } from "@/data/playbooks";
import { tools } from "@/data/tools";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/essays",
    "/playbooks",
    "/tools",
    "/products",
    "/case-studies",
    "/library",
    "/glossary",
    "/playbooks",
    "/about",
    "/newsletter",
    "/contact",
  ].map((path) => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
  }));

  const essayRoutes = essays.map((e) => ({
    url: `${site.url}/essays/${e.slug}`,
    lastModified: new Date(e.date),
  }));

  const caseRoutes = caseStudies.map((c) => ({
    url: `${site.url}/case-studies/${c.slug}`,
    lastModified: new Date(),
  }));

  const reviewRoutes = reviews.map((r) => ({
    url: `${site.url}/library/${r.slug}`,
    lastModified: new Date(),
  }));

  const playbookRoutes = playbooks.map((p) => ({
    url: `${site.url}/playbooks/${p.slug}`,
    lastModified: new Date(),
  }));

  const toolRoutes = tools.map((t) => ({
    url: `${site.url}/tools/${t.slug}`,
    lastModified: new Date(),
  }));

  return [
    ...routes,
    ...essayRoutes,
    ...caseRoutes,
    ...reviewRoutes,
    ...playbookRoutes,
    ...toolRoutes,
  ];
}
