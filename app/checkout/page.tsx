"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import { getProduct } from "@/lib/products";
import { supabase } from "@/lib/supabase";
import { waLink, couponPct } from "@/lib/config";

export default function Checkout() {
  const { items, subtotal, shipping, total, clear } = useCart();
  const sb = supabase();
  const [f, setF] = useState({ name: "", phone: "", email: "", city: "", address: "", notes: "" });
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [code, setCode] = useState("");
  const [coupon, setCoupon] = useState("");
  const [cErr, setCErr] = useState("");
  const [done, setDone] = useState<{ id: number | null; text: string } | null>(null);

  useEffect(() => {
    sb?.auth.getUser().then(({ data }) => {
      const u = data.user;
      if (u) setF((x) => ({ ...x, name: x.name || (u.user_metadata?.full_name ?? ""), phone: x.phone || (u.user_metadata?.phone ?? ""), email: x.email || (u.email ?? "") }));
    });
  }, [sb]);

  const lines = items.map((i) => {
    const p = getProduct(i.id)!;
    return { id: i.id, name: p.name, color: i.color, size: i.size, qty: i.qty, price: p.price };
  });
  const pct = coupon ? couponPct(coupon) : 0;
  const discount = Math.round(subtotal * pct / 100);
  const grand = total - discount;
  function applyCode() {
    const c = code.trim().toUpperCase();
    if (!c) return;
    if (couponPct(c)) { setCoupon(c); setCErr(""); } else { setCoupon(""); setCErr("הקוד לא תקף"); }
  }
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErr("");
    const er = !f.name.trim() ? "צריך שם מלא" : f.phone.replace(/\D/g, "").length < 9 ? "מספר הטלפון לא תקין"
      : !f.city.trim() ? "צריך עיר" : !f.address.trim() ? "צריך כתובת למשלוח" : "";
    if (er) return setErr(er);
    setBusy(true);
    let id: number | null = null;
    if (sb) {
      const { data, error } = await sb.rpc("place_order", { o: { ...f, items: lines, coupon: pct ? coupon : "" } });
      if (error) {
        setBusy(false);
        if (/coupon used/.test(error.message)) { setCoupon(""); return setErr("קוד ההנחה כבר נוצל עם מספר הטלפון הזה. אפשר להזמין בלי הקוד."); }
        if (/bad coupon/.test(error.message)) { setCoupon(""); return setErr("קוד ההנחה לא תקף יותר."); }
        return setErr("לא הצלחנו לשמור את ההזמנה. נסו שוב או כתבו לנו בוואטסאפ.");
      }
      id = data as number;
    }
    const text = `היי ALMA, ${id ? `הזמנה #${id}` : "הזמנה חדשה"}:\n${lines.map((l) => `• ${l.name} (${l.color} · ${l.size}) ×${l.qty} ₪${l.price * l.qty}`).join("\n")}${discount ? `\nקוד ${coupon}: -₪${discount}` : ""}\nמשלוח: ${shipping ? `₪${shipping}` : "חינם"}\nסה"כ: ₪${grand}\n\n${f.name} · ${f.phone}\n${f.address}, ${f.city}${f.notes ? `\nהערות: ${f.notes}` : ""}`;
    setBusy(false);
    setDone({ id, text });
    clear();
  }

  if (done) return (
    <div className="page">
      <div className="ok">
        <span className="eyebrow">תודה!</span>
        <h1 style={{ fontSize: 40 }}>{done.id ? `הזמנה #${done.id} התקבלה` : "ההזמנה כמעט מוכנה"}</h1>
        <p style={{ margin: 0, color: "#d6d0c6" }}>שלב אחרון: שולחים לנו את ההזמנה בוואטסאפ, ואנחנו חוזרים אליכם עם קישור לתשלום בביט או פייבוקס.</p>
        <a className="btn pri" href={waLink(done.text)} target="_blank" rel="noopener">שליחת ההזמנה בוואטסאפ</a>
        <Link className="btn" href="/">חזרה לחנות</Link>
      </div>
    </div>
  );

  if (!items.length) return (
    <div className="page"><div className="ok"><h1 style={{ fontSize: 36 }}>הסל שלך ריק</h1><Link className="btn pri" href="/#shop">חזרה לחנות</Link></div></div>
  );

  return (
    <div className="page">
      <h1 style={{ fontSize: 44, marginBottom: 28 }}>סיום הזמנה</h1>
      <div className="co">
        <form className="form" onSubmit={submit} noValidate>
          <label htmlFor="cN">שם מלא *</label><input id="cN" autoComplete="name" value={f.name} onChange={set("name")} />
          <label htmlFor="cP">טלפון *</label><input id="cP" type="tel" autoComplete="tel" dir="ltr" style={{ textAlign: "right" }} value={f.phone} onChange={set("phone")} />
          <label htmlFor="cE">אימייל</label><input id="cE" type="email" autoComplete="email" dir="ltr" style={{ textAlign: "right" }} value={f.email} onChange={set("email")} />
          <label htmlFor="cC">עיר *</label><input id="cC" autoComplete="address-level2" value={f.city} onChange={set("city")} />
          <label htmlFor="cA">רחוב, מספר ודירה *</label><input id="cA" autoComplete="street-address" value={f.address} onChange={set("address")} />
          <label htmlFor="cO">הערות</label><textarea id="cO" value={f.notes} onChange={set("notes")} />
          <p className="err" role="alert">{err}</p>
          <button className="btn pri" type="submit" disabled={busy}>{busy ? "שומר..." : `ביצוע הזמנה · ₪${grand}`}</button>
          <p className="small">התשלום בביט או פייבוקס אחרי אישור ההזמנה. {!sb && "(מצב תצוגה: ההזמנה נשלחת רק בוואטסאפ)"}</p>
        </form>
        <aside className="sum" aria-label="סיכום הזמנה">
          <b>סיכום</b>
          {lines.map((l, k) => (
            <div className="row small" key={k}><span>{l.name} · {l.color} · {l.size} ×{l.qty}</span><span>₪{l.price * l.qty}</span></div>
          ))}
          <hr className="rule" />
          <div className="row small"><span>סכום ביניים</span><span>₪{subtotal}</span></div>
          {discount > 0 && <div className="row small"><span>קוד {coupon} ({pct}%)</span><span>-₪{discount}</span></div>}
          <div className="row small"><span>משלוח</span><span>{shipping ? `₪${shipping}` : "חינם"}</span></div>
          <div className="row"><b>סה&quot;כ</b><span className="price">₪{grand}</span></div>
          <div className="coupon">
            <label htmlFor="cK" className="small">קוד הנחה</label>
            <div className="row" style={{ gap: 8 }}>
              <input id="cK" dir="ltr" value={code} onChange={(e) => setCode(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); applyCode(); } }} autoCapitalize="characters" />
              <button type="button" className="btn" onClick={applyCode}>הפעלה</button>
            </div>
            {coupon && pct > 0 && <p className="small ok-msg">הקוד הופעל: {pct}% הנחה</p>}
            {cErr && <p className="small err">{cErr}</p>}
          </div>
        </aside>
      </div>
    </div>
  );
}
