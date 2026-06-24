import Link from "next/link";
import type { Review, ReviewVerdict } from "@/lib/types";

const verdictStyles: Record<ReviewVerdict, string> = {
  Essential: "border-terracotta text-terracotta",
  "Worth it": "border-ink-soft text-ink-soft",
  Skim: "border-ochre text-ochre",
  Skip: "border-line text-slate",
};

export function Rating({ value }: { value: number }) {
  return (
    <span
      className="font-mono text-xs tracking-widest text-terracotta"
      aria-label={`${value} out of 5`}
    >
      {"●".repeat(value)}
      <span className="text-line">{"○".repeat(5 - value)}</span>
    </span>
  );
}

export default function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="group relative flex h-full flex-col rounded-sm border border-line bg-paper-bright p-6 transition-colors hover:border-ink">
      <div className="flex items-start justify-between gap-3">
        <span className="label text-slate">{review.category}</span>
        <span
          className={`label shrink-0 rounded-full border px-2.5 py-1 ${verdictStyles[review.verdict]}`}
        >
          {review.verdict}
        </span>
      </div>
      <h3 className="mt-4 font-serif text-xl font-medium leading-snug text-ink transition-colors group-hover:text-terracotta md:text-2xl">
        <Link href={`/library/${review.slug}`}>
          <span className="absolute inset-0" aria-hidden />
          {review.title}
        </Link>
      </h3>
      <p className="mt-1 font-mono text-xs text-slate">
        {review.author} &middot; {review.year}
      </p>
      <p className="mt-4 flex-1 text-sm leading-relaxed text-slate">
        {review.summary.length > 180
          ? review.summary.slice(0, 177).trimEnd() + "…"
          : review.summary}
      </p>
      <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
        <Rating value={review.rating} />
        <span className="label text-ink-soft transition-colors group-hover:text-terracotta">
          Read review &rarr;
        </span>
      </div>
    </article>
  );
}
