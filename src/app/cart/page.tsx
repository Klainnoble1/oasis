"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { useCart } from "@/components/CartProvider";
import StoreFooter from "@/components/StoreFooter";
import { formatPrice } from "@/lib/catalog";

type Quote = {
  items: {
    slug: string;
    title: string;
    author: string;
    price: number;
    quantity: number;
    lineTotal: number;
  }[];
  subtotal: number;
  shipping: number;
  total: number;
};

export default function CartPage() {
  const { items, updateItem, removeItem } = useCart();
  const [quote, setQuote] = useState<Quote | null>(null);
  const [message, setMessage] = useState("");
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    if (window.location.search.includes("checkout=cancelled")) {
      queueMicrotask(() => {
        setMessage("Checkout was cancelled. Your cart is still here.");
      });
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/cart/quote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items }),
    })
      .then((response) => response.json())
      .then((result: Quote) => {
        if (!cancelled) setQuote(result);
      });
    return () => {
      cancelled = true;
    };
  }, [items]);

  async function startCheckout(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setProcessing(true);
    setMessage("");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        customer: {
          name: form.get("name"),
          email: form.get("email"),
          address: form.get("address"),
        },
        items,
      }),
    });
    const result = (await response.json()) as {
      url?: string;
      error?: string;
    };
    if (result.url) {
      window.location.href = result.url;
    } else {
      setMessage(result.error ?? "Stripe checkout could not be started.");
      setProcessing(false);
    }
  }

  return (
    <>
      <Navbar />
      <main className="container cart-page">
        <header className="page-header">
          <p className="section-kicker">Your selection</p>
          <h1>Shopping cart.</h1>
        </header>
        {!quote?.items.length ? (
          <section className="empty-cart">
            <p>Your cart is empty.</p>
            <Link href="/books" className="primary-button">
              Browse the catalog
            </Link>
          </section>
        ) : (
          <div className="cart-layout">
            <section className="cart-items">
              {quote.items.map((item) => (
                <article className="cart-item" key={item.slug}>
                  <div>
                    <h2>{item.title}</h2>
                    <p>{item.author}</p>
                    <button type="button" onClick={() => removeItem(item.slug)}>
                      Remove
                    </button>
                  </div>
                  <div className="cart-item-price">
                    <label>
                      <span className="sr-only">Quantity for {item.title}</span>
                      <select
                        value={item.quantity}
                        onChange={(event) =>
                          updateItem(item.slug, Number(event.target.value))
                        }
                      >
                        {[1, 2, 3, 4, 5].map((quantity) => (
                          <option value={quantity} key={quantity}>
                            {quantity}
                          </option>
                        ))}
                      </select>
                    </label>
                    <strong>{formatPrice(item.lineTotal)}</strong>
                  </div>
                </article>
              ))}
            </section>
            <aside className="checkout-card">
              <h2>Order summary</h2>
              <div><span>Subtotal</span><span>{formatPrice(quote.subtotal)}</span></div>
              <div><span>Shipping</span><span>{quote.shipping ? formatPrice(quote.shipping) : "Free"}</span></div>
              <div className="checkout-total"><span>Total</span><strong>{formatPrice(quote.total)}</strong></div>
              <form onSubmit={startCheckout}>
                <input name="name" placeholder="Full name" required />
                <input name="email" type="email" placeholder="Email address" required />
                <textarea name="address" placeholder="Delivery address" required />
                <button className="primary-button" type="submit" disabled={processing}>
                  {processing ? "Opening Stripe..." : "Pay with Stripe"}
                </button>
              </form>
              {message && <p className="checkout-message">{message}</p>}
            </aside>
          </div>
        )}
      </main>
      <StoreFooter />
    </>
  );
}
