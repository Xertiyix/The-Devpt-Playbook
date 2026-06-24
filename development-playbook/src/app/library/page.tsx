import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import ReviewCard from "@/components/ReviewCard";
import { reviews } from "@/data/reviews";

export const metadata: Metadata = {
  alternates: { canonical: "/library" },
  title: "Real estate & urbanism book reviews",
  description:
    "Reviews of the books that shape how real estate, capital, and cities are understood — read by an architect and CFA, filed for working professionals.",
};

export default function LibraryPage() {
  const sorted = [...reviews].sort((a, b) => b.rating - a.rating);
  return (
    <>
      <PageIntro
        motif="library"
        label="The Library"
        title="The shelf, reviewed."
        description="The books that shaped how I read land, capital, and cities — assessed for working professionals, not for the seminar. Each review ends with a verdict and who it is actually for."
      />
      <section className="mx-auto max-w-page px-5 py-16 md:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sorted.map((review) => (
            <ReviewCard key={review.slug} review={review} />
          ))}
        </div>
        <p className="mt-10 max-w-prose text-sm leading-relaxed text-slate">
          Reviews are added as the reading is done — and the ratings are
          honest, including the ones that say skim or skip. Have a title that
          belongs on the shelf?{" "}
          <a href="/contact" className="text-terracotta underline-offset-2 hover:underline">
            Send it my way
          </a>
          .
        </p>
      </section>
    </>
  );
}
