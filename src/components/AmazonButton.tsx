"use client";

import { useEffect, useState } from "react";
import {
  AMAZON_TAG_ES,
  buildAmazonUrl,
  detectUserAmazonRegion,
  setUserAmazonRegion,
  type AmazonLinkSpec,
  type AmazonStoreRegion,
} from "@/lib/amazon";

interface AmazonButtonProps {
  spec: AmazonLinkSpec;
  label?: string;
  variant?: "primary" | "secondary" | "compact";
  className?: string;
  showRegionToggle?: boolean;
  liveUrl?: string | null;
  regionOverride?: AmazonStoreRegion;
}

function normalizeLiveEsUrl(url: string): string {
  try {
    const parsed = new URL(url);
    if (!parsed.searchParams.get("tag")) {
      parsed.searchParams.set("tag", AMAZON_TAG_ES);
    }
    return parsed.toString();
  } catch {
    return url;
  }
}

export default function AmazonButton({
  spec,
  label = "Ver precio en Amazon",
  variant = "primary",
  className = "",
  showRegionToggle = false,
  liveUrl = null,
  regionOverride,
}: AmazonButtonProps) {
  const [detectedRegion, setDetectedRegion] = useState<AmazonStoreRegion>("ES");

  useEffect(() => {
    setDetectedRegion(detectUserAmazonRegion());
    const onRegion = (ev: Event) => {
      const detail = (ev as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setDetectedRegion(detail);
    };
    window.addEventListener("qmls-region-change", onRegion);
    return () => window.removeEventListener("qmls-region-change", onRegion);
  }, []);

  const region = regionOverride ?? detectedRegion;
  const href =
    region === "ES" && liveUrl
      ? normalizeLiveEsUrl(liveUrl)
      : buildAmazonUrl(spec, region);
  const storeBadge = region === "ES" ? "Amazon.es" : "Amazon.com";

  const baseClass =
    variant === "primary"
      ? "inline-flex items-center justify-center gap-2 rounded-xl bg-[#f59e0b] px-4 py-2.5 text-sm font-bold text-[#0b141e] shadow-sm transition-all hover:bg-[#fbbf24] hover:-translate-y-0.5"
      : variant === "compact"
      ? "inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0b141e] px-3 py-1.5 text-xs font-bold text-white transition-all hover:bg-[#0369a1]"
      : "inline-flex items-center justify-center gap-2 rounded-xl border border-[#0b141e]/20 bg-white px-4 py-2.5 text-sm font-bold text-[#0b141e] transition-all hover:border-[#0ea5e9] hover:text-[#0369a1]";

  return (
    <div className={`inline-flex flex-wrap items-center gap-2 ${className}`}>
      <a
        href={href}
        target="_blank"
        rel="nofollow sponsored noopener noreferrer"
        className={baseClass}
      >
        <span>{label}</span>
        <span className="rounded bg-black/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold">
          {storeBadge}
        </span>
      </a>
      {showRegionToggle && (
        <div className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-[11px] font-semibold">
          <button
            type="button"
            onClick={() => setUserAmazonRegion("ES")}
            className={`rounded-md px-2 py-1 transition-colors cursor-pointer ${
              region === "ES" ? "bg-[#0b141e] text-white" : "text-slate-600 hover:text-[#0b141e]"
            }`}
          >
            🇪🇸 ES
          </button>
          <button
            type="button"
            onClick={() => setUserAmazonRegion("US")}
            className={`rounded-md px-2 py-1 transition-colors cursor-pointer ${
              region === "US" ? "bg-[#0b141e] text-white" : "text-slate-600 hover:text-[#0b141e]"
            }`}
          >
            🌎 USA/Latam
          </button>
        </div>
      )}
    </div>
  );
}
