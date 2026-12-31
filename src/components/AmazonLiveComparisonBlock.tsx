"use client";

import { useEffect, useMemo, useState } from "react";
import type { ArticleProduct } from "@/lib/types";
import {
  AMAZON_TAG_ES,
  detectUserAmazonRegion,
  setUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import {
  fetchAmazonBundle,
  fetchAmazonSearch,
  fetchAmazonVariations,
  formatAmazonFetchedAt,
  type AmazonLiveProduct,
  type AmazonVariationItem,
} from "@/lib/amazon-creators-client";
import AmazonProductCard from "@/components/AmazonProductCard";
import AmazonButton from "@/components/AmazonButton";

interface ResolvedProductState {
  liveItem: AmazonLiveProduct | null;
  alternatives: AmazonLiveProduct[];
  variations: AmazonVariationItem[];
  dimensions: string[];
}

export default function AmazonLiveComparisonBlock({
  products,
}: {
  products: ArticleProduct[];
}) {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [loadingLive, setLoadingLive] = useState(false);
  const [liveEnabled, setLiveEnabled] = useState(false);
  const [resolvedMap, setResolvedMap] = useState<Record<string, ResolvedProductState>>({});

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegion = (ev: Event) => {
      const detail = (ev as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setRegion(detail);
    };
    window.addEventListener("qmls-region-change", onRegion);
    return () => window.removeEventListener("qmls-region-change", onRegion);
  }, []);

  const productSignature = useMemo(
    () => products.map((p) => `${p.asinES || ""}|${p.queryES || p.name}`).join(";;"),
    [products]
  );

  useEffect(() => {
    if (region !== "ES" || products.length === 0) {
      setLiveEnabled(false);
      setLoadingLive(false);
      return;
    }

    let cancelled = false;
    setLoadingLive(true);

    (async () => {
      const asins = products
        .map((p) => p.asinES)
        .filter((a): a is string => Boolean(a));
      const searchQueries = products
        .filter((p) => !p.asinES)
        .map((p) => (p.queryES || p.name).trim())
        .filter(Boolean);

      const primaryAsin = asins[0];

      const bundle = await fetchAmazonBundle({
        asins,
        searchQueries,
        variationAsin: primaryAsin,
        country: "ES",
        partnerTag: AMAZON_TAG_ES,
      });

      if (cancelled) return;

      const nextMap: Record<string, ResolvedProductState> = {};
      const outOfStockQueries: { key: string; query: string; primaryAsin: string }[] = [];
      const variationCandidates: { key: string; asin: string }[] = [];

      for (const prod of products) {
        const key = prod.name;
        let primary: AmazonLiveProduct | null = null;
        let alts: AmazonLiveProduct[] = [];

        if (prod.asinES && bundle.items[prod.asinES.toUpperCase()]) {
          primary = bundle.items[prod.asinES.toUpperCase()];
        } else {
          const q = (prod.queryES || prod.name).trim();
          const hits = bundle.searches[q] || [];
          if (hits.length > 0) {
            primary = hits.find((h) => h.in_stock && !h.is_out_of_stock) || hits[0];
            alts = hits.filter((h) => h.asin !== primary?.asin && h.in_stock && !h.is_out_of_stock);
          }
        }

        const initialVars =
          primary && primaryAsin && primary.asin === primaryAsin.toUpperCase()
            ? bundle.variations
            : [];
        const initialDims =
          primary && primaryAsin && primary.asin === primaryAsin.toUpperCase()
            ? bundle.dimensions
            : [];

        nextMap[key] = {
          liveItem: primary,
          alternatives: alts,
          variations: initialVars,
          dimensions: initialDims,
        };

        if (primary && primary.is_out_of_stock && alts.length === 0) {
          outOfStockQueries.push({
            key,
            query: (prod.queryES || prod.name).trim(),
            primaryAsin: primary.asin,
          });
        }

        if (primary && primary.asin && initialVars.length === 0 && variationCandidates.length < 2) {
          variationCandidates.push({ key, asin: primary.asin });
        }
      }

      setResolvedMap(nextMap);
      setLiveEnabled(bundle.live);
      setLoadingLive(false);

      // Enrich OOS alternatives via SearchItems + GetVariations for top resolved items
      if (!cancelled && bundle.live) {
        const extraPromises: Promise<void>[] = [];

        for (const oos of outOfStockQueries.slice(0, 2)) {
          extraPromises.push(
            fetchAmazonSearch(oos.query, 4, AMAZON_TAG_ES).then((hits) => {
              if (cancelled) return;
              const filtered = hits.filter(
                (h) => h.asin !== oos.primaryAsin && h.in_stock && !h.is_out_of_stock
              );
              if (filtered.length > 0) {
                setResolvedMap((prev) => ({
                  ...prev,
                  [oos.key]: {
                    ...(prev[oos.key] || {
                      liveItem: null,
                      alternatives: [],
                      variations: [],
                      dimensions: [],
                    }),
                    alternatives: filtered,
                  },
                }));
              }
            })
          );
        }

        for (const vc of variationCandidates) {
          extraPromises.push(
            fetchAmazonVariations(vc.asin, AMAZON_TAG_ES).then((vRes) => {
              if (cancelled || vRes.variations.length <= 1) return;
              setResolvedMap((prev) => ({
                ...prev,
                [vc.key]: {
                  ...(prev[vc.key] || {
                    liveItem: null,
                    alternatives: [],
                    variations: [],
                    dimensions: [],
                  }),
                  variations: vRes.variations,
                  dimensions: vRes.dimensions,
                },
              }));
            })
          );
        }

        await Promise.allSettled(extraPromises);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [region, productSignature, products]);

  const latestFetchedAt = useMemo(() => {
    if (region !== "ES" || !liveEnabled) return "";
    for (const prod of products) {
      const st = resolvedMap[prod.name];
      if (st?.liveItem?.price_display && st.liveItem.fetched_at) {
        return formatAmazonFetchedAt(st.liveItem.fetched_at);
      }
    }
    return "";
  }, [region, liveEnabled, products, resolvedMap]);

  if (!products || products.length === 0) return null;

  return (
    <div className="my-4">
      {/* Control Bar: Region Switcher + View Toggle */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-2xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Tienda Amazon:
          </span>
          <div className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs font-bold">
            <button
              type="button"
              onClick={() => setUserAmazonRegion("ES")}
              className={`rounded-md px-2.5 py-1 transition-colors cursor-pointer ${
                region === "ES"
                  ? "bg-[#0b141e] text-white"
                  : "text-slate-600 hover:text-[#0b141e]"
              }`}
            >
              🇪🇸 España
            </button>
            <button
              type="button"
              onClick={() => setUserAmazonRegion("US")}
              className={`rounded-md px-2.5 py-1 transition-colors cursor-pointer ${
                region === "US"
                  ? "bg-[#0b141e] text-white"
                  : "text-slate-600 hover:text-[#0b141e]"
              }`}
            >
              🌎 USA / Latam
            </button>
          </div>
          {region === "ES" && liveEnabled && (
            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-700 border border-emerald-200">
              ● Datos en vivo Amazon.es
            </span>
          )}
        </div>

        {products.length >= 2 && (
          <div
            className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-50 p-0.5 text-xs font-bold"
            role="tablist"
            aria-label="Cambiar vista de productos"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "cards"}
              onClick={() => setViewMode("cards")}
              className={`rounded-lg px-3 py-1.5 transition-colors cursor-pointer ${
                viewMode === "cards"
                  ? "bg-[#0ea5e9] text-white shadow-2xs"
                  : "text-slate-600 hover:text-[#0b141e]"
              }`}
            >
              Tarjetas
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "table"}
              onClick={() => setViewMode("table")}
              className={`rounded-lg px-3 py-1.5 transition-colors cursor-pointer ${
                viewMode === "table"
                  ? "bg-[#0ea5e9] text-white shadow-2xs"
                  : "text-slate-600 hover:text-[#0b141e]"
              }`}
            >
              Tabla Comparativa
            </button>
          </div>
        )}
      </div>

      {/* Cards View */}
      {viewMode === "cards" ? (
        <div>
          {products.map((prod, idx) => {
            const st = resolvedMap[prod.name];
            return (
              <AmazonProductCard
                key={prod.name}
                product={prod}
                index={idx}
                region={region}
                liveItem={st?.liveItem || null}
                liveEnabled={liveEnabled}
                alternatives={st?.alternatives || []}
                variations={st?.variations || []}
                variationDimensions={st?.dimensions || []}
                loadingLive={loadingLive}
              />
            );
          })}
        </div>
      ) : (
        /* Comparison Table View */
        <div className="my-5 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#0b141e] text-white">
                  <th className="px-4 py-3 font-display text-xs font-bold">Modelo</th>
                  <th className="px-4 py-3 font-display text-xs font-bold">Ideal para / Señal</th>
                  <th className="px-4 py-3 font-display text-xs font-bold">Compatibilidad</th>
                  {region === "ES" && liveEnabled && (
                    <th className="px-4 py-3 font-display text-xs font-bold">Precio Amazon.es</th>
                  )}
                  <th className="px-4 py-3 font-display text-xs font-bold text-right">Enlace</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {products.map((prod, idx) => {
                  const st = resolvedMap[prod.name];
                  const item = region === "ES" && liveEnabled ? st?.liveItem || null : null;
                  const img = item?.image_medium_url || item?.image_large_url || null;

                  return (
                    <tr
                      key={prod.name}
                      className={idx % 2 === 0 ? "bg-white" : "bg-slate-50/70"}
                    >
                      <td className="px-4 py-3.5 align-middle">
                        <div className="flex items-center gap-3">
                          {img && (
                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white p-1.5">
                              <img
                                src={img}
                                alt={prod.name}
                                loading="lazy"
                                className="max-h-full max-w-full object-contain"
                              />
                            </div>
                          )}
                          <div>
                            {prod.badge && (
                              <span className="inline-block rounded-full bg-[#e0f2fe] px-2 py-0.5 font-mono text-[10px] font-bold text-[#0369a1]">
                                {prod.badge}
                              </span>
                            )}
                            <p className="mt-0.5 font-display text-sm font-extrabold text-[#0b141e]">
                              {prod.name}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 align-middle text-xs text-slate-700">
                        <p className="font-semibold text-[#0b141e]">{prod.bestFor}</p>
                        {prod.signalType && (
                          <p className="mt-0.5 font-mono text-[11px] text-slate-500">
                            {prod.signalType}
                          </p>
                        )}
                      </td>
                      <td className="px-4 py-3.5 align-middle text-xs text-slate-700">
                        {prod.compatibilityScope || "Consultar ficha"}
                      </td>
                      {region === "ES" && liveEnabled && (
                        <td className="px-4 py-3.5 align-middle whitespace-nowrap">
                          {item?.price_display ? (
                            <div>
                              <div className="flex items-baseline gap-1.5">
                                <span className="font-display text-base font-black text-[#0b141e]">
                                  {item.price_display}
                                </span>
                                {item.list_price_display &&
                                  item.list_price_display !== item.price_display && (
                                    <span className="font-mono text-[11px] text-slate-400 line-through">
                                      {item.list_price_display}
                                    </span>
                                  )}
                              </div>
                              <div className="mt-1 flex flex-wrap items-center gap-1">
                                {typeof item.savings_percentage === "number" &&
                                  item.savings_percentage > 0 && (
                                    <span className="rounded bg-emerald-600 px-1.5 py-0.5 font-mono text-[10px] font-extrabold text-white">
                                      -{item.savings_percentage}%
                                    </span>
                                  )}
                                {item.in_stock && !item.is_out_of_stock ? (
                                  <span className="font-mono text-[10px] font-bold text-emerald-700">
                                    ✓ En stock
                                  </span>
                                ) : item.is_out_of_stock ? (
                                  <span className="font-mono text-[10px] font-bold text-amber-700">
                                    Sin stock
                                  </span>
                                ) : null}
                              </div>
                            </div>
                          ) : item?.is_out_of_stock ? (
                            <span className="rounded-full bg-amber-100 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-800">
                              Temporalmente sin stock
                            </span>
                          ) : (
                            <span className="font-mono text-[11px] text-slate-400">
                              Consultar en Amazon
                            </span>
                          )}
                        </td>
                      )}
                      <td className="px-4 py-3.5 align-middle text-right">
                        <AmazonButton
                          spec={{
                            queryES: prod.queryES,
                            queryUS: prod.queryUS,
                            asinES: item?.asin || prod.asinES,
                            asinUS: prod.asinUS,
                          }}
                          liveUrl={item?.detail_page_url || null}
                          regionOverride={region}
                          label="Ver en Amazon"
                          variant="compact"
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {latestFetchedAt && (
            <div className="border-t border-slate-200 bg-slate-50 px-4 py-2 font-mono text-[10px] text-slate-500">
              Precios y disponibilidad en Amazon.es actualizados el {latestFetchedAt}. Sujetos a
              cambios en el momento de la compra.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
