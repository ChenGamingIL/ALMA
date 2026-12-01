"use client";
import { useState } from "react";
import Link from "next/link";
import { useCart } from "./CartProvider";

/** "Who is your second line?" — type two names, see them on the ALMA gift card, add the couple set. */
export default function SecondLine() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const { add } = useCart();
  const n1 = a.trim() || "את/ה", n2 = b.trim() || "הקו השני";
  return (
    <section className="second band" id="second">
      <div className="wrap second-grid">
        <div className="second-copy" data-reveal>
          <span className="eyebrow">TWO LINES. ONE HEART.</span>
          <h2>מי הקו השני שלך?</h2>
          <p>כתבו שני שמות, ותראו אותם על כרטיס המתנה שמגיע עם הסט הזוגי. בהזמנה, אנחנו רושמים את השמות האלה על הכרטיס בשבילכם.</p>
          <div className="names">
            <label htmlFor="n1">השם שלך</label>
            <input id="n1" maxLength={14} value={a} onChange={(e) => setA(e.target.value)} placeholder="למשל: חן" />
            <label htmlFor="n2">הקו השני</label>
            <input id="n2" maxLength={14} value={b} onChange={(e) => setB(e.target.value)} placeholder="למשל: נועה" />
          </div>
          <div className="cta">
            <button className="btn pri" onClick={() => add({ id: "couple-set", color: "שחור + קרם", size: `M+M · כרטיס: ${n1} // ${n2}` })}>לסט הזוגי עם הכרטיס</button>
            <Link className="btn" href="/product/couple-set">לבחירת מידות</Link>
          </div>
        </div>
        <div className="tagwrap" data-reveal>
          <div className="tag3d">
            <div className="hole" />
            <svg className="tm" viewBox="0 0 102 58"><use href="#m" /></svg>
            <div className="tnames"><span>{n1}</span><i>//</i><span>{n2}</span></div>
            <div className="tline">ONE HEART.</div>
            <div className="tfoot">ALMA · DROP 01</div>
          </div>
          <div className="string" />
        </div>
      </div>
    </section>
  );
}
