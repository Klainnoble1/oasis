import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { createSupabaseAdmin } from "@/lib/supabase";

function parseCsvLine(line: string) {
  const values: string[] = [];
  let value = "";
  let quoted = false;
  for (const character of line) {
    if (character === '"') quoted = !quoted;
    else if (character === "," && !quoted) {
      values.push(value.trim());
      value = "";
    } else value += character;
  }
  values.push(value.trim());
  return values;
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  const csv = await request.text();
  const [headerLine, ...lines] = csv.split(/\r?\n/).filter(Boolean);
  if (!headerLine) {
    return NextResponse.json({ error: "CSV is empty." }, { status: 400 });
  }
  const headers = parseCsvLine(headerLine);
  const rows = lines.map((line) =>
    Object.fromEntries(
      parseCsvLine(line).map((value, index) => [headers[index], value]),
    ),
  );
  const required = ["slug", "title", "author", "price", "category"];
  if (required.some((column) => !headers.includes(column))) {
    return NextResponse.json(
      { error: `CSV must include: ${required.join(", ")}.` },
      { status: 400 },
    );
  }
  const books = rows.map((row) => ({
    slug: row.slug,
    title: row.title,
    author: row.author,
    price: Number(row.price),
    cover: row.cover || "cover-sand",
    eyebrow: row.eyebrow || "Oasis catalog",
    cover_title: row.coverTitle || row.title.toUpperCase(),
    cover_image_url: row.coverImageUrl || null,
    category: row.category,
    description: row.description || "",
    format: row.format || "Paperback",
    pages: Number(row.pages || 1),
    published: row.published || String(new Date().getFullYear()),
    featured: row.featured === "true",
    new_arrival: row.newArrival === "true",
    updated_at: new Date().toISOString(),
  }));
  const { error } = await createSupabaseAdmin().from("books").upsert(books);
  return error
    ? NextResponse.json({ error: error.message }, { status: 503 })
    : NextResponse.json({ message: `${books.length} books imported.` });
}
