import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

import { addLine, cartCount, cartTotal, setLineQty, type CartLine } from "@/lib/cart";
import { getProduct } from "@/lib/products";

type CartValue = {
  lines: CartLine[];
  count: number;
  total: number;
  open: boolean;
  setOpen: (open: boolean) => void;
  add: (slug: string, size: string) => void;
  setQty: (slug: string, size: string, qty: number) => void;
};

const CartContext = createContext<CartValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [open, setOpen] = useState(false);

  const add = useCallback((slug: string, size: string) => {
    setLines((current) => addLine(current, slug, size));
    setOpen(true);
  }, []);

  const setQty = useCallback((slug: string, size: string, qty: number) => {
    setLines((current) => setLineQty(current, slug, size, qty));
  }, []);

  const value = useMemo<CartValue>(
    () => ({
      lines,
      count: cartCount(lines),
      total: cartTotal(lines, (slug) => getProduct(slug)?.price),
      open,
      setOpen,
      add,
      setQty,
    }),
    [lines, open, add, setQty],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartValue {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used inside CartProvider");
  return value;
}
