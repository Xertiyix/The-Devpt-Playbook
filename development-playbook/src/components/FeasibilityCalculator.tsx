"use client";

import { useMemo, useState } from "react";

// Development Feasibility Calculator — residual land value + profit test.
// Pure client-side. All figures in KES; edit defaults to suit your market.

const DEFAULTS = {
  gfa: 6000,
  efficiency: 80,
  salePrice: 150000,
  buildCost: 65000,
  fees: 8,
  contingency: 5,
  marketing: 3,
  finance: 6,
  targetProfit: 20,
  landPrice: 120000000,
};

type Field = keyof typeof DEFAULTS;

const groupedKeys: Field[] = ["gfa", "salePrice", "buildCost", "landPrice"];

const num = (n: number) => Math.round(n).toLocaleString("en-US");
const kes = (n: number) => "KES " + num(n);
const pct = (n: number) => n.toFixed(1) + "%";

type Group = { title: string; fields: { key: Field; label: string; unit: string }[] };

const groups: Group[] = [
  {
    title: "Scheme",
    fields: [
      { key: "gfa", label: "Gross floor area", unit: "m2" },
      { key: "efficiency", label: "Net saleable / GFA", unit: "%" },
    ],
  },
  {
    title: "Revenue",
    fields: [{ key: "salePrice", label: "Sale price / m2 saleable", unit: "KES" }],
  },
  {
    title: "Costs",
    fields: [
      { key: "buildCost", label: "Build cost / m2 GFA", unit: "KES" },
      { key: "fees", label: "Professional fees", unit: "% build" },
      { key: "contingency", label: "Contingency", unit: "% build" },
      { key: "marketing", label: "Marketing & sales", unit: "% GDV" },
      { key: "finance", label: "Finance cost", unit: "% costs" },
    ],
  },
  {
    title: "Return & land",
    fields: [
      { key: "targetProfit", label: "Target profit", unit: "% on cost" },
      { key: "landPrice", label: "Land price", unit: "KES" },
    ],
  },
];

