import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { products, getProduct } from "@/lib/products";
import { Options } from "@/components/ProductCard";
import ProductCard from "@/components/ProductCard";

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
    <div className="page">
      <div className="crumbs"><Link href="/">בית</Link> / <Link href="/#shop">קולקציה</Link> / {p.name}</div>
      <div className="pd">
        <div className="ph"><img src={p.image} alt={`${p.name} של ALMA`} />{p.badge && <span className="badge">{p.badge}</span>}</div>
        <div style={{ display: "grid", gap: 16 }}>
          <span className="eyebrow">DROP 01 · ALMA</span>
          <h1>{p.name}</h1>
          <div className="row" style={{ justifyContent: "flex-start", gap: 14 }}>
            <span className="price" style={{ fontSize: 28 }}>₪{p.price}</span>
            {p.compareAt && <span className="small" style={{ textDecoration: "line-through" }}>₪{p.compareAt}</span>}
          </div>
          <p style={{ margin: 0, color: "#d6d0c6", fontSize: 17 }}>{p.description}</p>
          <Options p={p} big />
          <ul className="specs">{p.specs.map((s) => <li key={s}>{s}</li>)}</ul>
          <p className="small" style={{ margin: 0 }}>משלוח 3–5 ימי עסקים · חינם מעל ₪300 · החלפה תוך 14 יום. הגזרה אוברסייז: בין מידות? קחו את הקטנה.</p>
        </div>
      </div>
      <div className="band" style={{ paddingBottom: 0 }}>
        <h2 style={{ marginBottom: 24 }}>עוד מהקולקציה</h2>
        <div className="grid">{more.map((x) => <ProductCard key={x.id} p={x} />)}</div>
      </div>
    </div>
  );
}
