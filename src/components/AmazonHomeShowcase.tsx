"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AMAZON_TAG_ES,
  detectUserAmazonRegion,
  setUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import {
  fetchAmazonBundle,
  formatAmazonFetchedAt,
  type AmazonLiveProduct,
} from "@/lib/amazon-creators-client";
import AmazonButton from "@/components/AmazonButton";

interface ShowcaseRemoteItem {
  id: string;
  name: string;
  category: string;
  badge: string;
  tagline: string;
  protocol: string;
  queryES: string;
  queryUS: string;
  guideSlug: string;
  clusterSlug: string;
}

const STAR_REMOTES: ShowcaseRemoteItem[] = [
  {
    id: "evolve-4",
    name: "One For All Evolve 4 URC7145",
    category: "Universal TV + Audio",
    badge: "Top Ventas Universal",
    tagline: "Controla hasta 4 equipos (TV, barra de sonido y deco) con IR gran angular 160°.",
    protocol: "IR 38 kHz + Aprendizaje",
    queryES: "One For All Evolve 4 URC7145",
    queryUS: "One For All Evolve 4 universal remote",
    guideSlug: "one-for-all-evolve-4-urc7145",
    clusterSlug: "mandos-universales",
  },
  {
    id: "lg-magic",
    name: "LG Magic Remote MR24GA / MR23GA",
    category: "Smart TV LG OLED / QNED",
    badge: "Original con Puntero",
    tagline: "Cursor aéreo tipo ratón, rueda de scroll y control por voz para webOS.",
    protocol: "Bluetooth Voz + Puntero + IR",
    queryES: "LG Magic Remote MR24GA MR23GA original",
    queryUS: "LG Magic Remote MR24GA MR23GA original",
    guideSlug: "lg-magic-remote-mr24ga-mr23ga",
    clusterSlug: "mandos-tv",
  },
  {
    id: "chunghop-k1028e",
    name: "Chunghop K-1028E (1000 en 1)",
    category: "Aire Acondicionado Split",
    badge: "Universal Clima",
    tagline: "Compatible con más de 1000 splits Daikin, Mitsubishi, Fujitsu, Midea, Gree y LG.",
    protocol: "IR Aire Acondicionado + LCD",
    queryES: "Chunghop K-1028E mando universal aire acondicionado",
    queryUS: "Chunghop K-1028E universal AC remote",
    guideSlug: "chunghop-k-1028e-mando-universal-aire-acondicionado",
    clusterSlug: "mandos-aire-acondicionado",
  },
  {
    id: "broadlink-rm4-pro",
    name: "BroadLink RM4 Pro (IR + RF 433)",
    category: "Hub Wi-Fi TV, Clima y Garaje/RF",
    badge: "Domótica IR + RF",
    tagline: "Controla TV, aire acondicionado, ventiladores y persianas RF 433 MHz con Alexa y Google.",
    protocol: "Wi-Fi + IR + RF 433 MHz",
    queryES: "BroadLink RM4 Pro IR RF",
    queryUS: "BroadLink RM4 Pro universal remote",
    guideSlug: "broadlink-rm4-pro-ir-rf-433",
    clusterSlug: "mandos-inteligentes-wifi",
  },
];

