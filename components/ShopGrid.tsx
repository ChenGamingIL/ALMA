"use client";
import { useState } from "react";
import { type Product, type Style, STYLES } from "@/lib/products";
import ProductCard from "./ProductCard";

/** Product grid with style filter chips. */
export default function ShopGrid({ items }: { items: Product[] }) {
  const [style, setStyle] = useState<Style | "all">("all");
  const chips = STYLES.filter((s) => items.some((p) => p.style === s.id));
  const shown = style === "all" ? items : items.filter((p) => p.style === style);
  return (
    <>
      {chips.length > 1 && (
        <div className="filters" role="group" aria-label="סינון לפי סטייל">
          <button aria-pressed={style === "all"} onClick={() => setStyle("all")}>הכל</button>
          {chips.map((s) => (
            <button key={s.id} aria-pressed={style === s.id} onClick={() => setStyle(s.id)}>{s.label}</button>
          ))}
        </div>
      )}
      <div className="grid">{shown.map((p) => <ProductCard key={p.id} p={p} />)}</div>
    </>
  );
}
