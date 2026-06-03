"use client";

import { useState } from "react";
import { useCart } from "@/components/CartProvider";

export default function AddToCartButton({ slug }: { slug: string }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  return (
    <button
      className="primary-button"
      type="button"
      onClick={() => {
        addItem(slug);
        setAdded(true);
      }}
    >
      {added ? "Added to cart" : "Add to cart"}
    </button>
  );
}