export default function AmazonHomeShowcase({
  publishedSlugs = [],
}: {
  publishedSlugs?: string[];
}) {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [liveMap, setLiveMap] = useState<Record<string, AmazonLiveProduct | null>>({});
  const [liveEnabled, setLiveEnabled] = useState(false);
  const [loading, setLoading] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const publishedSet = useMemo(() => new Set(publishedSlugs), [publishedSlugs]);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegion = (ev: Event) => {
      const detail = (ev as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setRegion(detail);
    };
    window.addEventListener("qmls-region-change", onRegion);
    return () => window.removeEventListener("qmls-region-change", onRegion);
  }, []);

  useEffect(() => {
    if (region !== "ES") {
      setLiveEnabled(false);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);

    fetchAmazonBundle({
      searchQueries: STAR_REMOTES.map((r) => r.queryES),
      country: "ES",
      partnerTag: AMAZON_TAG_ES,
    }).then((bundle) => {
      if (cancelled) return;
      const next: Record<string, AmazonLiveProduct | null> = {};
      for (const item of STAR_REMOTES) {
        const hits = bundle.searches[item.queryES] || [];
        next[item.id] = hits.find((h) => h.in_stock && !h.is_out_of_stock) || hits[0] || null;
      }
      setLiveMap(next);
      setLiveEnabled(bundle.live);
      setLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, [region]);

  const latestFetchedAt = useMemo(() => {
    if (region !== "ES" || !liveEnabled) return "";
    for (const item of STAR_REMOTES) {
      const live = liveMap[item.id];
      if (live?.price_display && live.fetched_at) {
        return formatAmazonFetchedAt(live.fetched_at);
      }
    }
    return "";
  }, [region, liveEnabled, liveMap]);

  return (
    <section className="border-b border-slate-200 bg-white py-14 sm:py-18">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-block rounded-full bg-amber-100 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-amber-900">
                Vitrina Amazon · Mandos Estrella
              </span>
              {region === "ES" && liveEnabled && (
                <span className="inline-block rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-700">
                  ● Precios y stock en directo (Amazon.es)
                </span>
              )}
            </div>
            <h2 className="mt-3 font-display text-3xl font-black text-[#0b141e] sm:text-4xl">
              Los 4 mandos y hubs más fiables en Amazon hoy
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Selección directa para los cuatro escenarios más buscados: mando universal de salón,
              repuesto Smart TV con voz, aire acondicionado split y domótica Wi-Fi IR + RF 433 MHz.
            </p>
          </div>

          <div className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-50 p-1 text-xs font-bold">
            <button
              type="button"
              onClick={() => setUserAmazonRegion("ES")}
              className={`rounded-lg px-3 py-1.5 transition-colors cursor-pointer ${
                region === "ES"
                  ? "bg-[#0b141e] text-white"
                  : "text-slate-600 hover:text-[#0b141e]"
              }`}
            >
              🇪🇸 España (Amazon.es)
            </button>
            <button
              type="button"
              onClick={() => setUserAmazonRegion("US")}
              className={`rounded-lg px-3 py-1.5 transition-colors cursor-pointer ${
                region === "US"
                  ? "bg-[#0b141e] text-white"
                  : "text-slate-600 hover:text-[#0b141e]"
              }`}
            >
              🌎 USA / Latam
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STAR_REMOTES.map((item) => {
            const live = region === "ES" && liveEnabled ? liveMap[item.id] || null : null;
            const img = live?.image_large_url || live?.image_medium_url || null;
            const hasGuide = publishedSet.has(item.guideSlug);
            const guideHref = hasGuide
              ? `/${item.guideSlug}/`
              : `/categoria/${item.clusterSlug}/`;

            return (
              <div
                key={item.id}
                className="remote-card spot flex flex-col overflow-hidden p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#e0f2fe] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wide text-[#0369a1]">
                    {item.badge}
                  </span>
                  {live?.in_stock && !live.is_out_of_stock && live.price_display && (
                    <span className="font-mono text-[10px] font-bold text-emerald-700">
                      ✓ En stock
                    </span>
                  )}
                </div>

                {/* HD Photo in white frame (ES live) */}
                {img && !failedImages[item.id] ? (
                  <a
                    href={live?.detail_page_url || undefined}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                    className="mt-3 flex h-40 w-full items-center justify-center rounded-2xl border border-slate-200/90 bg-white p-3 transition-transform hover:scale-[1.02]"
                    aria-label={`Ver ${item.name} en Amazon.es`}
                  >
                    <img
                      src={img}
                      alt={item.name}
                      loading="lazy"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className="max-h-full max-w-full object-contain"
                    />
                  </a>
                ) : region === "ES" && loading ? (
                  <div
                    className="mt-3 flex h-40 w-full animate-pulse items-center justify-center rounded-2xl border border-slate-200 bg-slate-100"
                    aria-hidden="true"
                  >
                    <span className="font-mono text-[10px] font-bold uppercase text-slate-400">
                      Cargando Amazon.es...
                    </span>
                  </div>
                ) : (
                  <div className="mt-3 flex h-24 w-full flex-col items-center justify-center rounded-2xl border border-slate-200/80 bg-slate-50 px-3 text-center">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0369a1]">
                      {item.category}
                    </span>
                    <span className="mt-1 font-mono text-[11px] font-semibold text-slate-500">
                      {item.protocol}
                    </span>
                  </div>
                )}

                <div className="mt-3 flex flex-1 flex-col">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                    {item.category}
                  </p>
                  <h3 className="mt-1 font-display text-base font-extrabold leading-snug text-[#0b141e]">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-slate-600">
                    {item.tagline}
                  </p>

                  {/* Strict Hybrid Price Display: ONLY ES + live + price_display */}
                  {live?.price_display && (
                    <div className="mt-3 flex flex-wrap items-baseline gap-2">
                      <span className="font-display text-xl font-black text-[#0b141e]">
                        {live.price_display}
                      </span>
                      {live.list_price_display &&
                        live.list_price_display !== live.price_display && (
                          <span className="font-mono text-xs text-slate-400 line-through">
                            {live.list_price_display}
                          </span>
                        )}
                      {typeof live.savings_percentage === "number" &&
                        live.savings_percentage > 0 && (
                          <span className="rounded-full bg-emerald-600 px-2 py-0.5 font-mono text-[10px] font-extrabold text-white">
                            -{live.savings_percentage}%
                          </span>
                        )}
                    </div>
                  )}

                  {live?.is_out_of_stock && (
                    <p className="mt-2 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1 font-mono text-[10px] font-bold text-amber-800">
                      ⚠️ Temporalmente sin stock
                    </p>
                  )}

                  <div className="mt-3.5 flex flex-col gap-2">
                    <AmazonButton
                      spec={{
                        queryES: item.queryES,
                        queryUS: item.queryUS,
                        asinES: live?.asin,
                      }}
                      liveUrl={live?.detail_page_url || null}
                      regionOverride={region}
                      label={live?.price_display ? "Ver oferta en Amazon" : "Ver precio en Amazon"}
                      className="w-full [&>a]:w-full"
                    />
                    <Link
                      href={guideHref}
                      className="text-center font-mono text-[11px] font-bold text-[#0369a1] hover:underline"
                    >
                      {hasGuide ? "Leer análisis técnico →" : "Explorar categoría →"}
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {latestFetchedAt && (
          <p className="mt-4 font-mono text-[10px] text-slate-400">
            Precios y disponibilidad mostrados para Amazon.es actualizados el {latestFetchedAt}.
            Sujetos a cambios en el momento de la compra.
          </p>
        )}
      </div>
    </section>
  );
}
