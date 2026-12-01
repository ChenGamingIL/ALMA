"use client";
import { useEffect } from "react";

/** Scroll reveals, 3D tilt on product cards, and a soft spotlight that follows the cursor in the hero. */
export default function Effects() {
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const showAll = () => document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((e) => e.classList.add("in"));
    let io: IntersectionObserver | null = null;
    let mo: MutationObserver | null = null;
    if (reduce || !("IntersectionObserver" in window)) showAll();
    else {
      // threshold 0: tall sections (product grid on phones) never reach a % threshold
      io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io!.unobserve(e.target); } }), { threshold: 0, rootMargin: "0px 0px -8% 0px" });
      const watch = () => document.querySelectorAll<HTMLElement>("[data-reveal]:not(.in)").forEach((e) => io!.observe(e));
      watch();
      // pages opened by in-site navigation add new sections later
      mo = new MutationObserver(watch);
      mo.observe(document.body, { childList: true, subtree: true });
      document.documentElement.classList.add("rv");
    }
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const cards = fine ? document.querySelectorAll<HTMLElement>(".shop .card") : [];
    const onMove = (e: PointerEvent) => {
      const c = e.currentTarget as HTMLElement, r = c.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      c.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-4px)`;
      c.style.setProperty("--gx", `${(x + 0.5) * 100}%`); c.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
    };
    const onLeave = (e: PointerEvent) => { (e.currentTarget as HTMLElement).style.transform = ""; };
    cards.forEach((c) => { c.addEventListener("pointermove", onMove); c.addEventListener("pointerleave", onLeave); });

    const hero = document.querySelector<HTMLElement>(".hero2");
    const onHero = (e: PointerEvent) => {
      if (!hero) return;
      const r = hero.getBoundingClientRect();
      hero.style.setProperty("--mx", `${e.clientX - r.left}px`); hero.style.setProperty("--my", `${e.clientY - r.top}px`);
      const img = hero.querySelector<HTMLElement>(".pic img");
      if (img) img.style.transform = `scale(1.06) translate(${((e.clientX - r.left) / r.width - 0.5) * -14}px, ${((e.clientY - r.top) / r.height - 0.5) * -10}px)`;
    };
    if (fine && hero) hero.addEventListener("pointermove", onHero);
    return () => {
      io?.disconnect(); mo?.disconnect();
      cards.forEach((c) => { c.removeEventListener("pointermove", onMove); c.removeEventListener("pointerleave", onLeave); });
      if (hero) hero.removeEventListener("pointermove", onHero);
    };
  }, []);
  return null;
}
