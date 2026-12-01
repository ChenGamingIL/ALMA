"use client";
import Link from "next/link";
import { useCart } from "./CartProvider";
import { Mark } from "./Mark";

export default function Header() {
  const { count, setOpen } = useCart();
  return (
    <>
      <div className="bar"><span>מחירי השקה עד 20% הנחה · משלוח חינם מעל ₪299</span>
        <span className="bsoc">
          <a href="https://instagram.com/alma.twolines" target="_blank" rel="noopener" aria-label="אינסטגרם"><svg viewBox="0 0 24 24"><path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM12 2c-2.7 0-3 0-4.1.1C4.3 2.2 2.2 4.3 2.1 7.9 2 9 2 9.3 2 12s0 3 .1 4.1c.1 3.6 2.2 5.7 5.8 5.8 1.1.1 1.4.1 4.1.1s3 0 4.1-.1c3.6-.1 5.7-2.2 5.8-5.8.1-1.1.1-1.4.1-4.1s0-3-.1-4.1c-.1-3.6-2.2-5.7-5.8-5.8C15 2 14.7 2 12 2z" /></svg></a>
          <a href="https://www.tiktok.com/@alma.twolines" target="_blank" rel="noopener" aria-label="טיקטוק"><svg viewBox="0 0 24 24"><path d="M16.5 2h-3.3v13.2a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9a6.3 6.3 0 1 0 5.3 6.2V8.6a7.9 7.9 0 0 0 4.5 1.4V6.7a4.6 4.6 0 0 1-4.5-4.7z" /></svg></a>
        </span>
      </div>
      <header>
        <div className="wrap">
          <nav>
            <Link href="/#shop">חנות</Link>
            <Link href="/product/couple-set">הסט הזוגי</Link>
            <Link href="/#about">הסיפור</Link>
            <Link href="/#contact">צור קשר</Link>
          </nav>
          <Link className="wm" href="/" aria-label="ALMA, לדף הבית"><Mark />ALMA</Link>
          <div className="tools">
            <Link className="ic" href="/account" aria-label="החשבון שלי">
              <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></svg>
            </Link>
            <button className="ic" onClick={() => setOpen(true)} aria-label={`סל, ${count} פריטים`}>
              <svg viewBox="0 0 24 24"><path d="M5 7h14l-1.5 13h-11z M9 7a3 3 0 0 1 6 0" /></svg>
              <span className="n">{count}</span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
