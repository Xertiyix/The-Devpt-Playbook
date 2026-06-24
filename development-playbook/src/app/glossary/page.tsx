import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import JsonLd from "@/components/JsonLd";
import { glossary } from "@/data/glossary";
import { definedTermSetLd, breadcrumbLd } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/glossary" },
  title: "Real estate development glossary — GDV, residual land value, cap rate",
  description:
    "Plain-English definitions of the real estate development, capital, and valuation terms — GDV, residual land value, NOI, cap rate, plot ratio, WALE, REITs and more.",
};

const categories = [
  "Capital & valuation",
  "Development & design",
  "Income & structures",
];

export default function GlossaryPage() {
  return (
    <>
      <JsonLd
        data={[
          definedTermSetLd(glossary),
          breadcrumbLd([{ name: "Glossary", path: "/glossary" }]),
        ]}
      />
      <PageIntro
        motif="essays"
        label="Glossary"
        title="The vocabulary of development."
        description="Plain-English definitions of the terms used across the Playbook — the words behind feasibility, capital, and value. Built to be quoted."
      />
      <section className="mx-auto max-w-page px-5 py-16 md:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <nav className="md:col-span-3" aria-label="Glossary categories">
            <div className="sticky top-24">
              <span className="label text-slate">On this page</span>
              <ul className="mt-3 space-y-2">
                {categories.map((c) => (
                  <li key={c}>
                    <a
                      href={`#${c.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                      className="text-sm text-ink-soft transition-colors hover:text-terracotta"
                    >
                      {c}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          <div className="md:col-span-9">
            {categories.map((cat) => (
              <section
                key={cat}
                id={cat.toLowerCase().replace(/[^a-z]+/g, "-")}
                className="mb-14 scroll-mt-24"
              >
                <h2 className="border-b border-line pb-3 font-serif text-2xl font-medium text-ink">
                  {cat}
                </h2>
                <dl className="mt-6 space-y-8">
                  {glossary
                    .filter((t) => t.category === cat)
                    .map((t) => (
                      <div key={t.slug} id={t.slug} className="scroll-mt-24">
                        <dt className="flex flex-wrap items-baseline gap-2">
                          <span className="font-serif text-xl font-medium text-ink">
                            {t.term}
                          </span>
                          {t.abbr && (
                            <span className="label text-terracotta">{t.abbr}</span>
                          )}
                        </dt>
                        <dd className="mt-2 max-w-prose text-base leading-relaxed text-slate">
                          {t.definition}
                        </dd>
                      </div>
                    ))}
                </dl>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
