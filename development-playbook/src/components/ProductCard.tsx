import type { Product } from "@/lib/types";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="flex h-full flex-col rounded-sm border border-line bg-paper-bright p-6 transition-colors hover:border-ink">
      <div className="flex items-start justify-between gap-3">
        <span className="label text-slate">{product.format}</span>
        {product.badge && (
          <span className="label rounded-full bg-terracotta px-2.5 py-1 text-paper">
            {product.badge}
          </span>
        )}
      </div>
      <h3 className="mt-4 font-serif text-xl font-medium leading-snug text-ink">
        {product.name}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate">
        {product.summary}
      </p>
      <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
        <span className="font-serif text-lg text-ink">{product.price}</span>
        <button
          type="button"
          className="label rounded-sm border border-ink px-4 py-2 text-ink transition-colors hover:border-terracotta hover:bg-terracotta hover:text-paper"
        >
          Get template
        </button>
      </div>
    </article>
  );
}
