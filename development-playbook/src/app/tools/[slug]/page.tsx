import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { tools } from "@/data/tools";
import FeasibilityCalculator from "@/components/FeasibilityCalculator";
import RentalYieldCalculator from "@/components/RentalYieldCalculator";
import LandResidualCalculator from "@/components/LandResidualCalculator";
import JsonLd from "@/components/JsonLd";
import { softwareAppLd, faqLd, breadcrumbLd } from "@/lib/seo";

export function generateStaticParams() {
  return tools.map((t) => ({ slug: t.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const tool = tools.find((t) => t.slug === params.slug);
  if (!tool) return { title: "Tool not found" };
  return {
    title: tool.name,
    description: tool.helpsWith,
    alternates: { canonical: `/tools/${params.slug}` },
    openGraph: { title: tool.name, description: tool.helpsWith, type: "website" },
  };
}

const calculators: Record<string, React.ComponentType> = {
  "development-feasibility-calculator": FeasibilityCalculator,
  "rental-yield-calculator": RentalYieldCalculator,
  "land-residual-calculator": LandResidualCalculator,
};

export default function ToolPage({ params }: { params: { slug: string } }) {
  const tool = tools.find((t) => t.slug === params.slug);
  if (!tool) notFound();

  const Calculator = calculators[tool.slug];
  const lds: Record<string, unknown>[] = [
    softwareAppLd({ name: tool.name, description: tool.helpsWith, path: `/tools/${tool.slug}` }),
    breadcrumbLd([
      { name: "Tools", path: "/tools" },
      { name: tool.name, path: `/tools/${tool.slug}` },
    ]),
  ];
  if (tool.faq) lds.push(faqLd(tool.faq));

  return (
    <article className="mx-auto max-w-page px-5 py-16 md:px-8 md:py-20">
      <JsonLd data={lds} />
      <Link
        href="/tools"
        className="label text-slate transition-colors hover:text-terracotta"
      >
        &larr; All tools
      </Link>

      <header className="mt-8 max-w-3xl">
        <div className="flex items-center gap-4">
          <span className="label text-terracotta">{tool.pillar}</span>
          <span
            className={`label rounded-full border px-2.5 py-1 ${
              tool.status === "Available"
                ? "border-terracotta text-terracotta"
                : tool.status === "Prototype"
                ? "border-ochre text-ochre"
                : "border-line text-slate"
            }`}
          >
            {tool.status}
          </span>
        </div>
        <h1 className="mt-4 font-serif text-4xl font-medium leading-[1.1] tracking-tight text-ink md:text-5xl">
          {tool.name}
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-slate">{tool.helpsWith}</p>
      </header>

      <div className="mt-12">
        {Calculator ? (
          <Calculator />
        ) : (
          <div className="max-w-prose rounded-sm border border-line bg-paper-bright p-7">
            <span className="label text-terracotta">In development</span>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              This tool is being built and validated against real deals. Want
              early access?{" "}
              <Link
                href="/newsletter"
                className="text-terracotta underline-offset-2 hover:underline"
              >
                Join The Development Brief
              </Link>{" "}
              and you&apos;ll get it first.
            </p>
          </div>
        )}
      </div>

      {tool.faq && (
        <section className="mt-16 max-w-prose border-t border-line pt-12">
          <span className="label text-terracotta">Questions</span>
          <h2 className="mt-3 font-serif text-2xl font-medium text-ink">
            Frequently asked
          </h2>
          <dl className="mt-6 space-y-6">
            {tool.faq.map((f) => (
              <div key={f.q}>
                <dt className="font-serif text-lg text-ink">{f.q}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-slate">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
    </article>
  );
}
