import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { importAmazonBook } from "@/lib/amazon-books";
import { createSupabaseAdmin } from "@/lib/supabase";

function text(form: FormData, key: string) {
  return String(form.get(key) ?? "").trim();
}

function boolean(form: FormData, key: string) {
  return form.get(key) === "true" || form.get(key) === "on";
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const form = await request.formData();
  const amazonUrl = text(form, "amazonUrl");
  const category = text(form, "category") || "Fiction";
  if (!/^https:\/\/(?:www\.)?amazon\./i.test(amazonUrl)) {
    return NextResponse.json(
      { error: "Enter a valid Amazon product URL." },
      { status: 400 },
    );
  }

  try {
    const book = await importAmazonBook(amazonUrl, category);
    const { error } = await createSupabaseAdmin().from("books").upsert({
      slug: book.slug,
      title: book.title,
      author: book.author,
      price: book.price,
      cover: book.cover,
      eyebrow: book.eyebrow,
      cover_title: book.coverTitle,
      cover_image_url: book.coverImageUrl,
      category: book.category,
      description: book.description,
      format: book.format,
      pages: book.pages,
      published: book.published,
      featured: boolean(form, "featured"),
      new_arrival: boolean(form, "newArrival"),
      updated_at: new Date().toISOString(),
    });
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 503 });
    }
    return NextResponse.json({
      book,
      message: `Imported ${book.title}.`,
    });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Unable to import that Amazon book.",
      },
      { status: 503 },
    );
  }
}
