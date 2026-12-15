export type CartLine = { slug: string; size: string; qty: number };

const same = (line: CartLine, slug: string, size: string) =>
  line.slug === slug && line.size === size;

/** Adds a product in a size; the same product and size stacks on one line. */
export function addLine(lines: CartLine[], slug: string, size: string, qty = 1): CartLine[] {
  if (qty <= 0) return lines;
  if (lines.some((line) => same(line, slug, size))) {
    return lines.map((line) => (same(line, slug, size) ? { ...line, qty: line.qty + qty } : line));
  }
  return [...lines, { slug, size, qty }];
}

/** Sets a line's quantity; zero or less removes the line. */
export function setLineQty(lines: CartLine[], slug: string, size: string, qty: number): CartLine[] {
  if (qty <= 0) return lines.filter((line) => !same(line, slug, size));
  return lines.map((line) => (same(line, slug, size) ? { ...line, qty } : line));
}

export function cartCount(lines: CartLine[]): number {
  return lines.reduce((sum, line) => sum + line.qty, 0);
}

/** Total in cents; lines whose product no longer exists count as zero. */
export function cartTotal(lines: CartLine[], priceOf: (slug: string) => number | undefined): number {
  return lines.reduce((sum, line) => sum + (priceOf(line.slug) ?? 0) * line.qty, 0);
}
