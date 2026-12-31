"use client";

import { AMAZON_TAG_ES, type AmazonStoreRegion } from "@/lib/amazon";

export const AMAZON_PRODUCTS_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/amazon-products";

const ASIN_RE = /^[A-Z0-9]{10}$/;
const CACHE_TTL_MS = 10 * 60 * 1000;
const REQUEST_TIMEOUT_MS = 8000;
const MAX_ASINS_PER_BUNDLE = 10;
const MAX_SEARCHES_PER_BUNDLE = 6;

export interface AmazonLiveProduct {
  asin: string;
  country: string;
  partner_tag: string;
  marketplace: string;
  title: string | null;
  detail_page_url: string | null;
  image_large_url: string | null;
  image_medium_url: string | null;
  price_amount: number | null;
  price_currency: string | null;
  price_display: string | null;
  savings_amount: number | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  availability_type: string | null;
  availability_message: string | null;
  is_buy_box_winner: boolean | null;
  merchant_name: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
  fetched_at: string;
  expires_at: string;
}

export interface AmazonVariationItem {
  asin: string;
  title: string | null;
  label: string;
  attributes: Record<string, string>;
  detail_page_url: string;
  image_url: string | null;
  price_amount: number | null;
  price_display: string | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
}

export interface AmazonBundleRequest {
  asins?: string[];
  searchQueries?: string[];
  variationAsin?: string;
  country?: AmazonStoreRegion;
  partnerTag?: string;
}

export interface AmazonBundleResult {
  ok: boolean;
  live: boolean;
  country: AmazonStoreRegion;
  partner_tag: string;
  items: Record<string, AmazonLiveProduct>;
  searches: Record<string, AmazonLiveProduct[]>;
  dimensions: string[];
  variations: AmazonVariationItem[];
  reason?: string;
}

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const itemCache = new Map<string, CacheEntry<AmazonLiveProduct>>();
const searchCache = new Map<string, CacheEntry<AmazonLiveProduct[]>>();
const variationCache = new Map<
  string,
  CacheEntry<{ dimensions: string[]; variations: AmazonVariationItem[] }>
>();
const inFlightRequests = new Map<string, Promise<unknown>>();

function getCached<T>(map: Map<string, CacheEntry<T>>, key: string): T | undefined {
  const hit = map.get(key);
  if (!hit) return undefined;
  if (hit.expiresAt <= Date.now()) {
    map.delete(key);
    return undefined;
  }
  return hit.value;
}

function setCached<T>(map: Map<string, CacheEntry<T>>, key: string, value: T) {
  map.set(key, { value, expiresAt: Date.now() + CACHE_TTL_MS });
}

export function extractAmazonAsin(value?: string | null): string | null {
  if (!value) return null;
  const trimmed = value.trim().toUpperCase();
  if (ASIN_RE.test(trimmed)) return trimmed;
  const match = value.match(/(?:\/dp\/|\/gp\/product\/)([A-Z0-9]{10})/i);
  return match ? match[1].toUpperCase() : null;
}

export function ensureEsPartnerTag(url: string | null | undefined, fallbackAsin?: string | null): string | null {
  if (!url) {
    if (fallbackAsin && ASIN_RE.test(fallbackAsin.toUpperCase())) {
      return `https://www.amazon.es/dp/${fallbackAsin.toUpperCase()}?tag=${AMAZON_TAG_ES}`;
    }
    return null;
  }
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

export function formatAmazonFetchedAt(iso?: string | null): string {
  if (!iso) return "";
  try {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return "";
    return new Intl.DateTimeFormat("es-ES", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  } catch {
    return "";
  }
}

async function postAmazonApi<T>(payload: Record<string, unknown>, dedupeKey: string): Promise<T | null> {
  const existing = inFlightRequests.get(dedupeKey);
  if (existing) {
    return (await existing) as T | null;
  }

  const promise = (async () => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    try {
      const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      if (!res.ok) return null;
      return (await res.json()) as T;
    } catch {
      return null;
    } finally {
      clearTimeout(timer);
      inFlightRequests.delete(dedupeKey);
    }
  })();

  inFlightRequests.set(dedupeKey, promise);
  return await promise;
}

function chunkArray<T>(arr: T[], size: number): T[][] {
  const chunks: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    chunks.push(arr.slice(i, i + size));
  }
  return chunks;
}

