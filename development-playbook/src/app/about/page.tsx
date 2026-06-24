import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import { site } from "@/data/site";
import { pillars } from "@/data/pillars";
import JsonLd from "@/components/JsonLd";
import { personLd, breadcrumbLd } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About Raphael Mwito",
  description:
    "Why The Development Playbook exists, and the background of its founder, Raphael Mwito — architect, CFA charterholder, real estate executive, and AI practitioner.",
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={[personLd, breadcrumbLd([{ name: "About", path: "/about" }])]} />
      <PageIntro motif="about"
        label="About"
        title="A clearer way to see how buildings get made."
        description="The Development Playbook exists to connect the things the industry keeps in separate rooms — design, capital, approvals, and operations — into one coherent view."
      />

      <article className="mx-auto max-w-page px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-7">
            <section>
              <span className="label text-terracotta">Founder note</span>
              <h2 className="mt-3 font-serif text-3xl font-medium text-ink">
                Why I started this
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-ink-soft">
                <p>
                  I trained as an architect, then spent years on the capital
                  side of real estate. What struck me was how rarely the two
                  worlds spoke the same language. Designers drew buildings the
                  numbers could never support; analysts modelled returns with no
                  feel for what it takes to actually deliver a project.
                </p>
                <p>
                  The Development Playbook is my attempt to close that gap. It
                  is a field guide for anyone who has to understand how a
                  building is conceived, financed, underwritten, delivered, and
                  operated — and who would rather reason from first principles
                  than repeat received wisdom.
                </p>
                <p>
                  Everything here is written from the perspective of someone who
                  has had to make the call: which site, which structure, which
                  mix, and at what price. The goal is not theory. It is better
                  decisions.
                </p>
              </div>
            </section>

            <section className="mt-14">
              <span className="label text-terracotta">Why this matters</span>
              <h2 className="mt-3 font-serif text-3xl font-medium text-ink">
                Cities are built one decision at a time
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-ink-soft">
                <p>
                  In Nairobi and across African cities, the pace of building is
                  extraordinary — and the quality of the underlying decisions
                  varies enormously. Capital is scarce and expensive, land is
                  contested, and the cost of getting feasibility wrong is borne
                  for decades.
                </p>
                <p>
                  Better decisions compound. A developer who understands
                  underwriting builds the right thing; an investor who
                  understands delivery prices risk correctly; an architect who
                  understands capital designs schemes that get built. That is
                  the audience this platform serves.
                </p>
              </div>
            </section>

            <section className="mt-14">
              <span className="label text-terracotta">Areas of expertise</span>
              <h2 className="mt-3 font-serif text-3xl font-medium text-ink">
                Where the work sits
              </h2>
              <ul className="mt-6 space-y-5">
                {pillars.map((p) => (
                  <li key={p.number} className="flex gap-4 border-t border-line pt-5">
                    <span className="font-serif text-xl text-terracotta">
                      {p.number}
                    </span>
                    <div>
                      <p className="font-serif text-lg font-medium text-ink">
                        {p.name}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-slate">
                        {p.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="md:col-span-5">
            <div className="sticky top-24 space-y-8">
              <div className="rounded-sm border border-line bg-paper-bright p-7">
                <div
                  className="flex h-16 w-16 items-center justify-center rounded-sm border border-ink bg-ink font-serif text-2xl text-paper"
                  aria-hidden
                >
                  RM
                </div>
                <h3 className="mt-5 font-serif text-2xl font-medium text-ink">
                  {site.founder.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">
                  {site.founder.role}
                </p>
                <p className="mt-1 font-mono text-xs text-slate">
                  {site.founder.location}
                </p>
              </div>

              <div className="rounded-sm border border-line p-7">
                <span className="label text-terracotta">
                  Speaking, advisory & collaboration
                </span>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  Raphael speaks and advises on real estate development, capital
                  strategy, and applied AI for the built environment. For
                  keynotes, workshops, advisory mandates, or research
                  collaborations, get in touch.
                </p>
                <a
                  href="/contact"
                  className="label mt-5 inline-flex items-center gap-2 text-terracotta"
                >
                  Start a conversation <span aria-hidden>&rarr;</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </article>
    </>
  );
}
