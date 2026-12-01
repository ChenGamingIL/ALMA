"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { waLink } from "@/lib/config";

export default function Waitlist() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [ok, setOk] = useState(false);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || phone.replace(/\D/g, "").length < 9) return setMsg("צריך שם ומספר וואטסאפ תקין.");
    if (!ok) return setMsg("צריך לסמן אישור לקבלת עדכונים.");
    setBusy(true);
    const sb = supabase();
    if (sb) {
      const { error } = await sb.from("waitlist").insert({ full_name: name.trim(), phone: phone.trim() });
      setBusy(false);
      if (error) return setMsg("משהו השתבש, נסו שוב.");
      setMsg("אתם בפנים! נעדכן אתכם בוואטסאפ לפני כולם.");
      setName(""); setPhone("");
    } else {
      setBusy(false);
      window.open(waLink(`היי ALMA, אני רוצה להצטרף לרשימת הדרופ.\nשם: ${name}\nטלפון: ${phone}`), "_blank", "noopener");
      setMsg("נפתח וואטסאפ עם ההרשמה.");
    }
  }

  return (
    <form onSubmit={submit} noValidate>
      <h4>קבלו את הדרופ לפני כולם</h4>
      <p className="small" style={{ margin: 0 }}>השאירו שם ווואטסאפ ותקבלו 15% הנחה ביום ההשקה.</p>
      <label htmlFor="wn">שם מלא *</label>
      <input type="text" id="wn" autoComplete="name" placeholder="איך קוראים לך?" value={name} onChange={(e) => setName(e.target.value)} />
      <label htmlFor="wp">מספר וואטסאפ *</label>
      <input type="tel" id="wp" autoComplete="tel" placeholder="050-1234567" style={{ direction: "ltr", textAlign: "right" }} value={phone} onChange={(e) => setPhone(e.target.value)} />
      <div className="chk">
        <input type="checkbox" id="wc" checked={ok} onChange={(e) => setOk(e.target.checked)} />
        <label htmlFor="wc" style={{ margin: 0 }}>אני מאשר/ת לקבל עדכונים על דרופים ומבצעים מ-ALMA בוואטסאפ</label>
      </div>
      <button className="btn pri" type="submit" disabled={busy}>{busy ? "שולח..." : "אני בפנים"}</button>
      <p className="small" role="status">{msg}</p>
    </form>
  );
}
