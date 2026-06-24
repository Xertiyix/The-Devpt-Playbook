import Link from "next/link";
import type { CaseStudy } from "@/lib/types";

export default function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <article className="group relative flex h-full flex-col rounded-sm border border-line bg-paper-bright p-7 transition-colors hover:border-ink">
      <span className="label text-terracotta">{study.pillar}</span>
      <h3 className="mt-4 font-serif text-2xl font-medium leading-snug text-ink transition-colors group-hover:text-terracotta">
        <Link href={`/case-studies/${study.slug}`}>
          <span className="absolute inset-0" aria-hidden />
          {study.title}
        </Link>
      </h3>
      <p className="mt-1 font-mono text-xs text-slate">{study.location}</p>
      <p className="mt-4 flex-1 text-sm leading-relaxed text-slate">
        {study.summary}
      </p>
      <p className="mt-6 border-t border-line pt-4 text-sm font-medium text-ink-soft">
        <span className="label mr-2 text-ochre">Lesson</span>
        {study.lesson}
      </p>
    </article>
  );
}
