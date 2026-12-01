import Link from "next/link";
import { products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import Countdown from "@/components/Countdown";
import DetailsScroller from "@/components/DetailsScroller";
import { Mark } from "@/components/Mark";

export default function Home() {
  const singles = products.filter((p) => p.id !== "couple-set");
  return (
    <>
      <section className="hero" id="top">
        <img src="/img/hero.jpg" alt="טישרט שחור, הודי קרם וכובע שחור של ALMA עם רקמת //♥" />
        <div className="wrap">
          <div className="copy">
            <span className="eyebrow">DROP 01 · THE ONE COLLECTION</span>
            <h1>שני קווים.<br />לב אחד.</h1>
            <p>בגדי בייסיק כבדים, 100% כותנה, עם רקמה קטנה שאומרת משהו גדול.</p>
            <span className="eyebrow">ההשקה בעוד</span>
            <Countdown />
            <div className="cta">
              <Link className="btn pri" href="#shop">לקולקציה</Link>
              <Link className="btn" href="/product/couple-set">לסט הזוגי</Link>
            </div>
          </div>
        </div>
      </section>

      <div className="feats">
        <div><b>100% כותנה</b><span>בד כבד ונעים</span></div>
        <div><b>רקמה, לא הדפס</b><span>לא נסדק בכביסה</span></div>
        <div><b>משלוח 3–5 ימים</b><span>חינם מעל ₪300</span></div>
        <div><b>החלפה 14 יום</b><span>בלי שאלות</span></div>
      </div>

      <section className="band" id="shop">
        <div className="wrap">
          <div className="head">
            <div><span className="eyebrow">THE ONE COLLECTION</span><h2>הקולקציה</h2></div>
            <p className="small">כל הפריטים 100% כותנה עם רקמת //♥</p>
          </div>
          <div className="grid">{singles.map((p) => <ProductCard key={p.id} p={p} />)}</div>
        </div>
      </section>

      <section className="band" style={{ paddingTop: 0 }}>
        <div className="wrap"><DetailsScroller /></div>
      </section>

      <section className="split set" id="set">
        <div className="pic" aria-hidden="true"><Mark /></div>
        <div className="txt">
          <span className="eyebrow" style={{ color: "#6b645b" }}>מתנה מושלמת</span>
          <h2>הסט הזוגי</h2>
          <p>שני טישרטים, שחור וקרם. אחד בשבילך ואחד בשביל הקו השני שלך. מגיע באריזת מתנה עם כרטיס אישי.</p>
          <div className="row" style={{ justifyContent: "flex-start", gap: 14 }}>
            <span className="price" style={{ fontSize: 30 }}>₪179</span>
            <span className="small" style={{ textDecoration: "line-through" }}>₪198</span>
          </div>
          <div><Link className="btn" href="/product/couple-set">לבחירת מידות</Link></div>
        </div>
      </section>

      <section className="split founder" id="about">
        <div className="txt">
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
