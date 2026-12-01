import Link from "next/link";
import { Mark } from "./Mark";
import Waitlist from "./Waitlist";
import { waLink } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="band" id="contact">
      <div className="wrap">
        <div className="fgrid">
          <div>
            <Link className="wm" href="/" style={{ fontSize: 30, padding: 0 }}><Mark />ALMA</Link>
            <p className="small">מותג בגדי בייסיק ישראלי. 100% כותנה, רקמה קטנה, משמעות גדולה. Two lines. One heart.</p>
            <div className="soc">
              <a href="https://instagram.com/alma.twolines" target="_blank" rel="noopener" aria-label="אינסטגרם">
                <svg viewBox="0 0 24 24"><path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM12 2c-2.7 0-3 0-4.1.1C4.3 2.2 2.2 4.3 2.1 7.9 2 9 2 9.3 2 12s0 3 .1 4.1c.1 3.6 2.2 5.7 5.8 5.8 1.1.1 1.4.1 4.1.1s3 0 4.1-.1c3.6-.1 5.7-2.2 5.8-5.8.1-1.1.1-1.4.1-4.1s0-3-.1-4.1c-.1-3.6-2.2-5.7-5.8-5.8C15 2 14.7 2 12 2z" /></svg>
              </a>
              <a href="https://www.tiktok.com/@alma.twolines" target="_blank" rel="noopener" aria-label="טיקטוק">
                <svg viewBox="0 0 24 24"><path d="M16.5 2h-3.3v13.2a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9a6.3 6.3 0 1 0 5.3 6.2V8.6a7.9 7.9 0 0 0 4.5 1.4V6.7a4.6 4.6 0 0 1-4.5-4.7z" /></svg>
              </a>
              <a href={waLink("היי ALMA!")} target="_blank" rel="noopener" aria-label="וואטסאפ">
                <svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.6 2.1 1.1 1 2 1.3 2.3 1.4.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.3z" /></svg>
              </a>
            </div>
          </div>
          <div>
            <h4>תפריט</h4>
            <Link href="/#shop">קולקציה</Link><Link href="/product/couple-set">הסט הזוגי</Link>
            <Link href="/#about">הסיפור</Link><Link href="/account">החשבון שלי</Link>
          </div>
          <div>
            <h4>מידע</h4>
            <span className="small" style={{ display: "block" }}>משלוח 3–5 ימי עסקים</span>
            <span className="small" style={{ display: "block" }}>משלוח חינם מעל ₪299</span>
            <span className="small" style={{ display: "block" }}>החלפה תוך 14 יום</span>
          </div>
          <Waitlist />
        </div>
        <div className="copy row" style={{ flexWrap: "wrap" }}>
          <span>© 2026 ALMA. כל הזכויות שמורות.</span><span dir="ltr">TWO LINES. ONE HEART.</span>
        </div>
      </div>
    </footer>
  );
}
