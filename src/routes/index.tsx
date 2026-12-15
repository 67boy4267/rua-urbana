import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import hero from "@/assets/hero.jpg";
import { Marquee } from "@/components/marquee";
import { ProductCard } from "@/components/product-card";
import { categories, products } from "@/lib/products";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "67 wear — streetwear colorido, direto da rua" },
      {
        name: "description",
        content: "Camisetas oversized, moletons, cargos e acessórios da 67 wear. Cor forte e energia de skate.",
      },
      { property: "og:title", content: "67 wear — streetwear colorido, direto da rua" },
      {
        property: "og:description",
        content: "Camisetas oversized, moletons, cargos e acessórios da 67 wear. Cor forte e energia de skate.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const tileColors = ["bg-primary", "bg-lime", "bg-accent text-accent-foreground", "bg-tangerine"];

function Index() {
  const featured = products.slice(0, 4);

  return (
    <>
      <section className="relative overflow-hidden bg-lime">
        <div className="absolute inset-0 bg-dots opacity-10" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:py-20">
          <div className="min-w-0">
            <span className="inline-block -rotate-2 rounded-full border-2 border-ink bg-sun px-4 py-1.5 text-sm font-bold uppercase shadow-hard-sm">
              ✦ Drop 01 chegou
            </span>
            <h1 className="mt-6 font-display text-5xl uppercase leading-[0.9] sm:text-7xl xl:text-8xl">
              Rua <span className="text-primary">em</span>
              <br />
              <span className="text-outline">cores</span>
              <br />
              berrantes
            </h1>
            <p className="mt-6 max-w-md text-lg font-medium">
              A 67 wear faz roupa larga, colorida e sem frescura, com a cabeça nos anos 2000 e o pé no
              skate.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/loja"
                className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-primary px-7 py-4 font-display text-lg uppercase shadow-hard transition-transform hover:-translate-y-1"
              >
                Comprar agora <ArrowRight className="size-5" />
              </Link>
              <Link
                to="/loja"
                search={{ categoria: "moletons" }}
                className="inline-flex items-center rounded-full border-2 border-ink bg-paper px-7 py-4 font-bold uppercase shadow-hard transition-transform hover:-translate-y-1"
              >
                Ver moletons
              </Link>
            </div>
          </div>
          <div className="relative mx-auto w-full min-w-0 max-w-md px-3 sm:px-0">
            <div className="absolute -inset-3 rotate-3 rounded-3xl border-2 border-ink bg-accent" aria-hidden="true" />
            <img
              src={hero}
              alt="Três amigos vestindo peças coloridas da 67 wear"
              fetchPriority="high"
              className="relative aspect-[4/5] w-full -rotate-2 rounded-3xl border-2 border-ink object-cover shadow-hard"
            />
            <span className="absolute -bottom-5 -left-3 grid size-28 rotate-12 place-items-center rounded-full border-2 border-ink bg-sun text-center font-display text-sm uppercase leading-tight shadow-hard-sm">
              Feito
              <br />
              no Brasil
            </span>
          </div>
        </div>
      </section>

      <Marquee />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <h2 className="font-display text-4xl uppercase sm:text-6xl">Escolhe teu rolê</h2>
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {categories.map((category, index) => (
            <Link
              key={category.id}
              to="/loja"
              search={{ categoria: category.id }}
              className={`flex aspect-square flex-col justify-between rounded-2xl border-2 border-ink p-4 shadow-hard transition-transform hover:-translate-y-1 hover:rotate-1 sm:p-6 ${tileColors[index] ?? "bg-sun"}`}
            >
              <span className="font-display text-3xl sm:text-5xl">0{index + 1}</span>
              <span className="flex items-end justify-between gap-2 font-display text-lg uppercase leading-tight sm:text-2xl">
                {category.label}
                <ArrowRight className="size-6 shrink-0" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y-2 border-ink bg-primary">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
            <h2 className="font-display text-4xl uppercase sm:text-6xl">Saindo agora</h2>
            <Link to="/loja" className="shrink-0 font-bold uppercase underline underline-offset-4">
              Ver tudo
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-accent text-accent-foreground">
        <div className="mx-auto max-w-5xl px-4 py-20 text-center sm:px-6">
          <p className="font-display text-3xl uppercase leading-tight sm:text-5xl">
            Não é pra combinar. É pra <span className="text-sun">chamar atenção</span>, andar junto e
            voltar pra casa com história.
          </p>
        </div>
      </section>
    </>
  );
}
