import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import NewsletterSignup from "@/components/NewsletterSignup";
import { site } from "@/data/site";

export const metadata: Metadata = {
  alternates: { canonical: "/newsletter" },
  title: "The Development Brief — Newsletter",
  description: site.newsletter.positioning,
};

export default function NewsletterPage() {
  return (
    <>
      <PageIntro motif="newsletter"
        label="Newsletter"
        title="The Development Brief."
        description={site.newsletter.positioning}
      />
      <section className="mx-auto max-w-page px-5 py-16 md:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <span className="label text-terracotta">What you get</span>
            <h2 className="mt-3 font-serif text-3xl font-medium text-ink">
              One useful idea a week, grounded in real deals.
            </h2>
            <ul className="mt-6 space-y-5">
              {[
                ["A frame, not a feed", "Each issue takes one decision — a site, a structure, a city node — and walks the logic end to end."],
                ["African-market reality", "Written from Nairobi, for capital and development conditions that the global playbooks rarely address."],
                ["Tools and templates first", "Subscribers see new calculators, models, and research packs before anyone else."],
              ].map(([t, d]) => (
                <li key={t} className="flex gap-4 border-t border-line pt-5">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-terracotta" aria-hidden />
                  <div>
                    <p className="font-serif text-lg font-medium text-ink">{t}</p>
                    <p className="mt-1 text-sm leading-relaxed text-slate">{d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-5">
            <div className="sticky top-24">
              <NewsletterSignup />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
