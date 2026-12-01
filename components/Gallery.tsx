"use client";
import { useState } from "react";

export default function Gallery({ images, alt, badge, contain }: { images: string[]; alt: string; badge?: string; contain?: boolean }) {
  const [i, setI] = useState(0);
  return (
    <div className={contain ? "gal contain" : "gal"}>
      <div className="gal-main">
        <img src={images[i]} alt={`${alt} · תמונה ${i + 1}`} />
        {badge && <span className="badge">{badge}</span>}
        {images.length > 1 && (
          <>
            <button className="gal-nav" style={{ right: 12 }} onClick={() => setI((i - 1 + images.length) % images.length)} aria-label="התמונה הקודמת">→</button>
            <button className="gal-nav" style={{ left: 12 }} onClick={() => setI((i + 1) % images.length)} aria-label="התמונה הבאה">←</button>
          </>
        )}
      </div>
      <div className="gal-thumbs">
        {images.map((src, k) => (
          <button key={src} aria-pressed={k === i} aria-label={`תמונה ${k + 1}`} onClick={() => setI(k)}>
            <img src={src} alt="" loading="lazy" />
          </button>
        ))}
      </div>
    </div>
  );
}
