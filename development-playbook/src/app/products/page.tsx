import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

export const metadata: Metadata = {
  alternates: { canonical: "/products" },
  title: "Templates & models for real estate development",
  description:
    "Digital templates and models for real estate development — feasibility, underwriting, investment memos, site visits, and Nairobi node research.",
};

export default function ProductsPage() {
  return (
    <>
      <PageIntro motif="products"
        label="The store"
        title="Templates and models, ready to use."
        description="The workbooks and frameworks behind the essays, packaged for your desk. Built in tools you already own — Excel, Word, Notion, Figma."
      />
      <section className="mx-auto max-w-page px-5 py-16 md:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
        <p className="mt-10 max-w-prose text-sm leading-relaxed text-slate">
          Checkout is not yet live — these listings are a preview. Connect a
          payment provider (Stripe) and a delivery flow to start selling. Want
          to be notified at launch?{" "}
          <a href="/newsletter" className="text-terracotta underline-offset-2 hover:underline">
            Join the list
          </a>
          .
        </p>
      </section>
    </>
  );
}
