import Link from "next/link";
import { products, getProduct, LAUNCH_ACTIVE } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import Countdown from "@/components/Countdown";
import DetailsScroller from "@/components/DetailsScroller";
import { Mark } from "@/components/Mark";
import Marquee from "@/components/Marquee";
import SecondLine from "@/components/SecondLine";

export default function Home() {
  const singles = products.filter((p) => p.id !== "couple-set" && p.id !== "raw-tee");
  const set = getProduct("couple-set")!;
  return (
    <>
      <section className="hero2" id="top">
        <div className="hcopy">
          <div className="big"><Mark />ALMA</div>
          <div className="tag">TWO LINES. ONE HEART.</div>
          <p>בגדי בייסיק כבדים, 100% כותנה, עם רקמה קטנה שאומרת משהו גדול.</p>
          {LAUNCH_ACTIVE && <span className="launch">מחירי השקה · עד 20% הנחה על כל הקולקציה</span>}
          <span className="eyebrow">DROP 01 · ההשקה בעוד</span>
          <Countdown />
          <Link className="btn line" href="#shop">לקולקציה ←</Link>
        </div>
        <div className="pic"><img src="/img/model.jpg" alt="דוגמן בטישרט שחור של ALMA עם רקמת //♥" /></div>
      </section>

      <Marquee />

      <section className="band shop" id="shop">
        <div className="wrap">
          <div className="head">
            <div><span className="eyebrow">THE ONE COLLECTION</span><h2>הקולקציה</h2></div>
            <p className="small">{LAUNCH_ACTIVE ? "מחירי השקה לזמן מוגבל · כל הפריטים 100% כותנה" : "כל הפריטים 100% כותנה עם רקמת //♥"}</p>
          </div>
          <div className="grid" data-reveal>{singles.map((p) => <ProductCard key={p.id} p={p} />)}</div>
        </div>
      </section>

      <section className="drop3d" id="raw">
        <div className="wrap">
          <div className="d3-copy" data-reveal>
            <span className="eyebrow">DROP 02 · PRE-ORDER</span>
            <h2>RAW TEE</h2>
            <p>צווארון <bdi dir="ltr">V</bdi>, קצוות קרועים וצבע שחור דהוי. על הגב: <bdi dir="ltr">TWO LINES. ONE HEART.</bdi></p>
            <ul>
              <li>100% כותנה, צביעה אחרי תפירה</li>
              <li>קצוות גולמיים בשרוול, בצוואר ובתחתית</li>
              <li>פרי־אורדר במחיר השקה</li>
            </ul>
            <Link href="/product/raw-tee" className="btn pri">לפרי־אורדר ←</Link>
          </div>
          <div className="d3-stage d3-pics"><img src="/img/raw-tee.jpg" alt="RAW TEE מקדימה" /><img src="/img/raw-tee-back.jpg" alt="RAW TEE מאחורה עם TWO LINES. ONE HEART." /></div>
        </div>
      </section>

      <div className="feats2">
        <div className="f"><svg viewBox="0 0 36 36"><path d="M3 9h18v15H3z M21 14h7l5 5v5h-12z"/><circle cx="9" cy="27" r="3"/><circle cx="27" cy="27" r="3"/></svg><div><b>משלוח חינם</b><span>בהזמנה מעל ₪299</span></div></div>
        <div className="f"><svg viewBox="0 0 36 36"><path d="M18 3l12 5v9c0 8-5 13-12 16C11 30 6 25 6 17V8z M12 18l4 4 8-8"/></svg><div><b>תשלום מאובטח</b><span>ביט, פייבוקס ואשראי</span></div></div>
        <div className="f"><svg viewBox="0 0 36 36"><path d="M8 14a11 11 0 0 1 20-4 M28 4v6h-6 M28 22a11 11 0 0 1-20 4 M8 32v-6h6"/></svg><div><b>החלפה קלה</b><span>תוך 14 יום</span></div></div>
        <div className="f"><svg viewBox="0 0 36 36"><path d="M18 9a3 3 0 1 1 3 3c-2 0-3 1-3 3v1 M18 16L4 26h28z"/></svg><div><b>איכות פרימיום</b><span>100% כותנה ורקמה</span></div></div>
        <div className="emb" aria-hidden="true"></div>
      </div>

      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap" data-reveal><DetailsScroller /></div>
      </section>

      <SecondLine />
      <Marquee dark />

      <section className="split set" id="set">
        <div className="pic" style={{ position: "relative", overflow: "hidden" }}><img src="/img/collection.jpg" alt="טישרט, הודי וכובע של ALMA" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} /></div>
        <div className="txt">
          <span className="eyebrow" style={{ color: "#6b645b" }}>מתנה מושלמת</span>
          <h2>הסט הזוגי</h2>
          <p>שני טישרטים, שחור וקרם. אחד בשבילך ואחד בשביל הקו השני שלך. מגיע באריזת מתנה עם כרטיס אישי.</p>
          <div className="row" style={{ justifyContent: "flex-start", gap: 14 }}>
            <span className="price" style={{ fontSize: 30 }}>₪{set.price}</span>
            {set.compareAt && <span className="small" style={{ textDecoration: "line-through" }}>₪{set.compareAt}</span>}
          </div>
          <div><Link className="btn" href="/product/couple-set">לבחירת מידות</Link></div>
        </div>
      </section>

      <section className="split founder" id="about">
        <div className="txt" data-reveal>
          <span className="eyebrow">מאחורי המותג</span>
          <h2>היי, אני חן חסון</h2>
          <p>תמיד חיפשתי את הבגד הזה שלובשים כל יום. נקי, איכותי, ושאומר משהו בלי לצעוק. כשלא מצאתי אותו, החלטתי לבנות אותו בעצמי.</p>
          <p>ALMA נולד מרעיון פשוט: לכל אחד יש קו שני. חבר הכי טוב, אהבה, אח, אחות. שני קווים, לב אחד. כל פריט עשוי 100% כותנה, עם רקמה קטנה, ואני בודק כל אחד בעצמי לפני שהוא יוצא אליכם.</p>
          <hr className="rule" />
          <div className="sign">— Chen Hason, founder</div>
          <div className="cta"><Link className="btn pri" href="#shop">לקולקציה</Link><Link className="btn" href="#contact">דברו איתי</Link></div>
        </div>
        <div className="pic"><img src="/img/chen.jpg" alt="חן חסון, מייסד ALMA" style={{ objectPosition: "50% 20%" }} /></div>
      </section>
    </>
  );
}
