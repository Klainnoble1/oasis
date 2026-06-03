import { NextResponse } from "next/server";
import { calculateTotals, quoteCart, type CartInput } from "@/lib/commerce";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { items?: CartInput[] };
    const items = await quoteCart(body.items ?? []);
    return NextResponse.json({ items, ...calculateTotals(items) });
  } catch {
    return NextResponse.json(
      { error: "The cart contains an invalid item." },
      { status: 400 },
    );
  }
}
