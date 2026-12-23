"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ClientEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (els.length === 0) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const delay = Number(el.dataset.revealDelay || 0);
            if (delay > 0) {
              el.style.transitionDelay = `${Math.min(delay * 70, 320)}ms`;
            }
            el.classList.add("is-visible");
            observer.unobserve(el);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    els.forEach((el) => observer.observe(el));

    // Spotlight cursor effect on .spot cards (prunex1.com engine)
    const spots = Array.from(document.querySelectorAll<HTMLElement>(".spot"));
    const onMove = (e: MouseEvent) => {
      const target = e.currentTarget as HTMLElement;
      const rect = target.getBoundingClientRect();
      target.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      target.style.setProperty("--my", `${e.clientY - rect.top}px`);
    };
    spots.forEach((s) => s.addEventListener("mousemove", onMove));

    return () => {
      observer.disconnect();
      spots.forEach((s) => s.removeEventListener("mousemove", onMove));
    };
  }, [pathname]);

  return null;
}
