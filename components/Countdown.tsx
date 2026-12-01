"use client";
import { useEffect, useState } from "react";
import { LAUNCH_DATE } from "@/lib/config";

export default function Countdown() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const left = now === null ? 0 : Math.max(0, new Date(`${LAUNCH_DATE}T20:00:00+02:00`).getTime() - now);
  const v = [Math.floor(left / 864e5), Math.floor(left / 36e5) % 24, Math.floor(left / 6e4) % 60, Math.floor(left / 1e3) % 60];
  const l = ["ימים", "שעות", "דקות", "שניות"];
  return (
    <div className="cd">
      {v.map((x, i) => (
        <div key={i}><b>{now === null ? "--" : String(x).padStart(2, "0")}</b><span>{l[i]}</span></div>
      ))}
    </div>
  );
}
