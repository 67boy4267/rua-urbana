import { Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { useCart } from "@/components/cart-context";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { formatPrice, getProduct } from "@/lib/products";

export function CartSheet() {
  const { lines, total, open, setOpen, setQty } = useCart();

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent className="flex w-full flex-col gap-0 border-l-2 border-ink bg-paper p-0 sm:max-w-md">
        <SheetHeader className="border-b-2 border-ink bg-lime p-5">
          <SheetTitle className="font-display text-2xl uppercase">Sua sacola</SheetTitle>
          <SheetDescription className="text-ink">
            {lines.length === 0 ? "Ainda vazia. Bora resolver isso." : "Confira as peças antes de fechar."}
          </SheetDescription>
        </SheetHeader>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
            <p className="font-display text-4xl uppercase">Zero peças</p>
            <Link
              to="/loja"
              onClick={() => setOpen(false)}
              className="rounded-full border-2 border-ink bg-primary px-6 py-3 font-bold uppercase shadow-hard-sm transition-transform hover:-translate-y-0.5"
            >
              Ver a loja
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 space-y-4 overflow-y-auto p-5">
              {lines.map((line) => {
                const product = getProduct(line.slug);
                if (!product) return null;
                return (
                  <li
                    key={`${line.slug}-${line.size}`}
                    className="grid grid-cols-[5rem_minmax(0,1fr)] gap-3 rounded-xl border-2 border-ink bg-card p-2 shadow-hard-sm"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      className="aspect-[4/5] w-20 rounded-lg border-2 border-ink object-cover"
                    />
                    <div className="flex min-w-0 flex-col justify-between py-1">
                      <div>
                        <p className="truncate font-bold">{product.name}</p>
                        <p className="text-sm text-muted-foreground">Tamanho {line.size}</p>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center rounded-full border-2 border-ink">
                          <button
                            type="button"
                            aria-label={`Diminuir ${product.name}`}
                            onClick={() => setQty(line.slug, line.size, line.qty - 1)}
                            className="grid size-8 place-items-center"
                          >
                            {line.qty === 1 ? <Trash2 className="size-4" /> : <Minus className="size-4" />}
                          </button>
                          <span className="w-6 text-center text-sm font-bold" data-testid="line-qty">
                            {line.qty}
                          </span>
                          <button
                            type="button"
                            aria-label={`Aumentar ${product.name}`}
                            onClick={() => setQty(line.slug, line.size, line.qty + 1)}
                            className="grid size-8 place-items-center"
                          >
                            <Plus className="size-4" />
                          </button>
                        </div>
                        <p className="shrink-0 font-bold">{formatPrice(product.price * line.qty)}</p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="space-y-4 border-t-2 border-ink bg-card p-5">
              <div className="flex items-baseline justify-between">
                <span className="font-bold uppercase">Total</span>
                <span className="font-display text-3xl" data-testid="cart-total">
                  {formatPrice(total)}
                </span>
              </div>
              <button
                type="button"
                onClick={() =>
                  toast("O pagamento online ainda não está ligado", {
                    description: "Falta conectar a forma de pagamento para receber pedidos.",
                  })
                }
                className="w-full rounded-full border-2 border-ink bg-primary py-4 font-display text-lg uppercase shadow-hard-sm transition-transform hover:-translate-y-0.5"
              >
                Finalizar compra
              </button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
