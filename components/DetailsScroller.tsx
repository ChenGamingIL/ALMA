"use client";
import { useRef } from "react";

const items = [
  ["/img/d-embroidery.jpg", "רקמה צפופה", "רקמת //♥ מקרוב"],
  ["/img/d-fabric.jpg", "כותנה כבדה", "בד כותנה שחור"],
  ["/img/d-label.jpg", "תווית צוואר רקומה", "תווית צוואר ALMA"],
  ["/img/d-tag.jpg", "טאג Two lines. One heart.", "טאג תלייה שחור"],
  ["/img/d-string.jpg", "רקמה בשרוול", "שרוך הודי ורקמה בשרוול"],
];

export default function DetailsScroller() {
  const ref = useRef<HTMLDivElement>(null);
  const go = (d: number) => {
    const el = ref.current;
    if (!el) return;
    const w = (el.firstElementChild as HTMLElement).getBoundingClientRect().width + 14;
    el.scrollBy({ left: d * w, behavior: "smooth" });
  };
  return (
    <>
      <div className="head">
        <h2>הפרטים הקטנים</h2>
        <div className="arrows">
          <button onClick={() => go(-1)} aria-label="הבא">→</button>
          <button onClick={() => go(1)} aria-label="הקודם">←</button>
        </div>
      </div>
      <div className="scroller" ref={ref} tabIndex={0}
        onKeyDown={(e) => { if (e.key === "ArrowLeft") go(-1); if (e.key === "ArrowRight") go(1); }}>
        {items.map(([src, cap, alt]) => (
          <figure key={src}><img src={src} alt={alt} loading="lazy" /><figcaption>{cap}</figcaption></figure>
        ))}
      </div>
    </>
  );
}
