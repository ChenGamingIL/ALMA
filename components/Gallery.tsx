"use client";
import { useEffect, useState } from "react";
import { useColorScope } from "./ColorScope";

export default function Gallery({ images, alt, badge, contain, byColor, photoColor }: {
  images: string[]; alt: string; badge?: string; contain?: boolean;
  /** photos per colour name */
  byColor?: Record<string, string[]>;
  /** the colour the default photos show */
  photoColor?: string;
}) {
  const scope = useColorScope();
  const color = scope?.color;
  const own = color && byColor?.[color];
  const shown = own || images;
  const missing = !!color && !own && color !== photoColor;
  const [i, setI] = useState(0);
  useEffect(() => setI(0), [color]);
  const k0 = Math.min(i, shown.length - 1);
  return (
    <div className={contain ? "gal contain" : "gal"}>
      <div className="gal-main">
        <img src={shown[k0]} alt={`${alt} · תמונה ${k0 + 1}`} />
        {badge && <span className="badge">{badge}</span>}
        {missing && <span className="gal-note">התמונות של {color} יעלו בקרוב · בתמונה: {photoColor}</span>}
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
