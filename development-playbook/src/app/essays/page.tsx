import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import EssaysIndex from "./EssaysIndex";

export const metadata: Metadata = {
  alternates: { canonical: "/essays" },
  title: "Essays on real estate development, capital & cities",
  description:
    "A field journal on real estate development, capital, architecture, Nairobi, REITs, AI, and urban growth.",
};

export default function EssaysPage() {
  return (
    <>
      <PageIntro motif="essays"
        label="Essays"
        title="A field journal, filed by theme."
        description="Read the building, not the brochure. Filter by the pillar closest to your work."
      />
      <section className="mx-auto max-w-page px-5 py-16 md:px-8">
        <EssaysIndex />
      </section>
    </>
  );
}
