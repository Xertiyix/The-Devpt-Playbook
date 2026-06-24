import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies } from "@/data/caseStudies";
import JsonLd from "@/components/JsonLd";
import { articleLd, breadcrumbLd } from "@/lib/seo";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const study = caseStudies.find((c) => c.slug === params.slug);
  if (!study) return { title: "Case study not found" };
  return {
    title: study.title,
    description: study.summary,
    alternates: { canonical: `/case-studies/${params.slug}` },
    openGraph: { title: study.title, description: study.summary, type: "article" },
  };
}

export default function CaseStudyPage({
  params,
}: {
  params: { slug: string };
}) {
  const study = caseStudies.find((c) => c.slug === params.slug);
  if (!study) notFound();
  const lds = [
    articleLd({
      title: study.title,
      description: study.summary,
      path: `/case-studies/${study.slug}`,
      section: study.pillar,
    }),
    breadcrumbLd([
      { name: "Case studies", path: "/case-studies" },
      { name: study.title, path: `/case-studies/${study.slug}` },
    ]),
  ];

  return (
    <article className="mx-auto max-w-page px-5 py-16 md:px-8 md:py-20">
      <JsonLd data={lds} />
      <Link
        href="/case-studies"
        className="label text-slate transition-colors hover:text-terracotta"
      >
        &larr; All case studies
      </Link>

      <header className="mt-8 max-w-3xl">
        <span className="label text-terracotta">{study.pillar}</span>
        <h1 className="mt-4 font-serif text-4xl font-medium leading-[1.1] tracking-tight text-ink md:text-5xl">
          {study.title}
        </h1>
        <p className="mt-2 font-mono text-sm text-slate">{study.location}</p>
        <p className="mt-5 text-xl leading-relaxed text-slate">{study.summary}</p>
      </header>

      <div className="mt-10 max-w-prose rounded-sm border border-line bg-paper-bright p-6">
        <span className="label text-ochre">The lesson</span>
        <p className="mt-2 font-serif text-2xl font-medium leading-snug text-ink">
          {study.lesson}
        </p>
      </div>

      <div className="mt-12 max-w-prose space-y-5 text-base leading-relaxed text-ink-soft">
        <p>
          This is a preview layout for the case-study archive. The teaching
          structure — context, the decision, the numbers, and the lesson — is
          ready for your full write-up. Edit this route or connect a content
          source to publish the complete case.
        </p>
        <p>
          Each case is built to teach a transferable way of thinking, not to
          celebrate a particular building. Edit the metadata in{" "}
          <code className="rounded-sm bg-line/60 px-1.5 py-0.5 font-mono text-sm">
            src/data/caseStudies.ts
          </code>
          .
        </p>
      </div>
    </article>
  );
}
