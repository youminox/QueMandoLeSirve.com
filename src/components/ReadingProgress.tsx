"use client";

import { useEffect, useState } from "react";

export default function ReadingProgress() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = h > 0 ? Math.min(100, Math.max(0, (window.scrollY / h) * 100)) : 0;
      setPct(ratio);
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed left-0 top-0 z-50 h-[3px] w-full bg-transparent pointer-events-none"
    >
      <div
        className="h-full bg-gradient-to-r from-[#0ea5e9] via-[#38bdf8] to-[#f59e0b] transition-transform duration-75 origin-left"
        style={{ transform: `scaleX(${pct / 100})` }}
      />
    </div>
  );
}
