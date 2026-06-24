"use client";

import { useState } from "react";
import EssayCard from "@/components/EssayCard";
import { essays } from "@/data/essays";
import type { EssayCategory } from "@/lib/types";

const categories: ("All" | EssayCategory)[] = [
  "All",
  "Development",
  "Capital",
  "Architecture",
  "Nairobi",
  "REITs",
  "AI for Real Estate",
  "Urban Growth",
];

export default function EssaysIndex() {
  const [active, setActive] = useState<(typeof categories)[number]>("All");

  const sorted = [...essays].sort((a, b) => b.date.localeCompare(a.date));
  const filtered =
    active === "All" ? sorted : sorted.filter((e) => e.category === active);

  return (
    <div>
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filter essays by category"
      >
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            aria-pressed={active === cat}
            onClick={() => setActive(cat)}
            className={`label rounded-full border px-4 py-2 transition-colors ${
              active === cat
                ? "border-ink bg-ink text-paper"
                : "border-line text-slate hover:border-ink hover:text-ink"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <p className="mt-6 font-mono text-xs text-slate" aria-live="polite">
        Showing {filtered.length} essay{filtered.length === 1 ? "" : "s"}
        {active !== "All" ? ` in ${active}` : ""}.
      </p>

      <div className="mt-8 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((essay) => (
          <EssayCard key={essay.slug} essay={essay} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-12 text-sm text-slate">
          No essays in this category yet — check back soon.
        </p>
      )}
    </div>
  );
}
