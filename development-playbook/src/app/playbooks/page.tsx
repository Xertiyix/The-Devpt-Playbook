import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import { playbooks } from "@/data/playbooks";

export const metadata: Metadata = {
  alternates: { canonical: "/playbooks" },
  title: "Real estate development playbooks & frameworks",
  description:
    "Structured guides and frameworks for real estate development — lifecycle, site acquisition, feasibility, REITs, densification, and node analysis.",
};

export default function PlaybooksPage() {
  return (
    <>
      <PageIntro
        motif="playbooks"
        label="Playbooks"
        title="Frameworks you can actually follow."
        description="Step-by-step guides that turn a complex decision into a sequence you can work through — and reuse on the next deal."
      />
      <section className="mx-auto max-w-page px-5 py-16 md:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          {playbooks.map((pb) => {
            const ready = Boolean(pb.stages);
            return (
              <article
                key={pb.slug}
                className="group relative flex h-full flex-col rounded-sm border border-line bg-paper-bright p-7 transition-colors hover:border-ink"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="label text-terracotta">{pb.category}</span>
                  <span
                    className={`label rounded-full border px-2.5 py-1 ${
                      ready
                        ? "border-terracotta text-terracotta"
                        : "border-line text-slate"
                    }`}
                  >
                    {ready ? "Full guide" : `${pb.steps} steps`}
                  </span>
                </div>
                <h2 className="mt-4 font-serif text-2xl font-medium leading-snug text-ink transition-colors group-hover:text-terracotta">
                  <Link href={`/playbooks/${pb.slug}`}>
                    <span className="absolute inset-0" aria-hidden />
                    {pb.title}
                  </Link>
                </h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate">
                  {pb.description}
                </p>
                <span className="label mt-6 inline-flex items-center gap-2 text-ink-soft group-hover:text-terracotta">
                  {ready ? "Open playbook" : "Preview"} &rarr;
                </span>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
