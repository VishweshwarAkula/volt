import { createContext, useContext, useMemo, useState } from "react";

export type CartItem = {
  id: string;
  name: string;
  price: number; // in INR
  size?: string | null;
  color?: string | null;
  image?: string | null;
  qty: number;
};

type CartContextType = {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "qty"> & { qty?: number }) => void;
  removeItem: (id: string, size?: string | null, color?: string | null) => void;
  clear: () => void;
  total: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const keyOf = (id: string, size?: string | null, color?: string | null) =>
    `${id}|${size ?? ""}|${color ?? ""}`;

  const addItem: CartContextType["addItem"] = (item) => {
    setItems((prev) => {
      // merge by id + size + color
      const key = keyOf(item.id, item.size, item.color);
      const idx = prev.findIndex((p) => keyOf(p.id, p.size, p.color) === key);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + (item.qty ?? 1) };
        return next;
      }
      return [...prev, { ...item, qty: item.qty ?? 1 } as CartItem];
    });
    setIsOpen(true);
  };

  const removeItem = (id: string, size?: string | null, color?: string | null) =>
    setItems((prev) => prev.filter((p) => keyOf(p.id, p.size, p.color) !== keyOf(id, size, color)));
  const clear = () => setItems([]);

  const total = useMemo(() => items.reduce((sum, it) => sum + it.price * it.qty, 0), [items]);

  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);
  const toggleCart = () => setIsOpen((v) => !v);

  const value: CartContextType = {
    items,
    addItem,
    removeItem,
    clear,
    total,
    isOpen,
    openCart,
    closeCart,
    toggleCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
