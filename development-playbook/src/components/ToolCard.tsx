import Link from "next/link";
import type { Tool } from "@/lib/types";

const statusStyles: Record<Tool["status"], string> = {
  Available: "border-terracotta text-terracotta",
  Prototype: "border-ochre text-ochre",
  "Coming soon": "border-line text-slate",
};

export default function ToolCard({ tool }: { tool: Tool }) {
  const actionable = tool.status !== "Coming soon";

  return (
    <article
      className={`group relative flex h-full flex-col rounded-sm border border-line bg-paper-bright p-6 ${
        actionable ? "transition-colors hover:border-ink" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <span className="label text-slate">{tool.pillar}</span>
        <span
          className={`label shrink-0 rounded-full border px-2.5 py-1 ${statusStyles[tool.status]}`}
        >
          {tool.status}
        </span>
      </div>
      <h3 className="mt-4 font-serif text-xl font-medium leading-snug text-ink">
        {actionable ? (
          <Link
            href={`/tools/${tool.slug}`}
            className="transition-colors group-hover:text-terracotta"
          >
            <span className="absolute inset-0" aria-hidden />
            {tool.name}
          </Link>
        ) : (
          tool.name
        )}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate">
        {tool.helpsWith}
      </p>

      {actionable ? (
        <span className="label mt-5 inline-flex items-center gap-2 text-terracotta">
          {tool.status === "Available" ? "Open tool" : "Try the prototype"} &rarr;
        </span>
      ) : (
        <span className="label mt-5 inline-flex items-center gap-2 text-slate">
          <span aria-hidden>&#9633;</span> In development
        </span>
      )}
    </article>
  );
}
