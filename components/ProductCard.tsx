"use client";
import Link from "next/link";
import { useState } from "react";
import { type Product, imageFor, firstColor } from "@/lib/products";
import { useCart } from "./CartProvider";
import { useColorScope } from "./ColorScope";

export function Options({ p, big, color: cardColor, setColor: setCardColor }: {
  p: Product; big?: boolean; color?: string; setColor?: (c: string) => void;
}) {
  const { add } = useCart();
  const scope = useColorScope();
  const [own, setOwn] = useState(firstColor(p));
  const color = big && scope ? scope.color : cardColor ?? own;
  const setColor = big && scope ? scope.setColor : setCardColor ?? setOwn;
  const [size, setSize] = useState(p.sizes[Math.min(1, p.sizes.length - 1)]);
  return (
    <>
      <div className="opts" aria-label="צבע">
        {p.colors.map((c) => (
          <button key={c.name} className="sw" aria-pressed={color === c.name} aria-label={c.name} title={c.name}
            style={{ background: c.hex }} onClick={() => {
              setColor(c.name);
              // on a product page, bring the photos into view so the change is seen
              const g = big ? document.querySelector(".gal-main") : null;
              if (g && g.getBoundingClientRect().bottom < 80) g.scrollIntoView({ behavior: "smooth", block: "start" });
            }} />
        ))}
        <span className="small" style={{ alignSelf: "center", marginInlineStart: 6 }}>{color}</span>
      </div>
      <div className="opts" aria-label="מידה">
        {p.sizes.map((s) => (
          <button key={s} aria-pressed={size === s} onClick={() => setSize(s)}>{s}</button>
        ))}
      </div>
      <button className="btn pri" style={big ? { width: "100%" } : undefined} onClick={() => add({ id: p.id, color, size })}>
        הוספה לסל
      </button>
    </>
  );
}

export default function ProductCard({ p }: { p: Product }) {
  const [color, setColor] = useState(firstColor(p));
  const img = imageFor(p, color);
  return (
    <article className="card">
      <Link href={`/product/${p.id}`} className={p.fit === "contain" ? "ph contain" : "ph"} aria-label={p.name}>
        <img src={img} alt={`${p.name} של ALMA · ${color}`} loading="lazy" />
        {p.hover && color === p.photoColor && <img className="alt" src={p.hover} alt="" loading="lazy" />}
        {p.badge && <span className="badge">{p.badge}</span>}
      </Link>
      <div className="info">
        <div className="row">
          <h3><Link href={`/product/${p.id}`} style={{ color: "inherit", textDecoration: "none" }}>{p.name}</Link></h3>
          <span className="price">{p.compareAt && <s className="was">₪{p.compareAt}</s>}₪{p.price}</span>
        </div>
        <div className="small">{p.short}</div>
        <Options p={p} color={color} setColor={setColor} />
      </div>
    </article>
  );
}
