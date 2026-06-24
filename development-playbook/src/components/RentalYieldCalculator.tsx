"use client";

import { useMemo, useState } from "react";

// Rental Yield Calculator — gross vs net yield, cap rate, and NOI.
// Pure client-side. All figures in KES; edit defaults to suit your market.

const DEFAULTS = {
  purchasePrice: 12000000,
  acquisition: 5,
  monthlyRent: 80000,
  otherIncome: 0,
  vacancy: 8,
  opex: 25,
  targetYield: 5,
};

type Field = keyof typeof DEFAULTS;

const groupedKeys: Field[] = ["purchasePrice", "monthlyRent", "otherIncome"];

const num = (n: number) => Math.round(n).toLocaleString("en-US");
const kes = (n: number) => "KES " + num(n);
const pct = (n: number) => n.toFixed(2) + "%";

type Group = { title: string; fields: { key: Field; label: string; unit: string }[] };

const groups: Group[] = [
  {
    title: "Property",
    fields: [
      { key: "purchasePrice", label: "Purchase price", unit: "KES" },
      { key: "acquisition", label: "Acquisition costs", unit: "% price" },
    ],
  },
  {
    title: "Income",
    fields: [
      { key: "monthlyRent", label: "Monthly rent", unit: "KES" },
      { key: "otherIncome", label: "Other monthly income", unit: "KES" },
    ],
  },
  {
    title: "Operating",
    fields: [
      { key: "vacancy", label: "Vacancy & bad debt", unit: "% gross" },
      { key: "opex", label: "Operating costs", unit: "% EGI" },
    ],
  },
  {
    title: "Target",
    fields: [{ key: "targetYield", label: "Target net yield", unit: "%" }],
  },
];

export default function RentalYieldCalculator() {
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
    const monthly = v.monthlyRent + v.otherIncome;
    const grossAnnual = monthly * 12;
    const vacancyV = (grossAnnual * v.vacancy) / 100;
    const egi = grossAnnual - vacancyV;
    const opexV = (egi * v.opex) / 100;
    const noi = egi - opexV;
    const totalInvested = v.purchasePrice * (1 + v.acquisition / 100);
    const grossYield = v.purchasePrice > 0 ? (grossAnnual / v.purchasePrice) * 100 : 0;
    const capRate = v.purchasePrice > 0 ? (noi / v.purchasePrice) * 100 : 0;
    const netYield = totalInvested > 0 ? (noi / totalInvested) * 100 : 0;
    const monthlyNet = noi / 12;
    const clears = netYield >= v.targetYield;
    return {
      monthly, grossAnnual, vacancyV, egi, opexV, noi, totalInvested,
      grossYield, capRate, netYield, monthlyNet, clears,
    };
  }, [v]);

  const fieldCls =
    "w-full rounded-sm border border-field bg-paper px-3 py-2 text-right font-mono text-sm text-ink outline-none focus:border-terracotta";

  const rows: { k: string; sub?: string; val: string; strong?: boolean }[] = [
    { k: "Gross annual income", sub: kes(r.monthly) + " /mo x 12", val: kes(r.grossAnnual) },
    { k: "Less vacancy & bad debt", sub: v.vacancy + "% of gross", val: "-" + kes(r.vacancyV) },
    { k: "Effective gross income", val: kes(r.egi) },
    { k: "Less operating costs", sub: v.opex + "% of EGI", val: "-" + kes(r.opexV) },
    { k: "Net operating income (NOI)", val: kes(r.noi), strong: true },
    { k: "Total invested", sub: "price + " + v.acquisition + "% acquisition", val: kes(r.totalInvested) },
  ];

  const stats: { k: string; val: string }[] = [
    { k: "Gross yield", val: pct(r.grossYield) },
    { k: "Cap rate", val: pct(r.capRate) },
    { k: "Net cashflow / mo", val: kes(r.monthlyNet) },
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
          A teaching model, not investment advice. Gross yield is on price; net
          yield and cap rate are after vacancy and operating costs, with net
          yield measured on the all-in invested amount (price plus acquisition
          costs). Unlevered - debt is not modelled here.
        </p>
      </form>

      <div className="lg:col-span-5">
        <div className="sticky top-24 space-y-4">
          <div className={r.clears ? "rounded-sm border border-terracotta bg-paper-bright p-6" : "rounded-sm border border-ink bg-ink p-6 text-paper"}>
            <span className={r.clears ? "label text-terracotta" : "label text-terracotta-soft"}>
              {r.clears ? "Meets target" : "Below target"}
            </span>
            <p className={r.clears ? "mt-2 font-serif text-3xl font-medium text-ink" : "mt-2 font-serif text-3xl font-medium text-paper"}>
              {pct(r.netYield)} <span className="text-lg">net yield</span>
            </p>
            <p className={r.clears ? "mt-1 text-sm text-slate" : "mt-1 text-sm text-paper/70"}>
              {r.clears
                ? "Clears your " + pct(v.targetYield) + " target. Gross yield is " + pct(r.grossYield) + " - the gap is vacancy and running costs."
                : "Below your " + pct(v.targetYield) + " target. Gross yield is " + pct(r.grossYield) + " - the gap is vacancy and running costs."}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3">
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
