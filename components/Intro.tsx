"use client";
import { useEffect, useState } from "react";

/** Opening animation: two lines slash in, the heart beats, then the curtain lifts. Once per visit. */
export default function Intro() {
  const [stage, setStage] = useState<"off" | "on" | "out">("off");
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try { seen = sessionStorage.getItem("alma-intro") === "1"; sessionStorage.setItem("alma-intro", "1"); } catch {}
    if (reduce || seen) return;
    setStage("on");
    const a = setTimeout(() => setStage("out"), 2300);
    const b = setTimeout(() => setStage("off"), 3100);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, []);
  if (stage === "off") return null;
  return (
    <div className={`intro ${stage}`} onClick={() => setStage("out")} aria-hidden="true">
      <div className="intro-mark">
        <span className="l1" /><span className="l2" />
        <svg className="h" viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-10-9.3C0.3 8.5 2 4 6 4c2.4 0 4.2 1.4 6 3.5C13.8 5.4 15.6 4 18 4c4 0 5.7 4.5 4 7.7C19.5 16.4 12 21 12 21z" /></svg>
      </div>
      <div className="intro-word">ALMA</div>
      <div className="intro-tag">TWO LINES. ONE HEART.</div>
    </div>
  );
}