export default function FeasibilityCalculator() {
  const [v, setV] = useState(DEFAULTS);

  function set(key: Field, raw: string) {
    const cleaned = raw.replace(/[^0-9.]/g, "");
    setV((prev) => ({ ...prev, [key]: cleaned === "" ? 0 : Number(cleaned) }));
  }

  function display(key: Field) {
    const n = v[key];
    if (n === 0) return "";
    return groupedKeys.includes(key) ? num(n) : String(n);
  }

  const r = useMemo(() => {
    const nsa = (v.gfa * v.efficiency) / 100;
    const gdv = nsa * v.salePrice;
    const build = v.gfa * v.buildCost;
    const construction =
      build + (build * v.fees) / 100 + (build * v.contingency) / 100;
    const marketingV = (gdv * v.marketing) / 100;
    const financeV = ((construction + marketingV) * v.finance) / 100;
    const costsExclLand = construction + marketingV + financeV;
    const totalCost = costsExclLand + v.landPrice;
    const profit = gdv - totalCost;
    const profitOnCost = totalCost > 0 ? (profit / totalCost) * 100 : 0;
    const margin = gdv > 0 ? (profit / gdv) * 100 : 0;
    const residual = gdv / (1 + v.targetProfit / 100) - costsExclLand;
    const headroom = residual - v.landPrice;
    const clears = profitOnCost >= v.targetProfit;
    return {
      nsa, gdv, construction, marketingV, financeV,
      totalCost, profit, profitOnCost, margin, residual, headroom, clears,
    };
  }, [v]);

  const fieldCls =
    "w-full rounded-sm border border-field bg-paper px-3 py-2 text-right font-mono text-sm text-ink outline-none focus:border-terracotta";

  const rows: { k: string; sub?: string; val: string; strong?: boolean }[] = [
    { k: "Gross development value", sub: num(r.nsa) + " m2 saleable x " + kes(v.salePrice), val: kes(r.gdv) },
    { k: "Construction", sub: num(v.gfa) + " m2 x " + kes(v.buildCost) + " + fees + contingency", val: kes(r.construction) },
    { k: "Marketing & sales", val: kes(r.marketingV) },
    { k: "Finance", val: kes(r.financeV) },
    { k: "Land", val: kes(v.landPrice) },
    { k: "Total development cost", val: kes(r.totalCost), strong: true },
    { k: "Developer profit", val: kes(r.profit), strong: true },
    { k: "Margin on GDV", val: pct(r.margin) },
  ];

  const headroomText =
    r.headroom >= 0
      ? "Headroom of " + kes(r.headroom) + " below the asking land price."
      : "You are " + kes(-r.headroom) + " above what the scheme can bear - negotiate the land, lift value, or cut cost.";

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <form className="lg:col-span-7" onSubmit={(e) => e.preventDefault()}>
        <div className="flex items-center justify-between border-b border-line pb-3">
          <span className="label text-terracotta">Assumptions</span>
          <button
            type="button"
            onClick={() => setV(DEFAULTS)}
            className="label text-slate transition-colors hover:text-terracotta"
          >
            Reset defaults
          </button>
        </div>

        <div className="mt-6 space-y-8">
          {groups.map((g) => (
            <fieldset key={g.title}>
              <legend className="label text-slate">{g.title}</legend>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                {g.fields.map((f) => (
                  <label key={f.key} className="block">
                    <span className="text-sm text-ink-soft">{f.label}</span>
                    <span className="mt-1 flex items-center gap-2">
                      <input
                        type="text"
                        inputMode="decimal"
                        value={display(f.key)}
                        onChange={(e) => set(f.key, e.target.value)}
                        className={fieldCls}
                      />
                      <span className="w-16 shrink-0 font-mono text-xs text-slate">
                        {f.unit}
                      </span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
        </div>

        <p className="mt-8 max-w-prose text-xs leading-relaxed text-slate">
          A teaching model, not investment advice. Finance is applied to
          construction and marketing costs (construction-period interest); land
          is excluded from the finance base to keep the residual clean.
        </p>
      </form>

      <div className="lg:col-span-5">
        <div className="sticky top-24 space-y-4">
          <div className={r.clears ? "rounded-sm border border-terracotta bg-paper-bright p-6" : "rounded-sm border border-ink bg-ink p-6 text-paper"}>
            <span className={r.clears ? "label text-terracotta" : "label text-terracotta-soft"}>
              {r.clears ? "It pencils" : "Short of target"}
            </span>
            <p className={r.clears ? "mt-2 font-serif text-3xl font-medium text-ink" : "mt-2 font-serif text-3xl font-medium text-paper"}>
              {pct(r.profitOnCost)} <span className="text-lg">profit on cost</span>
            </p>
            <p className={r.clears ? "mt-1 text-sm text-slate" : "mt-1 text-sm text-paper/70"}>
              {r.clears
                ? "Clears your " + pct(v.targetProfit) + " target with " + pct(r.profitOnCost - v.targetProfit) + " to spare."
                : "Below your " + pct(v.targetProfit) + " target by " + pct(v.targetProfit - r.profitOnCost) + "."}
            </p>
          </div>

          <dl className="divide-y divide-line rounded-sm border border-line bg-paper-bright">
            {rows.map((row) => (
              <div key={row.k} className="flex items-baseline justify-between gap-4 px-5 py-3">
                <div>
                  <dt className={row.strong ? "text-sm font-medium text-ink" : "text-sm text-ink-soft"}>
                    {row.k}
                  </dt>
                  {row.sub ? (
                    <p className="mt-0.5 font-mono text-[11px] text-slate">{row.sub}</p>
                  ) : null}
                </div>
                <dd className={row.strong ? "shrink-0 font-mono text-sm font-medium text-ink" : "shrink-0 font-mono text-sm text-ink"}>
                  {row.val}
                </dd>
              </div>
            ))}
          </dl>

          <div className="rounded-sm border border-line p-5">
            <span className="label text-ochre">Residual land value</span>
            <p className="mt-2 font-serif text-2xl font-medium text-ink">{kes(r.residual)}</p>
            <p className="mt-1 text-sm leading-relaxed text-slate">
              The most you could pay for the land and still hit your {pct(v.targetProfit)} target.
            </p>
            <p className={r.headroom >= 0 ? "mt-3 border-t border-line pt-3 text-sm text-terracotta" : "mt-3 border-t border-line pt-3 text-sm text-ink-soft"}>
              {headroomText}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
