import { describe, expect, it } from "vitest";

import { addLine, cartCount, cartTotal, setLineQty } from "@/lib/cart";

const prices: Record<string, number> = { tee: 12990, hoodie: 28990 };
const priceOf = (slug: string) => prices[slug];

describe("sacola", () => {
  it("junta a mesma peça no mesmo tamanho e separa tamanhos diferentes", () => {
    let lines = addLine([], "tee", "M");
    lines = addLine(lines, "tee", "M");
    lines = addLine(lines, "tee", "G");
    expect(lines).toEqual([
      { slug: "tee", size: "M", qty: 2 },
      { slug: "tee", size: "G", qty: 1 },
    ]);
    expect(cartCount(lines)).toBe(3);
  });

  it("soma o total pelo preço e quantidade de cada peça", () => {
    const lines = addLine(addLine(addLine([], "tee", "M", 2), "hoodie", "G"), "tee", "G");
    expect(cartTotal(lines, priceOf)).toBe(12990 * 3 + 28990);
  });

  it("remove a peça quando a quantidade chega a zero", () => {
    const lines = setLineQty(addLine([], "tee", "M"), "tee", "M", 0);
    expect(lines).toEqual([]);
    expect(cartTotal(lines, priceOf)).toBe(0);
  });
});
