import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { playbooks } from "@/data/playbooks";
import LifecycleDiagram from "@/components/LifecycleDiagram";
import JsonLd from "@/components/JsonLd";
import { articleLd, breadcrumbLd } from "@/lib/seo";

export function generateStaticParams() {
  return playbooks.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const pb = playbooks.find((p) => p.slug === params.slug);
  if (!pb) return { title: "Playbook not found" };
  return {
    title: pb.title,
    description: pb.intro ?? pb.description,
    alternates: { canonical: `/playbooks/${params.slug}` },
    openGraph: {
      title: pb.title,
      description: pb.intro ?? pb.description,
      type: "article",
    },
  };
}

export default function PlaybookPage({
  params,
}: {
  params: { slug: string };
}) {
  const pb = playbooks.find((p) => p.slug === params.slug);
  if (!pb) notFound();

  const more = playbooks.filter((p) => p.slug !== pb.slug).slice(0, 3);
  const lds = [
    articleLd({
      title: pb.title,
      description: pb.intro ?? pb.description,
      path: `/playbooks/${pb.slug}`,
      section: pb.category,
    }),
    breadcrumbLd([
      { name: "Playbooks", path: "/playbooks" },
      { name: pb.title, path: `/playbooks/${pb.slug}` },
    ]),
  ];

  return (
    <article className="mx-auto max-w-page px-5 py-16 md:px-8 md:py-20">
      <JsonLd data={lds} />
      <Link
        href="/playbooks"
        className="label text-slate transition-colors hover:text-terracotta"
      >
        &larr; All playbooks
      </Link>

      <header className="mt-8 max-w-3xl">
        <div className="flex items-center gap-4">
          <span className="label text-terracotta">{pb.category}</span>
          <span className="font-mono text-xs text-slate">{pb.steps} stages</span>
        </div>
        <h1 className="mt-4 font-serif text-4xl font-medium leading-[1.1] tracking-tight text-ink md:text-6xl">
          {pb.title}
        </h1>
        {pb.intro && (
          <p className="mt-6 text-lg leading-relaxed text-slate">{pb.intro}</p>
        )}
      </header>

      {pb.stages ? (
        <>
          <div className="mt-12">
            <LifecycleDiagram stages={pb.stages} />
          </div>

          <div className="mt-16 space-y-px">
            {pb.stages.map((s) => (
              <section
                key={s.phase}
                className="grid gap-6 border-t border-line py-10 md:grid-cols-12"
              >
                <div className="md:col-span-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-serif text-3xl text-terracotta">
                      {s.phase}
                    </span>
                    <h2 className="font-serif text-2xl font-medium text-ink">
                      {s.title}
                    </h2>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate">
                    {s.summary}
                  </p>
                </div>

                <div className="md:col-span-5">
                  <span className="label text-ochre">Key decisions</span>
                  <ul className="mt-3 space-y-2.5">
                    {s.decisions.map((d) => (
                      <li
                        key={d}
                        className="flex gap-3 text-sm leading-relaxed text-ink-soft"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta"
                          aria-hidden
                        />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="md:col-span-3">
                  <div className="rounded-sm border border-line bg-paper-bright p-4">
                    <span className="label text-terracotta">The gate</span>
                    <p className="mt-2 font-serif text-base leading-snug text-ink">
                      {s.gate}
                    </p>
                  </div>
                </div>
              </section>
            ))}
          </div>
        </>
      ) : (
        <div className="mt-12 max-w-prose rounded-sm border border-line bg-paper-bright p-7">
          <span className="label text-terracotta">In development</span>
          <p className="mt-3 text-base leading-relaxed text-ink-soft">
            {pb.description} The full {pb.steps}-step guide is being written.
            Want it first?{" "}
            <Link
              href="/newsletter"
              className="text-terracotta underline-offset-2 hover:underline"
            >
              Join The Development Brief
            </Link>{" "}
            and you&apos;ll get it on release.
          </p>
        </div>
      )}

      <section className="mt-16 border-t border-line pt-12">
        <span className="label text-terracotta">More playbooks</span>
        <div className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-3">
          {more.map((p) => (
            <Link
              key={p.slug}
              href={`/playbooks/${p.slug}`}
              className="group block"
            >
              <span className="label text-slate">{p.category}</span>
              <p className="mt-2 font-serif text-lg leading-snug text-ink transition-colors group-hover:text-terracotta">
                {p.title}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
