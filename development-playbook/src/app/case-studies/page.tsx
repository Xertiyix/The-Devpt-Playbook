import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import CaseStudyCard from "@/components/CaseStudyCard";
import { caseStudies } from "@/data/caseStudies";

export const metadata: Metadata = {
  alternates: { canonical: "/case-studies" },
  title: "Real estate case studies — Nairobi & East Africa",
  description:
    "Teaching-style real estate case studies from Nairobi and beyond — studio growth, mall infill, office logic, densification, and underwriting truth.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <PageIntro motif="cases"
        label="Case studies"
        title="Real projects, taught for the lesson."
        description="Each case works backwards from an outcome to the decision that drove it — written to teach a way of thinking, not to celebrate a building."
      />
      <section className="mx-auto max-w-page px-5 py-16 md:px-8">
        <div className="grid gap-6 md:grid-cols-2">
          {caseStudies.map((study) => (
            <CaseStudyCard key={study.slug} study={study} />
          ))}
        </div>
      </section>
    </>
  );
}
