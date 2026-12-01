"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";

type Order = { id: number; created_at: string; total: number; status: string; items: { name: string; qty: number }[] };
const STATUS: Record<string, string> = { new: "התקבלה", paid: "שולמה", shipped: "נשלחה", done: "הגיעה", cancelled: "בוטלה" };
const SIZES = ["S", "M", "L", "XL", "XXL"];

export default function Account() {
  const sb = supabase();
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  const [tab, setTab] = useState<"reg" | "login" | "reset">("reg");
  const [f, setF] = useState({ name: "", email: "", phone: "", pass: "", size: "", news: false });
  const [err, setErr] = useState("");
  const [info, setInfo] = useState("");
  const [busy, setBusy] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    if (!sb) { setReady(true); return; }
    sb.auth.getUser().then(({ data }) => { setUser(data.user); setReady(true); });
    const { data: sub } = sb.auth.onAuthStateChange((_e, s) => setUser(s?.user ?? null));
    return () => sub.subscription.unsubscribe();
  }, [sb]);

  useEffect(() => {
    if (!sb || !user) return;
    sb.from("orders").select("id,created_at,total,status,items").order("created_at", { ascending: false })
      .then(({ data }) => setOrders((data as Order[]) || []));
  }, [sb, user]);

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setF({ ...f, [k]: e.target.type === "checkbox" ? (e.target as HTMLInputElement).checked : e.target.value });

  async function register(e: React.FormEvent) {
    e.preventDefault(); setErr(""); setInfo("");
    const er = !f.name.trim() ? "צריך שם מלא" : !/^\S+@\S+\.\S+$/.test(f.email) ? "האימייל לא תקין"
      : f.phone.replace(/\D/g, "").length < 9 ? "מספר הטלפון לא תקין" : f.pass.length < 6 ? "הסיסמה צריכה לפחות 6 תווים" : "";
    if (er) return setErr(er);
    if (!sb) return setErr("ההרשמה תיפתח בקרוב.");
    setBusy(true);
    const { data, error } = await sb.auth.signUp({
      email: f.email.trim(), password: f.pass,
      options: { data: { full_name: f.name.trim(), phone: f.phone.trim(), size: f.size, marketing: f.news }, emailRedirectTo: `${location.origin}/account` },
    });
    setBusy(false);
    if (error) return setErr(error.message.includes("registered") ? "האימייל הזה כבר רשום. נסו להתחבר." : "משהו השתבש, נסו שוב.");
    if (!data.session) setInfo("שלחנו לך מייל לאישור. לוחצים על הקישור במייל ואתם בפנים.");
  }
  async function login(e: React.FormEvent) {
    e.preventDefault(); setErr("");
    if (!sb) return setErr("ההתחברות תיפתח בקרוב.");
    setBusy(true);
    const { error } = await sb.auth.signInWithPassword({ email: f.email.trim(), password: f.pass });
    setBusy(false);
    if (error) setErr("האימייל או הסיסמה לא נכונים");
  }
  async function reset(e: React.FormEvent) {
    e.preventDefault(); setErr("");
    if (!sb) return;
    await sb.auth.resetPasswordForEmail(f.email.trim(), { redirectTo: `${location.origin}/account` });
    setInfo("אם האימייל רשום אצלנו, נשלח אליו קישור לאיפוס סיסמה.");
  }

  if (!ready) return <div className="page"><p className="small">טוען...</p></div>;

  if (user) {
    const name = (user.user_metadata?.full_name as string) || "";
    return (
      <div className="page" style={{ maxWidth: 760 }}>
        <span className="eyebrow">החשבון שלי</span>
        <h1 style={{ fontSize: 44, margin: "8px 0 12px" }}>היי {name.split(" ")[0]}</h1>
        <p className="small">{user.email}</p>
        <ul className="perks"><li>15% הנחה בדרופ הבא</li><li>גישה מוקדמת לכל דרופ</li><li>מעקב אחרי ההזמנות שלך</li></ul>
        <h2 style={{ fontSize: 28, margin: "40px 0 16px" }}>ההזמנות שלי</h2>
        {orders.length === 0 ? <p className="small">עוד אין הזמנות. <Link href="/#shop" style={{ color: "var(--cr2)" }}>לקולקציה</Link></p> : (
          <div style={{ display: "grid", gap: 10 }}>
            {orders.map((o) => (
              <div key={o.id} className="row" style={{ background: "var(--bg2)", padding: 16, flexWrap: "wrap" }}>
                <b>הזמנה #{o.id}</b>
                <span className="small">{new Date(o.created_at).toLocaleDateString("he-IL")} · {o.items.map((i) => `${i.name} ×${i.qty}`).join(", ")}</span>
                <span>{STATUS[o.status] ?? o.status}</span>
                <span className="price" style={{ fontSize: 17 }}>₪{o.total}</span>
              </div>
            ))}
          </div>
        )}
        <button className="btn" style={{ marginTop: 32 }} onClick={() => sb?.auth.signOut()}>התנתקות</button>
      </div>
    );
  }

  return (
    <div className="page" style={{ maxWidth: 520 }}>
      <h1 style={{ fontSize: 44 }}>החשבון שלי</h1>
      <div className="tabs" role="tablist">
        <button role="tab" aria-selected={tab === "reg"} onClick={() => { setTab("reg"); setErr(""); setInfo(""); }}>הרשמה</button>
        <button role="tab" aria-selected={tab !== "reg"} onClick={() => { setTab("login"); setErr(""); setInfo(""); }}>התחברות</button>
      </div>
      {tab === "reg" && (
        <form className="form" onSubmit={register} noValidate>
          <ul className="perks"><li>15% הנחה בדרופ הראשון</li><li>גישה מוקדמת לפני כולם</li><li>מעקב הזמנות</li></ul>
          <label htmlFor="rN">שם מלא *</label><input id="rN" autoComplete="name" value={f.name} onChange={set("name")} />
          <label htmlFor="rE">אימייל *</label><input id="rE" type="email" autoComplete="email" dir="ltr" style={{ textAlign: "right" }} value={f.email} onChange={set("email")} />
          <label htmlFor="rP">טלפון *</label><input id="rP" type="tel" autoComplete="tel" placeholder="050-1234567" dir="ltr" style={{ textAlign: "right" }} value={f.phone} onChange={set("phone")} />
          <label htmlFor="rW">סיסמה *</label><input id="rW" type="password" autoComplete="new-password" placeholder="לפחות 6 תווים" value={f.pass} onChange={set("pass")} />
          <label htmlFor="rS">מידה מועדפת</label>
          <select id="rS" value={f.size} onChange={set("size")}><option value="">לא חובה</option>{SIZES.map((s) => <option key={s}>{s}</option>)}</select>
          <div className="chk"><input type="checkbox" id="rC" checked={f.news} onChange={set("news")} /><label htmlFor="rC" style={{ margin: 0 }}>אני רוצה לקבל עדכונים על דרופים ומבצעים</label></div>
          <p className="err" role="alert">{err}</p>{info && <p className="small" role="status">{info}</p>}
          <button className="btn pri" type="submit" disabled={busy}>{busy ? "יוצר חשבון..." : "יצירת חשבון"}</button>
        </form>
      )}
      {tab === "login" && (
        <form className="form" onSubmit={login} noValidate>
          <label htmlFor="lE">אימייל *</label><input id="lE" type="email" autoComplete="email" dir="ltr" style={{ textAlign: "right" }} value={f.email} onChange={set("email")} />
          <label htmlFor="lW">סיסמה *</label><input id="lW" type="password" autoComplete="current-password" value={f.pass} onChange={set("pass")} />
          <p className="err" role="alert">{err}</p>
          <button className="btn pri" type="submit" disabled={busy}>{busy ? "מתחבר..." : "התחברות"}</button>
          <button type="button" className="small" style={{ background: "none", border: 0, color: "var(--mute)", textDecoration: "underline", cursor: "pointer", marginTop: 12, minHeight: 44 }} onClick={() => setTab("reset")}>שכחתי סיסמה</button>
        </form>
      )}
      {tab === "reset" && (
        <form className="form" onSubmit={reset} noValidate>
          <label htmlFor="xE">האימייל שנרשמת איתו</label><input id="xE" type="email" dir="ltr" style={{ textAlign: "right" }} value={f.email} onChange={set("email")} />
          {info && <p className="small" role="status">{info}</p>}
          <button className="btn pri" type="submit">שליחת קישור לאיפוס</button>
        </form>
      )}
    </div>
  );
}
