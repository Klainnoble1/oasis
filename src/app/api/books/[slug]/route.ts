import { NextResponse } from "next/server";
import { getCatalogBook } from "@/lib/catalog-db";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const book = await getCatalogBook(slug);
  return book
    ? NextResponse.json({ book })
    : NextResponse.json({ error: "Book not found" }, { status: 404 });
}
