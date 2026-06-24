import Link from "next/link";
import type { Essay } from "@/lib/types";
import { formatDate } from "@/lib/format";

export default function EssayCard({ essay }: { essay: Essay }) {
  return (
    <article className="group relative flex h-full flex-col border-t border-line pt-6">
      <div className="flex items-center justify-between">
        <span className="label text-terracotta">{essay.category}</span>
        <span className="font-mono text-xs text-slate">
          {essay.readingTime} min read
        </span>
      </div>
      <h3 className="mt-4 font-serif text-xl font-medium leading-snug text-ink transition-colors group-hover:text-terracotta md:text-2xl">
        <Link href={`/essays/${essay.slug}`}>
          <span className="absolute inset-0" aria-hidden />
          {essay.title}
        </Link>
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate">
        {essay.summary}
      </p>
      <div className="mt-5 flex items-center justify-between border-t border-line pt-3">
        <time dateTime={essay.date} className="font-mono text-xs text-slate">
          {formatDate(essay.date)}
        </time>
        <span
          aria-hidden
          className="label text-ink-soft transition-colors group-hover:text-terracotta"
        >
          Read &rarr;
        </span>
      </div>
    </article>
  );
}
