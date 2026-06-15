import { books, getBook, type Book } from "@/lib/catalog";
import { createSupabaseAdmin } from "@/lib/supabase";

type BookRow = {
  slug: string;
  title: string;
  author: string;
  price: number;
  cover: string;
  eyebrow: string;
  cover_title: string;
  category: string;
  description: string;
  format: string;
  pages: number;
  published: string;
  cover_image_url: string | null;
  featured: boolean;
  new_arrival: boolean;
};

function mapBook(row: BookRow): Book {
  return {
    slug: row.slug,
    title: row.title,
    author: row.author,
    price: Number(row.price),
    cover: row.cover,
    eyebrow: row.eyebrow,
    coverTitle: row.cover_title,
    category: row.category,
    description: row.description,
    format: row.format,
    pages: row.pages,
    published: row.published,
    coverImageUrl: row.cover_image_url ?? undefined,
    featured: row.featured,
    newArrival: row.new_arrival,
  };
}

function mergeCatalogRows(rows: BookRow[]) {
  const merged = new Map<string, Book>();
  books.forEach((book) => merged.set(book.slug, book));
  rows.map(mapBook).forEach((book) => merged.set(book.slug, book));
  return Array.from(merged.values());
}

async function withCatalogFallback<T>(
  query: PromiseLike<{ data: T | null; error: unknown }>,
  timeoutMs: number,
) {
  const timeout = new Promise<never>((_, reject) => {
    setTimeout(() => reject(new Error("Catalog database request timed out.")), timeoutMs);
  });
  return Promise.race([query, timeout]);
}

export async function getCatalogBooks({ timeoutMs = 700 } = {}) {
  try {
    const { data, error } = await withCatalogFallback(
      createSupabaseAdmin().from("books").select("*").order("created_at"),
      timeoutMs,
    );
    return error || !data ? books : mergeCatalogRows(data as BookRow[]);
  } catch {
    return books;
  }
}

export async function getCatalogBook(slug: string, { timeoutMs = 700 } = {}) {
  try {
    const { data, error } = await withCatalogFallback(
      createSupabaseAdmin().from("books").select("*").eq("slug", slug).maybeSingle(),
      timeoutMs,
    );
    return error || !data ? getBook(slug) : mapBook(data as BookRow);
  } catch {
    return getBook(slug);
  }
}
