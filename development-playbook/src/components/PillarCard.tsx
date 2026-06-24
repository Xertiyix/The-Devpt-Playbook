import type { Pillar } from "@/lib/types";

export default function PillarCard({ pillar }: { pillar: Pillar }) {
  return (
    <article className="flex h-full flex-col border-t-2 border-ink pt-5">
      <div className="flex items-baseline gap-3">
        <span className="font-serif text-2xl text-terracotta">
          {pillar.number}
        </span>
        <h3 className="font-serif text-xl font-medium leading-tight text-ink">
          {pillar.name}
        </h3>
      </div>
      <p className="mt-2 text-sm font-medium text-ink-soft">{pillar.tagline}</p>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate">
        {pillar.description}
      </p>
    </article>
  );
}
