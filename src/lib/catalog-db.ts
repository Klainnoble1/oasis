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

export async function getCatalogBooks() {
  const { data, error } = await createSupabaseAdmin()
    .from("books")
    .select("*")
    .order("created_at");

  return error ? books : (data as BookRow[]).map(mapBook);
}

export async function getCatalogBook(slug: string) {
  const { data, error } = await createSupabaseAdmin()
    .from("books")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  return error || !data ? getBook(slug) : mapBook(data as BookRow);
}
