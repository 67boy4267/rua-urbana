import { createFileRoute, Link } from "@tanstack/react-router";

import { ProductCard } from "@/components/product-card";
import { categories, isCategory, products } from "@/lib/products";

export const Route = createFileRoute("/loja")({
  validateSearch: (search: Record<string, unknown>): { categoria?: string } => {
    const categoria = search["categoria"];
    return typeof categoria === "string" && categoria ? { categoria } : {};
  },
  head: () => ({
    meta: [
      { title: "Loja — 67 wear" },
      {
        name: "description",
        content: "Todas as peças da 67 wear: camisetas, moletons, jaquetas, calças, bermudas e acessórios.",
      },
      { property: "og:title", content: "Loja — 67 wear" },
      {
        property: "og:description",
        content: "Todas as peças da 67 wear: camisetas, moletons, jaquetas, calças, bermudas e acessórios.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Loja,
});

const chip =
  "rounded-full border-2 border-ink px-4 py-2 text-sm font-bold uppercase shadow-hard-sm transition-transform hover:-translate-y-0.5";

function Loja() {
  const { categoria } = Route.useSearch();
  const active = isCategory(categoria) ? categoria : undefined;
  const list = active ? products.filter((product) => product.category === active) : products;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="font-display text-5xl uppercase sm:text-7xl">
        A <span className="text-primary">loja</span>
      </h1>
      <p className="mt-3 text-lg font-medium text-muted-foreground">
        {list.length} {list.length === 1 ? "peça" : "peças"} pra escolher.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/loja" className={`${chip} ${active ? "bg-card" : "bg-lime"}`}>
          Tudo
        </Link>
        {categories.map((category) => (
          <Link
            key={category.id}
            to="/loja"
            search={{ categoria: category.id }}
            className={`${chip} ${active === category.id ? "bg-lime" : "bg-card"}`}
          >
            {category.label}
          </Link>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {list.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </div>
  );
}
