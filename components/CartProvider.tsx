"use client";
import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { getProduct } from "@/lib/products";
import { FREE_SHIPPING_FROM, SHIPPING_PRICE } from "@/lib/config";

export type CartItem = { id: string; color: string; size: string; qty: number };
type Ctx = {
  items: CartItem[];
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (i: Omit<CartItem, "qty">) => void;
  setQty: (index: number, qty: number) => void;
  clear: () => void;
  count: number;
  subtotal: number;
  shipping: number;
  total: number;
  toast: (t: string) => void;
};
const CartCtx = createContext<Ctx | null>(null);
const KEY = "alma-cart-v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    try { setItems(JSON.parse(localStorage.getItem(KEY) || "[]")); } catch {}
  }, []);
  const persist = (next: CartItem[]) => {
    setItems(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
  };
  const toast = useCallback((t: string) => {
    setMsg(t);
    window.setTimeout(() => setMsg(""), 1800);
  }, []);

  const add: Ctx["add"] = (i) => {
    const k = items.findIndex((x) => x.id === i.id && x.color === i.color && x.size === i.size);
    const next = [...items];
    if (k >= 0) next[k] = { ...next[k], qty: Math.min(20, next[k].qty + 1) };
    else next.push({ ...i, qty: 1 });
    persist(next);
    toast(`נוסף לסל: ${getProduct(i.id)?.name ?? ""}`);
  };
  const setQty = (index: number, qty: number) =>
    persist(qty <= 0 ? items.filter((_, i) => i !== index) : items.map((x, i) => (i === index ? { ...x, qty: Math.min(20, qty) } : x)));
  const clear = () => persist([]);

  const subtotal = items.reduce((a, i) => a + (getProduct(i.id)?.price ?? 0) * i.qty, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_PRICE;
  const count = items.reduce((a, i) => a + i.qty, 0);

  return (
    <CartCtx.Provider value={{ items, open, setOpen, add, setQty, clear, count, subtotal, shipping, total: subtotal + shipping, toast }}>
      {children}
      <div className={`toast${msg ? " show" : ""}`} role="status">{msg}</div>
    </CartCtx.Provider>
  );
}
export const useCart = () => {
  const c = useContext(CartCtx);
  if (!c) throw new Error("useCart outside CartProvider");
  return c;
};
