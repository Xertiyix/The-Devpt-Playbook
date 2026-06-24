import { site } from "@/data/site";

export default function FounderCard() {
  return (
    <aside className="rounded-sm border border-line bg-paper-bright p-7 md:p-9">
      <div className="flex items-start gap-5">
        <div
          className="flex h-16 w-16 shrink-0 items-center justify-center rounded-sm border border-ink bg-ink font-serif text-2xl text-paper"
          aria-hidden
        >
          RM
        </div>
        <div>
          <span className="label text-terracotta">Founder</span>
          <h3 className="mt-1 font-serif text-2xl font-medium text-ink">
            {site.founder.name}
          </h3>
          <p className="mt-1 text-sm text-slate">{site.founder.role}</p>
          <p className="mt-1 font-mono text-xs text-slate">
            {site.founder.location}
          </p>
        </div>
      </div>
      <p className="mt-6 text-sm leading-relaxed text-ink-soft">
        Raphael writes The Development Playbook to make the logic of real estate
        legible — connecting the architect&apos;s drawing, the analyst&apos;s
        model, and the developer&apos;s risk into one clear way of seeing how
        buildings actually get made.
      </p>
    </aside>
  );
}
