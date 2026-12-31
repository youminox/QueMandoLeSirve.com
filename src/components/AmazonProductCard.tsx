"use client";

import { useEffect, useState } from "react";
import type { ArticleProduct } from "@/lib/types";
import {
  detectUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import {
  formatAmazonFetchedAt,
  type AmazonLiveProduct,
  type AmazonVariationItem,
} from "@/lib/amazon-creators-client";
import AmazonButton from "@/components/AmazonButton";

export interface AmazonProductCardProps {
  product: ArticleProduct;
  index?: number;
  region?: AmazonStoreRegion;
  liveItem?: AmazonLiveProduct | null;
  liveEnabled?: boolean;
  alternatives?: AmazonLiveProduct[];
  variations?: AmazonVariationItem[];
  variationDimensions?: string[];
  loadingLive?: boolean;
}

export default function AmazonProductCard({
  product,
  index,
  region: propRegion,
  liveItem = null,
  liveEnabled = false,
  alternatives = [],
  variations = [],
  variationDimensions = [],
  loadingLive = false,
}: AmazonProductCardProps) {
  const [detectedRegion, setDetectedRegion] = useState<AmazonStoreRegion>("ES");
  const [selectedVariationAsin, setSelectedVariationAsin] = useState<string | null>(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setDetectedRegion(detectUserAmazonRegion());
    const onRegion = (ev: Event) => {
      const detail = (ev as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setDetectedRegion(detail);
    };
    window.addEventListener("qmls-region-change", onRegion);
    return () => window.removeEventListener("qmls-region-change", onRegion);
  }, []);

  const region = propRegion ?? detectedRegion;
  const isEsLive = region === "ES" && liveEnabled && Boolean(liveItem);

  const selectedVariation =
    isEsLive && selectedVariationAsin
      ? variations.find((v) => v.asin === selectedVariationAsin) || null
      : null;

  const activeImage = isEsLive
    ? selectedVariation?.image_url ||
      liveItem?.image_large_url ||
      liveItem?.image_medium_url ||
      null
    : null;

  const activePriceDisplay = isEsLive
    ? selectedVariation
      ? selectedVariation.price_display
      : liveItem?.price_display || null
    : null;

  const activeListPriceDisplay = isEsLive
    ? selectedVariation
      ? selectedVariation.list_price_display
      : liveItem?.list_price_display || null
    : null;

  const activeSavingsPct = isEsLive
    ? selectedVariation
      ? selectedVariation.savings_percentage
      : liveItem?.savings_percentage ?? null
    : null;

  const activeInStock = isEsLive
    ? selectedVariation
      ? selectedVariation.in_stock
      : Boolean(liveItem?.in_stock)
    : false;

  const activeIsOutOfStock = isEsLive
    ? selectedVariation
      ? selectedVariation.is_out_of_stock
      : Boolean(liveItem?.is_out_of_stock)
    : false;

  const activeLiveUrl = isEsLive
    ? selectedVariation?.detail_page_url || liveItem?.detail_page_url || null
    : null;

  const fetchedLabel =
    isEsLive && activePriceDisplay ? formatAmazonFetchedAt(liveItem?.fetched_at) : "";

  const inStockAlternatives = isEsLive
    ? alternatives.filter((alt) => alt.in_stock && !alt.is_out_of_stock).slice(0, 2)
    : [];

  useEffect(() => {
    setImgError(false);
  }, [activeImage]);

  return (
    <div className="remote-card spot my-6 overflow-hidden p-5 sm:p-6">
      <div className="flex flex-col gap-4 border-b border-slate-200/80 pb-4 sm:flex-row sm:items-start">
        {/* HD Product Photo in White Frame (ES live) */}
        {isEsLive && activeImage && !imgError ? (
          <a
            href={activeLiveUrl || undefined}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className="flex h-40 w-full shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-white p-3 shadow-2xs transition-transform hover:scale-[1.02] sm:h-40 sm:w-40"
            aria-label={`Ver imagen de ${product.name} en Amazon.es`}
          >
            <img
              src={activeImage}
              alt={product.name}
              loading="lazy"
              onError={() => setImgError(true)}
              className="max-h-full max-w-full object-contain"
            />
          </a>
        ) : region === "ES" && loadingLive ? (
          <div
            className="flex h-40 w-full shrink-0 animate-pulse items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 sm:h-40 sm:w-40"
            aria-hidden="true"
          >
            <span className="font-mono text-[10px] font-semibold uppercase text-slate-400">
              Amazon.es
            </span>
          </div>
        ) : null}

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                {typeof index === "number" && (
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#0b141e] font-mono text-xs font-extrabold text-[#38bdf8]">
                    {index + 1}
                  </span>
                )}
                {product.badge && (
                  <span className="rounded-full bg-[#e0f2fe] px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wide text-[#0369a1]">
                    {product.badge}
                  </span>
                )}
                {isEsLive && activeInStock && !activeIsOutOfStock && activePriceDisplay && (
                  <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-700">
                    ✓ En stock
                  </span>
                )}
              </div>

              <h3 className="mt-2 font-display text-xl font-extrabold text-[#0b141e]">
                {product.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#0369a1]">
                Ideal para: {product.bestFor}
              </p>

              {/* Modo Híbrido Estricto: Live EUR price ONLY when region === "ES" && live && price_display */}
              {isEsLive && activePriceDisplay && (
                <div className="mt-3 flex flex-wrap items-baseline gap-2.5">
                  <span className="font-display text-2xl font-black text-[#0b141e]">
                    {activePriceDisplay}
                  </span>
                  {activeListPriceDisplay && activeListPriceDisplay !== activePriceDisplay && (
                    <span className="font-mono text-sm text-slate-400 line-through">
                      {activeListPriceDisplay}
                    </span>
                  )}
                  {typeof activeSavingsPct === "number" && activeSavingsPct > 0 && (
                    <span className="rounded-full bg-emerald-600 px-2 py-0.5 font-mono text-[11px] font-extrabold text-white">
                      -{activeSavingsPct}%
                    </span>
                  )}
                </div>
              )}
            </div>

            <AmazonButton
              spec={{
                queryES: product.queryES,
                queryUS: product.queryUS,
                asinES: liveItem?.asin || product.asinES,
                asinUS: product.asinUS,
              }}
              liveUrl={activeLiveUrl}
              regionOverride={region}
              label={isEsLive && activePriceDisplay ? "Ver oferta en Amazon" : "Ver precio en Amazon"}
              showRegionToggle
            />
          </div>

          {/* Interactive Variations Selector (GetVariations) */}
          {isEsLive && variations.length > 1 && (
            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/80 p-3">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                {variationDimensions.length > 0
                  ? `Opciones disponibles (${variationDimensions.join(" / ")})`
                  : "Versiones disponibles en Amazon.es"}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {variations.slice(0, 6).map((v) => {
                  const isActive = selectedVariation
                    ? selectedVariation.asin === v.asin
                    : liveItem?.asin === v.asin;
                  return (
                    <button
                      key={v.asin}
                      type="button"
                      onClick={() => setSelectedVariationAsin(v.asin)}
                      className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-all cursor-pointer ${
                        isActive
                          ? "border-[#0ea5e9] bg-[#0b141e] text-white shadow-2xs"
                          : v.is_out_of_stock
                          ? "border-slate-200 bg-slate-100 text-slate-400 line-through hover:border-slate-300"
                          : "border-slate-200 bg-white text-slate-700 hover:border-[#0ea5e9] hover:text-[#0369a1]"
                      }`}
                    >
                      <span>{v.label}</span>
                      {v.price_display && !v.is_out_of_stock && (
                        <span className="ml-1.5 font-mono text-[10px] opacity-80">
                          {v.price_display}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Out-of-stock Amber Alert + Automatic In-Stock Alternatives */}
          {isEsLive && activeIsOutOfStock && (
            <div className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-3.5">
              <p className="font-mono text-xs font-extrabold text-amber-900">
                ⚠️ Temporalmente sin stock en Amazon.es
              </p>
              {inStockAlternatives.length > 0 ? (
                <div className="mt-2.5 space-y-2">
                  <p className="text-[11px] font-semibold text-amber-800">
                    Alternativas compatibles disponibles en stock ahora mismo:
                  </p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {inStockAlternatives.map((alt) => (
                      <a
                        key={alt.asin}
                        href={alt.detail_page_url || "#"}
                        target="_blank"
                        rel="nofollow sponsored noopener noreferrer"
                        className="flex items-center gap-2.5 rounded-xl border border-amber-200 bg-white p-2.5 transition-colors hover:border-[#0ea5e9]"
                      >
                        {(alt.image_medium_url || alt.image_large_url) && (
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-slate-100 bg-white p-1">
                            <img
                              src={alt.image_medium_url || alt.image_large_url || ""}
                              alt={alt.title || "Alternativa en stock"}
                              loading="lazy"
                              className="max-h-full max-w-full object-contain"
                            />
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="line-clamp-2 text-[11px] font-bold leading-snug text-[#0b141e]">
                            {alt.title || alt.asin}
                          </p>
                          <div className="mt-1 flex items-center gap-1.5 font-mono text-[10px]">
                            {alt.price_display && (
                              <span className="font-extrabold text-[#0b141e]">
                                {alt.price_display}
                              </span>
                            )}
                            <span className="font-bold text-emerald-700">✓ En stock</span>
                          </div>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="mt-1 text-xs text-amber-800">
                  Puedes consultar disponibilidad en vendedores externos o revisar las alternativas
                  de la comparativa.
                </p>
              )}
            </div>
          )}

          {/* Amazon Associates Legal Timestamp Footer */}
          {fetchedLabel && (
            <p className="mt-2.5 font-mono text-[10px] text-slate-400">
              Precio y disponibilidad en Amazon.es actualizados el {fetchedLabel}. Sujetos a cambios
              en el momento de la compra.
            </p>
          )}
        </div>
      </div>

      {(product.signalType || product.compatibilityScope || product.powerOrBattery) && (
        <div className="mt-4 grid gap-2 sm:grid-cols-3">
          {product.signalType && (
            <div className="rounded-xl border border-slate-200/70 bg-slate-50 px-3 py-2">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Protocolo de señal
              </p>
              <p className="mt-0.5 text-xs font-bold text-[#0b141e]">{product.signalType}</p>
            </div>
          )}
          {product.compatibilityScope && (
            <div className="rounded-xl border border-slate-200/70 bg-slate-50 px-3 py-2">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Compatibilidad
              </p>
              <p className="mt-0.5 text-xs font-bold text-[#0b141e]">{product.compatibilityScope}</p>
            </div>
          )}
          {product.powerOrBattery && (
            <div className="rounded-xl border border-slate-200/70 bg-slate-50 px-3 py-2">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Alimentación
              </p>
              <p className="mt-0.5 text-xs font-bold text-[#0b141e]">{product.powerOrBattery}</p>
            </div>
          )}
        </div>
      )}

      {product.analysis && (
        <p className="mt-4 text-sm leading-relaxed text-slate-700">{product.analysis}</p>
      )}

      {product.keySpecs && product.keySpecs.length > 0 && (
        <div className="mt-4">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Especificaciones técnicas verificadas
          </p>
          <ul className="mt-2 grid gap-1.5 text-xs text-slate-700 sm:grid-cols-2">
            {product.keySpecs.map((spec) => (
              <li key={spec} className="flex items-start gap-2">
                <span className="mt-0.5 text-[#0ea5e9]">▪</span>
                <span>{spec}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/60 p-3.5">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-800">
            Puntos fuertes
          </p>
          <ul className="mt-2 space-y-1 text-xs text-emerald-950">
            {product.pros.map((p) => (
              <li key={p} className="flex items-start gap-1.5">
                <span className="font-bold text-emerald-600">+</span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-rose-200/80 bg-rose-50/60 p-3.5">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-rose-800">
            A tener en cuenta
          </p>
          <ul className="mt-2 space-y-1 text-xs text-rose-950">
            {product.cons.map((c) => (
              <li key={c} className="flex items-start gap-1.5">
                <span className="font-bold text-rose-600">−</span>
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
