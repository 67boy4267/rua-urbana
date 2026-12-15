import { Link } from "@tanstack/react-router";

import { formatPrice, type Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      to="/produto/$slug"
      params={{ slug: product.slug }}
      className="group block overflow-hidden rounded-2xl border-2 border-ink bg-card shadow-hard transition-transform hover:-translate-x-0.5 hover:-translate-y-1"
    >
      <div className="relative aspect-[4/5] overflow-hidden border-b-2 border-ink">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {product.tag ? (
          <span className="absolute left-3 top-3 -rotate-3 rounded-full border-2 border-ink bg-sun px-3 py-1 text-xs font-bold uppercase">
            {product.tag}
          </span>
        ) : null}
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 p-3 sm:p-4">
        <h3 className="truncate font-bold">{product.name}</h3>
        <p className="shrink-0 font-display text-lg">{formatPrice(product.price)}</p>
      </div>
    </Link>
  );
}
