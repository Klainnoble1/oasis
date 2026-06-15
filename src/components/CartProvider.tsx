"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type CartItem = {
  slug: string;
  quantity: number;
};

type CartContextValue = {
  items: CartItem[];
  count: number;
  addItem: (slug: string) => void;
  updateItem: (slug: string, quantity: number) => void;
  removeItem: (slug: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem("oasis-cart");
    queueMicrotask(() => {
      if (stored) setItems(JSON.parse(stored) as CartItem[]);
      setHydrated(true);
    });
  }, []);

  useEffect(() => {
    if (hydrated) {
      window.localStorage.setItem("oasis-cart", JSON.stringify(items));
    }
  }, [hydrated, items]);

  const addItem = useCallback(
    (slug: string) =>
      setItems((current) => {
        const existing = current.find((item) => item.slug === slug);
        return existing
          ? current.map((item) =>
              item.slug === slug
                ? { ...item, quantity: Math.min(10, item.quantity + 1) }
                : item,
            )
          : [...current, { slug, quantity: 1 }];
      }),
    [],
  );

  const updateItem = useCallback(
    (slug: string, quantity: number) =>
      setItems((current) =>
        quantity < 1
          ? current.filter((item) => item.slug !== slug)
          : current.map((item) =>
              item.slug === slug
                ? { ...item, quantity: Math.min(10, quantity) }
                : item,
            ),
      ),
    [],
  );

  const removeItem = useCallback(
    (slug: string) =>
      setItems((current) => current.filter((item) => item.slug !== slug)),
    [],
  );

  const clearCart = useCallback(() => setItems([]), []);

  const value = useMemo(
    () => ({
      items,
      count: items.reduce((total, item) => total + item.quantity, 0),
      addItem,
      updateItem,
      removeItem,
      clearCart,
    }),
    [addItem, clearCart, items, removeItem, updateItem],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}
