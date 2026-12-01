import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { products, getProduct } from "@/lib/products";
import { Options } from "@/components/ProductCard";
import ProductCard from "@/components/ProductCard";
import Gallery from "@/components/Gallery";
import ColorScope from "@/components/ColorScope";

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const p = getProduct((await params).id);
  return p ? { title: `${p.name} · ALMA`, description: p.short, openGraph: { images: [p.image] } } : {};
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const p = getProduct((await params).id);
  if (!p) notFound();
  const more = products.filter((x) => x.id !== p.id && x.id !== "couple-set");
  return (
    <div className="pdl"><div className="page">
      <div className="crumbs"><Link href="/">בית</Link> / <Link href="/#shop">קולקציה</Link> / {p.name}</div>
      <ColorScope initial={p.colors[0].name}><div className="pd">
        <Gallery images={p.gallery} alt={`${p.name} של ALMA`} badge={p.badge} contain={p.fit === "contain"} byColor={p.colorGallery} photoColor={p.colors[0].name} />
        <div style={{ display: "grid", gap: 16 }}>
          <span className="eyebrow">{p.badge === "DROP 02" ? "DROP 02 · PRE-ORDER" : "ALMA ESSENTIALS"}{p.compareAt && p.compareAt > p.price ? ` · מחיר השקה` : ""}</span>
          <h1>{p.name}</h1>
          <div className="row" style={{ justifyContent: "flex-start", gap: 14 }}>
            <span className="price" style={{ fontSize: 28 }}>₪{p.price}</span>
            {p.compareAt && <span className="small" style={{ textDecoration: "line-through" }}>₪{p.compareAt}</span>}
          </div>
          <p style={{ margin: 0, fontSize: 17 }}>{p.description}</p>
          <hr className="rule" />
          <Options p={p} big />
          <div className="trust">
            <div><svg viewBox="0 0 36 36"><path d="M3 9h18v15H3z M21 14h7l5 5v5h-12z"/><circle cx="9" cy="27" r="3"/><circle cx="27" cy="27" r="3"/></svg>משלוח מהיר לכל הארץ</div>
            <div><svg viewBox="0 0 36 36"><path d="M18 3l12 5v9c0 8-5 13-12 16C11 30 6 25 6 17V8z M12 18l4 4 8-8"/></svg>קנייה בטוחה</div>
            <div><svg viewBox="0 0 36 36"><path d="M8 14a11 11 0 0 1 20-4 M28 4v6h-6 M28 22a11 11 0 0 1-20 4 M8 32v-6h6"/></svg>החלפה תוך 14 יום</div>
          </div>
          <ul className="specs">{p.specs.map((s) => <li key={s}>{s}</li>)}</ul>
          <p className="small" style={{ margin: 0 }}>משלוח 3–5 ימי עסקים · חינם מעל ₪299 · החלפה תוך 14 יום. הגזרה אוברסייז: בין מידות? קחו את הקטנה.</p>
        </div>
      </div></ColorScope>
      <div className="band" style={{ paddingBottom: 0 }}>
        <h2 style={{ marginBottom: 24 }}>עוד מהקולקציה</h2>
        <div className="grid">{more.map((x) => <ProductCard key={x.id} p={x} />)}</div>
      </div>
    </div></div>
  );
}
