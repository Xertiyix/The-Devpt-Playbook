import type { PlaybookStage } from "@/lib/types";

// Restrained, responsive lifecycle diagram.
// Horizontal connected nodes on desktop; vertical timeline on mobile.
export default function LifecycleDiagram({
  stages,
  caption = "Fig. — The development lifecycle",
}: {
  stages: PlaybookStage[];
  caption?: string;
}) {
  return (
    <figure className="rounded-sm border border-line bg-paper-bright p-6 md:p-8">
      <span className="label text-slate">{caption}</span>

      {/* Desktop: horizontal connected nodes */}
      <div className="relative mt-8 hidden md:block">
        <div
          className="absolute left-[6%] right-[6%] top-5 h-px bg-line"
          aria-hidden
        />
        <ol className="relative grid grid-cols-8 gap-2">
          {stages.map((s) => (
            <li key={s.phase} className="flex flex-col items-center text-center">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-terracotta bg-paper-bright font-mono text-sm text-terracotta">
                {s.phase}
              </span>
              <span className="mt-3 font-serif text-base font-medium text-ink">
                {s.short}
              </span>
              <span className="mt-1 max-w-[12ch] font-mono text-[10px] uppercase leading-tight tracking-wider text-slate">
                {s.title.replace(s.short, "").replace(/^[\s&]+/, "")}
              </span>
            </li>
          ))}
        </ol>
        <div className="mt-7 flex items-center gap-4 border-t border-line pt-4">
          <span className="label text-ink-soft">Land · vision · risk</span>
          <span className="h-px flex-1 bg-terracotta" aria-hidden />
          <span className="label text-terracotta">Income · certainty &rarr;</span>
        </div>
      </div>

      {/* Mobile: vertical timeline */}
      <ol className="relative mt-6 ml-1 border-l border-line md:hidden">
        {stages.map((s) => (
          <li key={s.phase} className="relative py-3 pl-7">
            <span className="absolute -left-[15px] top-3 flex h-7 w-7 items-center justify-center rounded-full border border-terracotta bg-paper-bright font-mono text-[11px] text-terracotta">
              {s.phase}
            </span>
            <span className="font-serif text-base font-medium text-ink">
              {s.short}
            </span>
            <span className="ml-2 font-mono text-[10px] uppercase tracking-wider text-slate">
              {s.title.replace(s.short, "").replace(/^[\s&]+/, "")}
            </span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
