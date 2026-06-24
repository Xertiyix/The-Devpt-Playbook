"use client";

import { useMemo, useState } from "react";

// Land Residual Calculator — work backwards from end value to the land price
// a scheme can bear. Same residual engine as the Feasibility Calculator.
// Pure client-side. All figures in KES.

const DEFAULTS = {
  gdv: 720000000,
  construction: 390000000,
  feesCont: 13,
  marketing: 3,
  finance: 6,
  targetProfit: 20,
  siteArea: 2000,
  askingPrice: 120000000,
};

type Field = keyof typeof DEFAULTS;

const groupedKeys: Field[] = ["gdv", "construction", "siteArea", "askingPrice"];

const num = (n: number) => Math.round(n).toLocaleString("en-US");
const kes = (n: number) => "KES " + num(n);
const pct = (n: number) => n.toFixed(1) + "%";

type Group = { title: string; fields: { key: Field; label: string; unit: string }[] };

const groups: Group[] = [
  {
    title: "End value",
    fields: [{ key: "gdv", label: "Gross development value", unit: "KES" }],
  },
  {
    title: "Costs",
    fields: [
      { key: "construction", label: "Construction cost", unit: "KES" },
      { key: "feesCont", label: "Fees & contingency", unit: "% constr." },
      { key: "marketing", label: "Marketing & sales", unit: "% GDV" },
      { key: "finance", label: "Finance cost", unit: "% costs" },
    ],
  },
  {
    title: "Return",
    fields: [{ key: "targetProfit", label: "Target profit", unit: "% on cost" }],
  },
  {
    title: "Land",
    fields: [
      { key: "siteArea", label: "Site area", unit: "m2" },
      { key: "askingPrice", label: "Asking land price", unit: "KES" },
    ],
  },
];

export default function LandResidualCalculator() {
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
    const built = v.construction * (1 + v.feesCont / 100);
    const marketingV = (v.gdv * v.marketing) / 100;
    const financeV = ((built + marketingV) * v.finance) / 100;
    const costsExclLand = built + marketingV + financeV;
    const profitAllowance = v.gdv - v.gdv / (1 + v.targetProfit / 100);
    const residual = v.gdv / (1 + v.targetProfit / 100) - costsExclLand;
    const perSqm = v.siteArea > 0 ? residual / v.siteArea : 0;
    const landPctGdv = v.gdv > 0 ? (residual / v.gdv) * 100 : 0;
    const headroom = residual - v.askingPrice;
    const clears = residual >= v.askingPrice;
    return { built, marketingV, financeV, profitAllowance, residual, perSqm, landPctGdv, headroom, clears };
  }, [v]);

  const fieldCls =
    "w-full rounded-sm border border-field bg-paper px-3 py-2 text-right font-mono text-sm text-ink outline-none focus:border-terracotta";

  const rows: { k: string; sub?: string; val: string; strong?: boolean }[] = [
    { k: "Gross development value", val: kes(v.gdv) },
    { k: "Less construction", sub: "incl. " + v.feesCont + "% fees & contingency", val: "-" + kes(r.built) },
    { k: "Less marketing & sales", sub: v.marketing + "% of GDV", val: "-" + kes(r.marketingV) },
    { k: "Less finance", sub: v.finance + "% of costs", val: "-" + kes(r.financeV) },
    { k: "Less developer profit", sub: v.targetProfit + "% target on cost", val: "-" + kes(r.profitAllowance) },
    { k: "Residual land value", val: kes(r.residual), strong: true },
  ];

  const stats: { k: string; val: string }[] = [
    { k: "Per m2 of site", val: kes(r.perSqm) },
    { k: "Land as % of GDV", val: pct(r.landPctGdv) },
  ];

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
          A teaching model, not investment advice. The residual is the land
          price at which the scheme exactly hits your target profit - the same
          engine as the Feasibility Calculator, solved for land instead of
          return. Land acquisition costs and interest on the land are not
          netted off here.
        </p>
      </form>

      <div className="lg:col-span-5">
        <div className="sticky top-24 space-y-4">
          <div className={r.clears ? "rounded-sm border border-terracotta bg-paper-bright p-6" : "rounded-sm border border-ink bg-ink p-6 text-paper"}>
            <span className={r.clears ? "label text-terracotta" : "label text-terracotta-soft"}>
              Residual land value
            </span>
            <p className={r.clears ? "mt-2 font-serif text-3xl font-medium text-ink" : "mt-2 font-serif text-3xl font-medium text-paper"}>
              {kes(r.residual)}
            </p>
            <p className={r.clears ? "mt-1 text-sm text-slate" : "mt-1 text-sm text-paper/70"}>
              {r.clears
                ? "At or above the " + kes(v.askingPrice) + " asking - headroom of " + kes(r.headroom) + "."
                : "Below the " + kes(v.askingPrice) + " asking by " + kes(-r.headroom) + " - negotiate, lift value, or cut cost."}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {stats.map((s) => (
              <div key={s.k} className="rounded-sm bg-paper-bright p-3">
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate">{s.k}</p>
                <p className="mt-1 font-mono text-sm text-ink">{s.val}</p>
              </div>
            ))}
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
        </div>
      </div>
    </div>
  );
}
