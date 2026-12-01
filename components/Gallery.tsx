"use client";
import { useEffect, useState } from "react";
import { useColorScope } from "./ColorScope";
import { type Product, photosFor, firstColor } from "@/lib/products";

/** Product photos that always show the colour picked in the options. */
export default function Gallery({ p }: { p: Product }) {
  const scope = useColorScope();
  const color = scope?.color ?? firstColor(p);
  const shown = photosFor(p, color) ?? photosFor(p, firstColor(p)) ?? p.gallery;
  const alt = `${p.name} של ALMA · ${color}`;
  const [i, setI] = useState(0);
  useEffect(() => setI(0), [color]);
  const k0 = Math.min(i, shown.length - 1);
  return (
    <div className={p.fit === "contain" ? "gal contain" : "gal"}>
      <div className="gal-main">
        <img src={shown[k0]} alt={`${alt} · תמונה ${k0 + 1}`} />
        {p.badge && <span className="badge">{p.badge}</span>}
        {shown.length > 1 && (
          <>
            <button className="gal-nav" style={{ right: 12 }} onClick={() => setI((k0 - 1 + shown.length) % shown.length)} aria-label="התמונה הקודמת">→</button>
            <button className="gal-nav" style={{ left: 12 }} onClick={() => setI((k0 + 1) % shown.length)} aria-label="התמונה הבאה">←</button>
          </>
        )}
      </div>
      <div className="gal-thumbs">
        {shown.map((src, k) => (
          <button key={src} aria-pressed={k === k0} aria-label={`תמונה ${k + 1}`} onClick={() => setI(k)}>
            <img src={src} alt="" loading="lazy" />
          </button>
        ))}
      </div>
    </div>
  );
}