/**
 * Deduplicated, cached client for the central Amazon Creators API bundle endpoint.
 * Strictly fetches live ES data (price, discounts, HD photos, stock, variations).
 */
export async function fetchAmazonBundle(
  req: AmazonBundleRequest
): Promise<AmazonBundleResult> {
  const country: AmazonStoreRegion = req.country || "ES";
  const partnerTag = req.partnerTag || AMAZON_TAG_ES;

  const empty: AmazonBundleResult = {
    ok: false,
    live: false,
    country,
    partner_tag: partnerTag,
    items: {},
    searches: {},
    dimensions: [],
    variations: [],
  };

  // Modo Híbrido Estricto: only Spain (ES) uses live Creators API data
  if (country !== "ES") {
    return empty;
  }

  const cleanAsins = Array.from(
    new Set(
      (req.asins || [])
        .map((a) => extractAmazonAsin(a))
        .filter((a): a is string => Boolean(a))
    )
  );

  const cleanQueries = Array.from(
    new Set(
      (req.searchQueries || [])
        .map((q) => q.trim())
        .filter(Boolean)
    )
  );

  const cleanVarAsin = extractAmazonAsin(req.variationAsin);

  const items: Record<string, AmazonLiveProduct> = {};
  const searches: Record<string, AmazonLiveProduct[]> = {};
  let dimensions: string[] = [];
  let variations: AmazonVariationItem[] = [];

  const missingAsins: string[] = [];
  for (const asin of cleanAsins) {
    const cached = getCached(itemCache, `${country}:${partnerTag}:${asin}`);
    if (cached) {
      items[asin] = cached;
    } else {
      missingAsins.push(asin);
    }
  }

  const missingQueries: string[] = [];
  for (const q of cleanQueries) {
    const cached = getCached(searchCache, `${country}:${partnerTag}:${q.toLowerCase()}`);
    if (cached) {
      searches[q] = cached;
    } else {
      missingQueries.push(q);
    }
  }

  let needVariationAsin: string | undefined;
  if (cleanVarAsin) {
    const cachedVar = getCached(variationCache, `${country}:${partnerTag}:${cleanVarAsin}`);
    if (cachedVar) {
      dimensions = cachedVar.dimensions;
      variations = cachedVar.variations;
    } else {
      needVariationAsin = cleanVarAsin;
    }
  }

  if (missingAsins.length === 0 && missingQueries.length === 0 && !needVariationAsin) {
    const hasLive =
      Object.keys(items).length > 0 ||
      Object.values(searches).some((arr) => arr.length > 0) ||
      variations.length > 0;
    return {
      ok: true,
      live: hasLive,
      country,
      partner_tag: partnerTag,
      items,
      searches,
      dimensions,
      variations,
    };
  }

  const asinChunks = chunkArray(missingAsins, MAX_ASINS_PER_BUNDLE);
  const queryChunks = chunkArray(missingQueries, MAX_SEARCHES_PER_BUNDLE);
  const totalBatches = Math.max(asinChunks.length, queryChunks.length, needVariationAsin ? 1 : 0);

  let anyOk = false;
  let firstReason: string | undefined;

  const batchPromises = Array.from({ length: totalBatches }, (_, idx) => {
    const batchAsins = asinChunks[idx] || [];
    const batchQueries = queryChunks[idx] || [];
    const batchVar = idx === 0 ? needVariationAsin : undefined;

    const payload: Record<string, unknown> = {
      action: "bundle",
      country,
      partner_tag: partnerTag,
      asins: batchAsins,
      search_queries: batchQueries,
      ...(batchVar ? { variation_asin: batchVar } : {}),
    };

    const dedupeKey = `bundle:${country}:${partnerTag}:${batchAsins.join(",")}|${batchQueries.join("||")}|${batchVar || ""}`;
    return postAmazonApi<{
      ok?: boolean;
      live?: boolean;
      reason?: string;
      items?: Record<string, AmazonLiveProduct>;
      searches?: Record<string, AmazonLiveProduct[]>;
      dimensions?: string[];
      variations?: AmazonVariationItem[];
    }>(payload, dedupeKey);
  });

  const batchResults = await Promise.all(batchPromises);

  for (const res of batchResults) {
    if (!res) continue;
    if (res.ok) anyOk = true;
    if (!firstReason && res.reason) firstReason = res.reason;

    if (res.items && typeof res.items === "object") {
      for (const [asin, prod] of Object.entries(res.items)) {
        if (!prod) continue;
        const normalized: AmazonLiveProduct = {
          ...prod,
          detail_page_url: ensureEsPartnerTag(prod.detail_page_url, prod.asin),
        };
        items[asin] = normalized;
        setCached(itemCache, `${country}:${partnerTag}:${asin}`, normalized);
      }
    }

    if (res.searches && typeof res.searches === "object") {
      for (const [query, arr] of Object.entries(res.searches)) {
        if (!Array.isArray(arr)) continue;
        const normalizedArr = arr.map((p) => ({
          ...p,
          detail_page_url: ensureEsPartnerTag(p.detail_page_url, p.asin),
        }));
        searches[query] = normalizedArr;
        setCached(searchCache, `${country}:${partnerTag}:${query.toLowerCase()}`, normalizedArr);
        for (const p of normalizedArr) {
          if (p.asin) {
            setCached(itemCache, `${country}:${partnerTag}:${p.asin}`, p);
          }
        }
      }
    }

    if (needVariationAsin && Array.isArray(res.variations)) {
      dimensions = Array.isArray(res.dimensions) ? res.dimensions : [];
      variations = res.variations.map((v) => ({
        ...v,
        detail_page_url: ensureEsPartnerTag(v.detail_page_url, v.asin) || v.detail_page_url,
      }));
      setCached(variationCache, `${country}:${partnerTag}:${needVariationAsin}`, {
        dimensions,
        variations,
      });
    }
  }

  const hasLive =
    Object.keys(items).length > 0 ||
    Object.values(searches).some((arr) => arr.length > 0) ||
    variations.length > 0;

  return {
    ok: anyOk,
    live: hasLive,
    country,
    partner_tag: partnerTag,
    items,
    searches,
    dimensions,
    variations,
    reason: hasLive ? undefined : firstReason,
  };
}

