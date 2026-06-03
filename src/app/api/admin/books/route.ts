import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { getCatalogBooks } from "@/lib/catalog-db";
import { createSupabaseAdmin } from "@/lib/supabase";

const allowedImageTypes = new Set(["image/jpeg", "image/png", "image/webp"]);

function text(form: FormData, key: string) {
  return String(form.get(key) ?? "").trim();
}

function boolean(form: FormData, key: string) {
  return form.get(key) === "true" || form.get(key) === "on";
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  return NextResponse.json({ books: await getCatalogBooks() });
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const form = await request.formData();
  const title = text(form, "title");
  const slug = slugify(text(form, "slug") || title);
  const price = Number(text(form, "price"));
  const pages = Number(text(form, "pages"));
  if (
    !slug ||
    !title ||
    !text(form, "author") ||
    !Number.isFinite(price) ||
    !Number.isInteger(pages)
  ) {
    return NextResponse.json(
      { error: "Complete all required catalog fields." },
      { status: 400 },
    );
  }

  const supabase = createSupabaseAdmin();
  let coverImageUrl: string | null = null;
  const image = form.get("image");
  if (image instanceof File && image.size > 0) {
    if (!allowedImageTypes.has(image.type) || image.size > 5 * 1024 * 1024) {
      return NextResponse.json(
        { error: "Cover image must be JPG, PNG, or WebP and no larger than 5MB." },
        { status: 400 },
      );
    }
    const extension = image.name.split(".").pop()?.toLowerCase() || "jpg";
    const path = `${slug}-${Date.now()}.${extension}`;
    const { error: uploadError } = await supabase.storage
      .from("book-covers")
      .upload(path, image, { contentType: image.type });
    if (uploadError) {
      return NextResponse.json({ error: uploadError.message }, { status: 503 });
    }
    coverImageUrl = supabase.storage.from("book-covers").getPublicUrl(path)
      .data.publicUrl;
  }

  const { error } = await supabase.from("books").upsert({
    slug,
    title,
    author: text(form, "author"),
    price,
    cover: text(form, "cover") || "cover-sand",
    eyebrow: text(form, "eyebrow") || "Oasis catalog",
    cover_title: text(form, "coverTitle") || title.toUpperCase(),
    cover_image_url: coverImageUrl,
    category: text(form, "category"),
    description: text(form, "description"),
    format: text(form, "format"),
    pages,
    published: text(form, "published"),
    featured: boolean(form, "featured"),
    new_arrival: boolean(form, "newArrival"),
    updated_at: new Date().toISOString(),
  });
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 503 });
  }
  return NextResponse.json({ message: "Book saved.", slug }, { status: 201 });
}
