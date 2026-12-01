"use client";
import Link from "next/link";
import { useEffect } from "react";
import { useCart } from "./CartProvider";
import { getProduct } from "@/lib/products";
import { FREE_SHIPPING_FROM } from "@/lib/config";
import { Mark } from "./Mark";

export default function CartDrawer() {
  const { items, open, setOpen, setQty, subtotal, shipping, total } = useCart();
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [setOpen]);
  return (
    <>
      {open && <div className="drawer-bg" onClick={() => setOpen(false)} />}
      <aside className={`drawer${open ? " open" : ""}`} aria-label="סל קניות" aria-hidden={!open}>
        <div className="row">
          <h2 style={{ fontSize: 30 }}>הסל שלך</h2>
          <button className="ic" onClick={() => setOpen(false)} aria-label="סגירה">
            <svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>
        {items.length === 0 ? (
          <div className="empty">
            <Mark />
            <h3 style={{ fontSize: 24 }}>הסל שלך ריק</h3>
            <Link className="btn pri" href="/#shop" onClick={() => setOpen(false)}>חזרה לחנות</Link>
          </div>
        ) : (
          <>
            <div className="items">
              {items.map((i, k) => {
                const p = getProduct(i.id);
                if (!p) return null;
                return (
                  <div className="it" key={k}>
                    <img src={p.image} alt="" />
                    <div>
                      <b>{p.name}</b>
                      <div className="small">{i.color} · {i.size}</div>
                      <div className="qty" style={{ marginTop: 6 }}>
                        <button onClick={() => setQty(k, i.qty + 1)} aria-label="עוד אחד">+</button>
                        <span>{i.qty}</span>
                        <button onClick={() => setQty(k, i.qty - 1)} aria-label="אחד פחות">−</button>
                      </div>
                    </div>
                    <span className="price" style={{ fontSize: 17 }}>₪{p.price * i.qty}</span>
                  </div>
                );
              })}
            </div>
            <div className="row small"><span>משלוח</span><span>{shipping ? `₪${shipping}` : "חינם"}</span></div>
            {shipping > 0 && <p className="small" style={{ margin: 0 }}>עוד ₪{FREE_SHIPPING_FROM - subtotal} למשלוח חינם</p>}
            <div className="row"><b>סה&quot;כ</b><span className="price">₪{total}</span></div>
            <Link className="btn pri" href="/checkout" onClick={() => setOpen(false)}>לתשלום</Link>
          </>
        )}
      </aside>
    </>
  );
}
