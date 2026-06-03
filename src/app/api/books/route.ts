import { NextRequest, NextResponse } from "next/server";
import { getCatalogBooks } from "@/lib/catalog-db";

export async function GET(request: NextRequest) {
  const books = await getCatalogBooks();
  const search = request.nextUrl.searchParams.get("search")?.toLowerCase();
  const category = request.nextUrl.searchParams.get("category")?.toLowerCase();
  const results = books.filter((book) => {
    const matchesSearch =
      !search ||
      book.title.toLowerCase().includes(search) ||
      book.author.toLowerCase().includes(search);
    const matchesCategory =
      !category || book.category.toLowerCase() === category;
    return matchesSearch && matchesCategory;
  });

  return NextResponse.json({ books: results, count: results.length });
}
