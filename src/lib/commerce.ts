import { getCatalogBook } from "@/lib/catalog-db";

export type CartInput = {
  slug: string;
  quantity: number;
};

export async function quoteCart(items: CartInput[]) {
  return Promise.all(items.map(async (item) => {
    const book = await getCatalogBook(item.slug);
    if (!book) {
      throw new Error(`Unknown book: ${item.slug}`);
    }
    const quantity = Math.max(1, Math.min(10, Math.floor(item.quantity)));
    return {
      slug: book.slug,
      title: book.title,
      author: book.author,
      price: book.price,
      quantity,
      lineTotal: book.price * quantity,
    };
  }));
}

export function calculateTotals(items: Awaited<ReturnType<typeof quoteCart>>) {
  const subtotal = items.reduce((total, item) => total + item.lineTotal, 0);
  const shipping = subtotal === 0 || subtotal >= 75 ? 0 : 8;
  return {
    subtotal,
    shipping,
    total: subtotal + shipping,
  };
}
