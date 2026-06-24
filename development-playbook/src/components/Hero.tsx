import Link from "next/link";
import { site } from "@/data/site";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="absolute inset-0 grid-lines opacity-60" aria-hidden />
      <div className="relative mx-auto grid max-w-page gap-12 px-5 py-20 md:grid-cols-12 md:px-8 md:py-28">
        <div className="md:col-span-8">
          <span className="label text-terracotta">A field guide to real estate</span>
          <h1 className="mt-5 max-w-4xl font-serif text-5xl font-medium leading-[1.05] tracking-tight text-ink md:text-7xl">
            Build better real estate decisions.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate md:text-xl">
            {site.shortName} is a field guide for understanding how land,
            capital, design, approvals, construction, leasing, and operations
            shape real estate outcomes.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/essays"
              className="label rounded-sm bg-ink px-7 py-3.5 text-paper transition-colors hover:bg-terracotta"
            >
              Start reading
            </Link>
            <Link
              href="/tools"
              className="label rounded-sm border border-ink px-7 py-3.5 text-ink transition-colors hover:border-terracotta hover:text-terracotta"
            >
              Explore tools
            </Link>
          </div>
          <p className="mt-10 max-w-xl border-l-2 border-terracotta pl-4 text-sm leading-relaxed text-ink-soft">
            {site.founder.credibility}
          </p>
        </div>

        <div className="hidden md:col-span-4 md:block">
          <div className="relative h-full min-h-[320px] rounded-sm border border-line bg-paper-bright">
            <div className="absolute inset-0 grid-lines opacity-70" aria-hidden />
            <div className="relative flex h-full flex-col justify-between p-6">
              <span className="label text-slate">Fig. 01 — The arc</span>
              <ul className="space-y-2.5 font-mono text-xs text-ink-soft">
                {[
                  "Land",
                  "Concept",
                  "Feasibility",
                  "Approvals",
                  "Finance",
                  "Construction",
                  "Leasing",
                  "Operations",
                ].map((stage, i) => (
                  <li key={stage} className="flex items-center gap-3">
                    <span className="text-terracotta">{String(i + 1).padStart(2, "0")}</span>
                    <span className="h-px flex-1 bg-line" />
                    <span>{stage}</span>
                  </li>
                ))}
              </ul>
              <span className="label text-slate">Land &rarr; Income</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
