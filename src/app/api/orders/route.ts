import { NextResponse } from "next/server";
import { calculateTotals, quoteCart, type CartInput } from "@/lib/commerce";
import { createSupabaseAdmin } from "@/lib/supabase";

type OrderRequest = {
  customer?: {
    name?: string;
    email?: string;
    address?: string;
  };
  items?: CartInput[];
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as OrderRequest;
    const customer = body.customer;
    if (
      !customer?.name?.trim() ||
      !customer.address?.trim() ||
      !customer.email ||
      !emailPattern.test(customer.email)
    ) {
      return NextResponse.json(
        { error: "Complete your delivery details before placing the order." },
        { status: 400 },
      );
    }

    const items = await quoteCart(body.items ?? []);
    if (!items.length) {
      return NextResponse.json(
        { error: "Your cart is empty." },
        { status: 400 },
      );
    }

    const order = {
      id: `OAS-${Date.now().toString(36).toUpperCase()}`,
      customer: {
        name: customer.name.trim(),
        email: customer.email.trim().toLowerCase(),
        address: customer.address.trim(),
      },
      items,
      ...calculateTotals(items),
      status: "received",
      createdAt: new Date().toISOString(),
    };
    const supabase = createSupabaseAdmin();
    const { error: orderError } = await supabase.from("orders").insert({
      id: order.id,
      customer_name: order.customer.name,
      customer_email: order.customer.email,
      delivery_address: order.customer.address,
      subtotal: order.subtotal,
      shipping: order.shipping,
      total: order.total,
      status: order.status,
      created_at: order.createdAt,
    });
    if (orderError) throw orderError;

    const { error: itemError } = await supabase.from("order_items").insert(
      order.items.map((item) => ({
        order_id: order.id,
        book_slug: item.slug,
        title: item.title,
        author: item.author,
        unit_price: item.price,
        quantity: item.quantity,
        line_total: item.lineTotal,
      })),
    );
    if (itemError) {
      await supabase.from("orders").delete().eq("id", order.id);
      throw itemError;
    }
    return NextResponse.json({ order }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "The order could not be submitted." },
      { status: 400 },
    );
  }
}
