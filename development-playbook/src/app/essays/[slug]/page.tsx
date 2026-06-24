import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { essays } from "@/data/essays";
import { formatDate } from "@/lib/format";
import JsonLd from "@/components/JsonLd";
import EssayBody from "@/components/EssayBody";
import { articleLd, breadcrumbLd, faqLd } from "@/lib/seo";

export function generateStaticParams() {
  return essays.map((e) => ({ slug: e.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const essay = essays.find((e) => e.slug === params.slug);
  if (!essay) return { title: "Essay not found" };
  return {
    title: essay.title,
    description: essay.summary,
    alternates: { canonical: `/essays/${params.slug}` },
    openGraph: { title: essay.title, description: essay.summary, type: "article" },
  };
}

export default function EssayPage({ params }: { params: { slug: string } }) {
  const essay = essays.find((e) => e.slug === params.slug);
  if (!essay) notFound();

  const more = essays.filter((e) => e.slug !== essay.slug).slice(0, 3);

  const lds: Record<string, unknown>[] = [
    articleLd({
      title: essay.title,
      description: essay.summary,
      path: `/essays/${essay.slug}`,
      datePublished: essay.date,
      section: essay.category,
    }),
    breadcrumbLd([
      { name: "Essays", path: "/essays" },
      { name: essay.title, path: `/essays/${essay.slug}` },
    ]),
  ];
  if (essay.faq) lds.push(faqLd(essay.faq));

  const meta =
    essay.readingTime +
    " min read / " +
    formatDate(essay.date) +
    (essay.updated && essay.updated !== essay.date
      ? " / Updated " + formatDate(essay.updated)
      : "");

  return (
    <article className="mx-auto max-w-page px-5 py-16 md:px-8 md:py-20">
      <JsonLd data={lds} />
      <Link href="/essays" className="label text-slate transition-colors hover:text-terracotta">
        &larr; All essays
      </Link>

      <header className="mt-8 max-w-3xl">
        <div className="flex items-center gap-4">
          <span className="label text-terracotta">{essay.category}</span>
          <span className="font-mono text-xs text-slate">{meta}</span>
        </div>
        <h1 className="mt-4 font-serif text-4xl font-medium leading-[1.1] tracking-tight text-ink md:text-5xl">
          {essay.title}
        </h1>
        <p className="mt-5 text-xl leading-relaxed text-slate">{essay.summary}</p>
      </header>

      {essay.content ? (
        <div>
          {essay.tldr ? (
            <div className="mt-12 max-w-prose rounded-sm border border-line bg-paper-bright p-6">
              <span className="label text-terracotta">In short</span>
              <p className="mt-2 text-base leading-relaxed text-ink-soft">
                {essay.tldr}
              </p>
            </div>
          ) : null}

          <EssayBody blocks={essay.content} />

          {essay.faq ? (
            <section className="mt-14 max-w-prose border-t border-line pt-10">
              <span className="label text-terracotta">Questions</span>
              <h2 className="mt-3 font-serif text-2xl font-medium text-ink">
                Frequently asked
              </h2>
              <dl className="mt-6 space-y-6">
                {essay.faq.map((f) => (
                  <div key={f.q}>
                    <dt className="font-serif text-lg text-ink">{f.q}</dt>
                    <dd className="mt-2 text-sm leading-relaxed text-slate">{f.a}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ) : null}

          {essay.sources ? (
            <section className="mt-12 max-w-prose border-t border-line pt-8">
              <span className="label text-slate">Sources</span>
              <ul className="mt-3 space-y-2">
                {essay.sources.map((s) => (
                  <li key={s.href}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-ink-soft underline decoration-line underline-offset-2 hover:text-terracotta"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      ) : (
        <div className="mt-12 max-w-prose text-base leading-relaxed text-ink-soft">
          <p>
            The full essay is being prepared. The structure, typography, and
            metadata are production-ready; the body will appear here once
            written. Card metadata lives in src/data/essays.ts.
          </p>
        </div>
      )}

      <section className="mt-16 border-t border-line pt-12">
        <span className="label text-terracotta">Keep reading</span>
        <div className="mt-6 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {more.map((e) => (
            <Link key={e.slug} href={`/essays/${e.slug}`} className="group block">
              <span className="label text-slate">{e.category}</span>
              <p className="mt-2 font-serif text-lg leading-snug text-ink transition-colors group-hover:text-terracotta">
                {e.title}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
