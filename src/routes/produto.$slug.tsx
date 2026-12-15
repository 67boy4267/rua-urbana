import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";

import { useCart } from "@/components/cart-context";
import { ProductCard } from "@/components/product-card";
import { categories, formatPrice, getProduct, products } from "@/lib/products";

export const Route = createFileRoute("/produto/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { name: product.name, description: product.description };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Peça — 67 wear" }, { name: "robots", content: "noindex" }] };
    }
    const title = `${loaderData.name} — 67 wear`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.description },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.description },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: Produto,
  notFoundComponent: ProdutoNaoEncontrado,
  errorComponent: ProdutoErro,
});

function ProdutoNaoEncontrado() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="font-display text-5xl uppercase">Peça não encontrada</h1>
      <p className="mt-4 text-muted-foreground">Ela pode ter esgotado ou mudado de endereço.</p>
      <Link
        to="/loja"
        className="mt-8 inline-block rounded-full border-2 border-ink bg-primary px-6 py-3 font-bold uppercase shadow-hard-sm"
      >
        Voltar pra loja
      </Link>
    </div>
  );
}

function ProdutoErro({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="font-display text-4xl uppercase">Não deu pra abrir essa peça</h1>
      <Link to="/loja" className="mt-8 inline-block font-bold uppercase underline">
        Voltar pra loja
      </Link>
    </div>
  );
}

function Produto() {
  const { slug } = Route.useParams();
  const product = getProduct(slug);
  const { add } = useCart();
  const onlySize = product?.sizes.length === 1 ? product.sizes[0] : undefined;
  const [picked, setPicked] = useState<{ slug: string; size: string } | null>(null);

  if (!product) return <ProdutoNaoEncontrado />;

  const size = onlySize ?? (picked?.slug === slug ? picked.size : undefined);
  const category = categories.find((item) => item.id === product.category);
  const related = products
    .filter((item) => item.slug !== product.slug)
    .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category))
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <Link to="/loja" className="inline-flex items-center gap-2 text-sm font-bold uppercase hover:underline">
        <ArrowLeft className="size-4" /> Voltar pra loja
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <div className="relative">
          <img
            src={product.image}
            alt={product.name}
            fetchPriority="high"
            className="aspect-[4/5] w-full rounded-3xl border-2 border-ink object-cover shadow-hard"
          />
          {product.tag ? (
            <span className="absolute left-4 top-4 -rotate-3 rounded-full border-2 border-ink bg-sun px-4 py-1.5 text-sm font-bold uppercase">
              {product.tag}
            </span>
          ) : null}
        </div>

        <div className="lg:py-6">
          {category ? (
            <Link
              to="/loja"
              search={{ categoria: category.id }}
              className="text-sm font-bold uppercase text-accent hover:underline"
            >
              {category.label}
            </Link>
          ) : null}
          <h1 className="mt-2 font-display text-4xl uppercase leading-none sm:text-6xl">{product.name}</h1>
          <p className="mt-4 font-display text-3xl text-primary">{formatPrice(product.price)}</p>
          <p className="mt-6 max-w-lg text-lg">{product.description}</p>

          <fieldset className="mt-8">
            <legend className="text-sm font-bold uppercase">Tamanho</legend>
            <div className="mt-3 flex flex-wrap gap-3">
              {product.sizes.map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={size === option}
                  onClick={() => setPicked({ slug, size: option })}
                  className={`min-w-14 rounded-xl border-2 border-ink px-4 py-3 font-bold shadow-hard-sm transition-transform hover:-translate-y-0.5 ${
                    size === option ? "bg-lime" : "bg-card"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </fieldset>

          <button
            type="button"
            disabled={!size}
            onClick={() => {
              if (size) add(product.slug, size);
            }}
            className="mt-8 w-full rounded-full border-2 border-ink bg-primary py-4 font-display text-xl uppercase shadow-hard transition-transform hover:-translate-y-1 disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground disabled:hover:translate-y-0 sm:max-w-md"
          >
            {size ? "Colocar na sacola" : "Escolha um tamanho"}
          </button>

          <ul className="mt-10 space-y-2 border-t-2 border-ink pt-6">
            {product.details.map((detail) => (
              <li key={detail} className="flex items-center gap-3 font-medium">
                <span className="text-primary">✦</span> {detail}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <section className="mt-20">
        <h2 className="font-display text-3xl uppercase sm:text-5xl">Combina com</h2>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {related.map((item) => (
            <ProductCard key={item.slug} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
