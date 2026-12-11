import type { Metadata } from "next";
import Link from "next/link";
import Countdown from "@/components/Countdown";
import Waitlist from "@/components/Waitlist";

export const metadata: Metadata = {
  title: "רשימת ההמתנה · ALMA",
  description: "נרשמים עכשיו ומקבלים גישה מוקדמת ב-15.12 ו-15% הנחה בהשקה. DROP 01 עולה ב-24.12 בשעה 20:00.",
  openGraph: { title: "ALMA · רשימת ההמתנה", description: "גישה מוקדמת + 15% הנחה בהשקה. TWO LINES. ONE HEART.", images: ["/img/tee-model.jpg"] },
};

const PERKS = [
  ["15.12", "גישה מוקדמת", "נרשמים מקבלים לינק להזמנה מוקדמת שבוע לפני כולם."],
  ["15%", "קוד הנחה אישי", "SECONDLINE, על מחירי ההשקה. פעם אחת ללקוח."],
  ["24.12", "ההשקה, 20:00", "DROP 01 עולה לאתר. מי שברשימה שומע ראשון."],
];

export default function WaitlistPage() {
  return (
    <>
      <section className="split wl">
        <div className="txt">
          <span className="eyebrow">DROP 01 · רשימת ההמתנה</span>
          <h1 style={{ margin: 0, fontSize: "clamp(34px,5vw,56px)", fontWeight: 800 }}>מי הקו השני שלך?</h1>
          <p>בגדי בייסיק כבדים, 100% כותנה, עם רקמה קטנה של //♥. הדרופ הראשון מוגבל בכמות, ומי שברשימה מזמין קודם.</p>
          <Countdown />
          <div className="wlperks">
            {PERKS.map(([n, t, d]) => (
              <div key={t}><b>{n}</b><strong>{t}</strong><span>{d}</span></div>
            ))}
          </div>
          <div className="wlform"><Waitlist /></div>
          <p className="small">בלי ספאם. הודעה אחת לפני ההשקה ואחת ביום ההשקה. אפשר לצאת בכל רגע.</p>
          <Link className="small" href="/">← לאתר</Link>
        </div>
        <div className="pic"><img src="/img/tee-model.jpg" alt="טישרט ALMA עם רקמת //♥" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 20%" }} /></div>
      </section>
    </>
  );
}
