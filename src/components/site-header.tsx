import { Link } from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";

import { useCart } from "@/components/cart-context";

export function SiteHeader() {
  const { count, setOpen } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink bg-paper">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-6">
          <Link to="/" className="flex shrink-0 items-center gap-2" aria-label="67 wear, início">
            <span className="grid size-10 -rotate-6 place-items-center rounded-xl border-2 border-ink bg-primary font-display text-lg shadow-hard-sm">
              67
            </span>
            <span className="font-display text-xl uppercase tracking-tight">wear</span>
          </Link>
          <nav className="flex items-center gap-1 text-sm font-bold uppercase">
            <Link
              to="/loja"
              className="rounded-full px-3 py-1.5 hover:bg-lime"
              activeProps={{ className: "bg-lime" }}
            >
              Loja
            </Link>
            <Link
              to="/loja"
              search={{ categoria: "camisetas" }}
              className="hidden rounded-full px-3 py-1.5 hover:bg-sun sm:block"
            >
              Camisetas
            </Link>
            <Link
              to="/loja"
              search={{ categoria: "acessorios" }}
              className="hidden rounded-full px-3 py-1.5 hover:bg-tangerine sm:block"
            >
              Acessórios
            </Link>
          </nav>
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Abrir sacola, ${count} ${count === 1 ? "peça" : "peças"}`}
          className="flex items-center gap-2 rounded-full border-2 border-ink bg-accent px-4 py-2 text-sm font-bold uppercase text-accent-foreground shadow-hard-sm transition-transform hover:-translate-y-0.5"
        >
          <ShoppingBag className="size-4" />
          Sacola
          <span className="grid min-w-6 place-items-center rounded-full bg-sun px-1.5 text-ink" data-testid="cart-count">
            {count}
          </span>
        </button>
      </div>
    </header>
  );
}
