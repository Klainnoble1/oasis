"use client";

import { useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { useCart } from "@/components/CartProvider";
import StoreFooter from "@/components/StoreFooter";

export default function CheckoutSuccessPage() {
  const { clearCart } = useCart();

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <>
      <Navbar />
      <main className="container cart-page">
        <header className="page-header">
          <p className="section-kicker">Payment complete</p>
          <h1>Thank you.</h1>
          <p>
            Your Stripe payment was completed. We will prepare your books for
            delivery using the details submitted at checkout.
          </p>
        </header>
        <Link href="/books" className="primary-button">
          Continue browsing
        </Link>
      </main>
      <StoreFooter />
    </>
  );
}
