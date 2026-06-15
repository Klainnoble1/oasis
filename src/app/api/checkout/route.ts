import { NextResponse } from "next/server";
import Stripe from "stripe";
import { calculateTotals, quoteCart, type CartInput } from "@/lib/commerce";

type CheckoutRequest = {
  customer?: {
    name?: string;
    email?: string;
    address?: string;
  };
  items?: CartInput[];
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getOrigin(request: Request) {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (configuredUrl) return configuredUrl.replace(/\/$/, "");
  return new URL(request.url).origin;
}

function createStripeClient() {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    throw new Error("STRIPE_SECRET_KEY is not configured.");
  }
  return new Stripe(secretKey);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as CheckoutRequest;
    const customer = body.customer;
    if (
      !customer?.name?.trim() ||
      !customer.address?.trim() ||
      !customer.email ||
      !emailPattern.test(customer.email)
    ) {
      return NextResponse.json(
        { error: "Complete your delivery details before checkout." },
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

    const totals = calculateTotals(items);
    const orderId = `OAS-${Date.now().toString(36).toUpperCase()}`;
    const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = items.map(
      (item) => ({
        price_data: {
          currency: "usd",
          product_data: {
            name: item.title,
            description: item.author,
            metadata: { slug: item.slug },
          },
          unit_amount: Math.round(item.price * 100),
        },
        quantity: item.quantity,
      }),
    );

    if (totals.shipping > 0) {
      lineItems.push({
        price_data: {
          currency: "usd",
          product_data: { name: "Shipping" },
          unit_amount: Math.round(totals.shipping * 100),
        },
        quantity: 1,
      });
    }

    const origin = getOrigin(request);
    const stripe = createStripeClient();
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: lineItems,
      customer_email: customer.email.trim().toLowerCase(),
      success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/cart?checkout=cancelled`,
      metadata: {
        orderId,
        customerName: customer.name.trim(),
        deliveryAddress: customer.address.trim().slice(0, 500),
      },
      payment_intent_data: {
        metadata: {
          orderId,
          customerName: customer.name.trim(),
          customerEmail: customer.email.trim().toLowerCase(),
        },
      },
    });

    return NextResponse.json({ orderId, url: session.url });
  } catch (error) {
    const message =
      error instanceof Error && error.message.includes("STRIPE_SECRET_KEY")
        ? error.message
        : "Stripe checkout could not be started.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
