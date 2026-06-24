import Link from "next/link";
import Hero from "@/components/Hero";
import SectionHeader from "@/components/SectionHeader";
import EssayCard from "@/components/EssayCard";
import ToolCard from "@/components/ToolCard";
import ProductCard from "@/components/ProductCard";
import PillarCard from "@/components/PillarCard";
import NewsletterSignup from "@/components/NewsletterSignup";
import CTASection from "@/components/CTASection";
import { essays } from "@/data/essays";
import { tools } from "@/data/tools";
import { products } from "@/data/products";
import { pillars } from "@/data/pillars";

export default function HomePage() {
  const featured = essays.filter((e) => e.featured).slice(0, 2);
  const recent = essays.slice(0, 3);
  const featuredTools = tools.slice(0, 3);
  const productPreview = products.slice(0, 3);

  return (
    <>
      <Hero />

      {/* Featured essays */}
      <section className="mx-auto max-w-page px-5 py-20 md:px-8">
        <SectionHeader
          label="The reading room"
          title="Essays that read the building, not the brochure"
          description="Field notes on how land, capital, and design actually interact — written for people who have to make the call."
          href="/essays"
          hrefLabel="All essays"
        />
        <div className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-2">
          {featured.map((essay) => (
            <EssayCard key={essay.slug} essay={essay} />
          ))}
        </div>
        {recent.length > 0 && (
          <div className="mt-12 grid gap-x-10 gap-y-12 border-t border-line pt-12 sm:grid-cols-2 lg:grid-cols-3">
            {recent.map((essay) => (
              <EssayCard key={essay.slug} essay={essay} />
            ))}
          </div>
        )}
      </section>

      {/* Core pillars */}
      <section className="border-y border-line bg-paper-bright">
        <div className="mx-auto max-w-page px-5 py-20 md:px-8">
          <SectionHeader
            label="The framework"
            title="Five pillars that explain almost every decision"
            description="Everything on this site maps to one of five ways of seeing a project. Learn the pillars and the rest becomes legible."
          />
          <div className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {pillars.map((pillar) => (
              <PillarCard key={pillar.number} pillar={pillar} />
            ))}
            <div className="flex flex-col justify-center border-t-2 border-terracotta pt-5">
              <p className="font-serif text-lg leading-snug text-ink">
                Start with the pillar closest to your work.
              </p>
              <Link
                href="/playbooks"
                className="label mt-3 inline-flex items-center gap-2 text-terracotta"
              >
                See the playbooks <span aria-hidden>&rarr;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured tools */}
      <section className="mx-auto max-w-page px-5 py-20 md:px-8">
        <SectionHeader
          label="Tools & calculators"
          title="Put the numbers to work"
          description="Calculators and models that turn the frameworks into decisions you can defend."
          href="/tools"
          hrefLabel="All tools"
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {featuredTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="mx-auto max-w-page px-5 pb-20 md:px-8">
        <NewsletterSignup />
      </section>

      {/* Product preview */}
      <section className="border-t border-line bg-paper-bright">
        <div className="mx-auto max-w-page px-5 py-20 md:px-8">
          <SectionHeader
            label="The store"
            title="Templates and models, ready to use"
            description="The same workbooks and frameworks behind the essays — packaged so you can open them tomorrow morning."
            href="/products"
            hrefLabel="All products"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {productPreview.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-page px-5 py-20 md:px-8">
        <CTASection
          label="Begin"
          title="Learn how buildings actually get made."
          description="Start with an essay, run the numbers in a tool, or take a template into your next deal."
          primary={{ href: "/essays", label: "Start reading" }}
          secondary={{ href: "/tools", label: "Explore tools" }}
        />
      </section>
    </>
  );
}
