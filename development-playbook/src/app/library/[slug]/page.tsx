import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { reviews } from "@/data/reviews";
import { Rating } from "@/components/ReviewCard";
import JsonLd from "@/components/JsonLd";
import { reviewLd, breadcrumbLd } from "@/lib/seo";

export function generateStaticParams() {
  return reviews.map((r) => ({ slug: r.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const r = reviews.find((x) => x.slug === params.slug);
  if (!r) return { title: "Review not found" };
  return {
    title: `${r.title} — review`,
    description: r.summary,
    alternates: { canonical: `/library/${params.slug}` },
    openGraph: { title: `${r.title} by ${r.author}`, description: r.summary, type: "article" },
  };
}

export default function ReviewPage({ params }: { params: { slug: string } }) {
  const r = reviews.find((x) => x.slug === params.slug);
  if (!r) notFound();
  const more = reviews.filter((x) => x.slug !== r.slug).slice(0, 3);
  const lds = [
    reviewLd({
      title: r.title,
      author: r.author,
      year: r.year,
      rating: r.rating,
      body: r.summary,
      path: `/library/${r.slug}`,
    }),
    breadcrumbLd([
      { name: "Library", path: "/library" },
      { name: r.title, path: `/library/${r.slug}` },
    ]),
  ];

  return (
    <article className="mx-auto max-w-page px-5 py-16 md:px-8 md:py-20">
      <JsonLd data={lds} />
      <Link href="/library" className="label text-slate transition-colors hover:text-terracotta">
        &larr; The Library
      </Link>

      <header className="mt-8 grid gap-8 md:grid-cols-12">
        <div className="md:col-span-8">
          <span className="label text-terracotta">{r.category}</span>
          <h1 className="mt-4 font-serif text-4xl font-medium leading-[1.1] tracking-tight text-ink md:text-5xl">
            {r.title}
          </h1>
          <p className="mt-2 text-lg text-slate">
            {r.author} &middot; {r.year}
          </p>
          <p className="mt-6 max-w-prose text-lg leading-relaxed text-ink-soft">
            {r.summary}
          </p>
        </div>
        <aside className="md:col-span-4">
          <div className="rounded-sm border border-line bg-paper-bright p-6">
            <span className="label text-terracotta">Verdict</span>
            <p className="mt-2 font-serif text-2xl font-medium text-ink">{r.verdict}</p>
            <div className="mt-2">
              <Rating value={r.rating} />
            </div>
            <div className="mt-5 border-t border-line pt-4">
              <span className="label text-slate">Best for</span>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{r.bestFor}</p>
            </div>
          </div>
        </aside>
      </header>

      <section className="mt-12 max-w-prose">
        <span className="label text-ochre">What to take from it</span>
        <ul className="mt-4 space-y-3">
          {r.takeaways.map((t) => (
            <li key={t} className="flex gap-3 text-base leading-relaxed text-ink-soft">
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta" aria-hidden />
              {t}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16 border-t border-line pt-12">
        <span className="label text-terracotta">More from the shelf</span>
        <div className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-3">
          {more.map((x) => (
            <Link key={x.slug} href={`/library/${x.slug}`} className="group block">
              <span className="label text-slate">{x.category}</span>
              <p className="mt-2 font-serif text-lg leading-snug text-ink transition-colors group-hover:text-terracotta">
                {x.title}
              </p>
              <p className="mt-1 font-mono text-xs text-slate">{x.author}</p>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