export async function fetchAmazonVariations(
  asin: string,
  partnerTag: string = AMAZON_TAG_ES
): Promise<{ dimensions: string[]; variations: AmazonVariationItem[] }> {
  const cleanAsin = extractAmazonAsin(asin);
  if (!cleanAsin) return { dimensions: [], variations: [] };

  const cacheKey = `ES:${partnerTag}:${cleanAsin}`;
  const cached = getCached(variationCache, cacheKey);
  if (cached) return cached;

  const res = await postAmazonApi<{
    ok?: boolean;
    dimensions?: string[];
    variations?: AmazonVariationItem[];
  }>(
    {
      action: "variations",
      country: "ES",
      partner_tag: partnerTag,
      asin: cleanAsin,
    },
    `variations:${cacheKey}`
  );

  const result = {
    dimensions: Array.isArray(res?.dimensions) ? res.dimensions : [],
    variations: Array.isArray(res?.variations)
      ? res.variations.map((v) => ({
          ...v,
          detail_page_url: ensureEsPartnerTag(v.detail_page_url, v.asin) || v.detail_page_url,
        }))
      : [],
  };

  if (res?.ok) {
    setCached(variationCache, cacheKey, result);
  }
  return result;
}

export async function fetchAmazonSearch(
  keywords: string,
  limit = 4,
  partnerTag: string = AMAZON_TAG_ES
): Promise<AmazonLiveProduct[]> {
  const clean = keywords.trim();
  if (!clean) return [];

  const cacheKey = `ES:${partnerTag}:${clean.toLowerCase()}`;
  const cached = getCached(searchCache, cacheKey);
  if (cached) return cached.slice(0, limit);

  const res = await postAmazonApi<{
    ok?: boolean;
    results?: AmazonLiveProduct[];
  }>(
    {
      action: "search",
      country: "ES",
      partner_tag: partnerTag,
      keywords: clean,
      limit: Math.min(Math.max(limit, 1), 6),
    },
    `search:${cacheKey}:${limit}`
  );

  const results = Array.isArray(res?.results)
    ? res.results.map((p) => ({
        ...p,
        detail_page_url: ensureEsPartnerTag(p.detail_page_url, p.asin),
      }))
    : [];

  if (res?.ok && results.length > 0) {
    setCached(searchCache, cacheKey, results);
  }
  return results.slice(0, limit);
}
