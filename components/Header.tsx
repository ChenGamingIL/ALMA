"use client";
import Link from "next/link";
import { useCart } from "./CartProvider";
import { Mark } from "./Mark";

export default function Header() {
  const { count, setOpen } = useCart();
  return (
    <>
      <div className="bar">DROP 01 · ההשקה מתקרבת · נרשמים לאתר ומקבלים 15% הנחה</div>
      <header>
        <div className="wrap">
          <nav>
            <Link href="/#shop">קולקציה</Link>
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
