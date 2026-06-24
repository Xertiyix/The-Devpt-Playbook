import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import ToolCard from "@/components/ToolCard";
import { tools } from "@/data/tools";

export const metadata: Metadata = {
  alternates: { canonical: "/tools" },
  title: "Real estate calculators — feasibility, yield & land",
  description:
    "Calculators and models for real estate feasibility, yield, land residual, construction cost, apartment mix, and REIT screening.",
};

export default function ToolsPage() {
  return (
    <>
      <PageIntro motif="tools"
        label="Tools & calculators"
        title="Run the numbers, then make the call."
        description="A growing set of calculators and models. Some are live, some are prototypes, and some are on the way — each one built to make a real decision faster and more defensible."
      />
      <section className="mx-auto max-w-page px-5 py-16 md:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
        <p className="mt-10 max-w-prose text-sm leading-relaxed text-slate">
          Tools are released as they are validated against real deals. Want
          early access to a prototype, or to suggest one?{" "}
          <a href="/contact" className="text-terracotta underline-offset-2 hover:underline">
            Get in touch
          </a>
          .
        </p>
      </section>
    </>
  );
}
