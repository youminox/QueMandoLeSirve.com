"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  DEVICE_CATEGORIES,
  REMOTE_FINDER_DB,
  type DeviceCategoryId,
  type RemoteMatchEntry,
} from "@/lib/remote-finder-data";
import AmazonButton from "@/components/AmazonButton";
import { openChat, PREFILL_FINDER_EVENT } from "@/lib/chat-constants";

export default function RemoteCompatibilityFinder({
  publishedSlugs = [],
  compact = false,
}: {
  publishedSlugs?: string[];
  compact?: boolean;
}) {
  const [category, setCategory] = useState<DeviceCategoryId>("tv");
  const [selectedBrand, setSelectedBrand] = useState<string>("Samsung");
  const [selectedEntryId, setSelectedEntryId] = useState<string>("samsung-qled-oled-2022-2025");
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const publishedSet = useMemo(() => new Set(publishedSlugs), [publishedSlugs]);

  useEffect(() => {
    const onPrefill = (ev: Event) => {
      const detail = (ev as CustomEvent<{ deviceType?: string; brand?: string }>).detail;
      if (detail?.deviceType) {
        const cat = detail.deviceType as DeviceCategoryId;
        if (DEVICE_CATEGORIES.some((c) => c.id === cat)) {
          setCategory(cat);
        }
      }
      if (detail?.brand) {
        setSelectedBrand(detail.brand);
      }
    };
    window.addEventListener(PREFILL_FINDER_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_FINDER_EVENT, onPrefill);
  }, []);

  const searchMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return REMOTE_FINDER_DB.filter((item) => {
      const hay = `${item.brand} ${item.seriesLabel} ${item.exampleModels} ${item.oemRemoteCode} ${item.oemRemoteName}`.toLowerCase();
      return hay.includes(q);
    }).slice(0, 6);
  }, [searchQuery]);

  const brandsInCategory = useMemo(() => {
    const list = REMOTE_FINDER_DB.filter((e) => e.category === category);
    return Array.from(new Set(list.map((e) => e.brand)));
  }, [category]);

  const entriesForBrand = useMemo(() => {
    return REMOTE_FINDER_DB.filter((e) => e.category === category && e.brand === selectedBrand);
  }, [category, selectedBrand]);

  const activeEntry: RemoteMatchEntry = useMemo(() => {
    if (searchQuery.trim().length >= 2 && searchMatches.length > 0) {
      const explicit = searchMatches.find((m) => m.id === selectedEntryId);
      return explicit || searchMatches[0];
    }
    const found = entriesForBrand.find((e) => e.id === selectedEntryId);
    if (found) return found;
    if (entriesForBrand[0]) return entriesForBrand[0];
    return REMOTE_FINDER_DB.find((e) => e.category === category) || REMOTE_FINDER_DB[0];
  }, [searchQuery, searchMatches, entriesForBrand, selectedEntryId, category]);

  function handleCategoryChange(nextCat: DeviceCategoryId) {
    setSearchQuery("");
    setCategory(nextCat);
    const firstInCat = REMOTE_FINDER_DB.find((e) => e.category === nextCat);
    if (firstInCat) {
      setSelectedBrand(firstInCat.brand);
      setSelectedEntryId(firstInCat.id);
    }
  }

  function handleBrandChange(nextBrand: string) {
    setSearchQuery("");
    setSelectedBrand(nextBrand);
    const first = REMOTE_FINDER_DB.find((e) => e.category === category && e.brand === nextBrand);
    if (first) setSelectedEntryId(first.id);
  }

  function handleCopy(code: string) {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(null), 1600);
    }
  }

  const hasPublishedGuide = activeEntry.guideSlug && publishedSet.has(activeEntry.guideSlug);

  return (
    <div
      id="buscador-mandos"
      className={`rounded-3xl border border-white/15 bg-[#101c2a]/95 text-white shadow-2xl backdrop-blur-md ${
        compact ? "p-5 sm:p-7" : "p-6 sm:p-8"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0ea5e9]/20 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#38bdf8]">
            <span>🔍</span>
            <span>Buscador Interactivo de Compatibilidad</span>
          </span>
          <h2 className="mt-2 font-display text-xl font-extrabold text-white sm:text-2xl">
            Identifica qué mando sirve para tu equipo y sus códigos
          </h2>
        </div>
        <div className="w-full sm:w-72">
          <label htmlFor="remote-quick-search" className="sr-only">
            Buscar por modelo o código
          </label>
          <input
            id="remote-quick-search"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar modelo (ej. OLED C3, QLED, Daikin, HY300)..."
            className="w-full rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 text-xs text-white placeholder:text-slate-400 outline-none focus:border-[#38bdf8]"
          />
        </div>
      </div>

      {/* Category Tabs */}
      <div className="mt-4 flex flex-wrap gap-2">
        {DEVICE_CATEGORIES.map((cat) => {
          const active = !searchQuery.trim() && category === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryChange(cat.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold transition-all cursor-pointer ${
                active
                  ? "bg-[#0ea5e9] text-white shadow-md"
                  : "border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Search Matches Pill Bar OR Brand + Model Selectors */}
      {searchQuery.trim().length >= 2 ? (
        <div className="mt-4">
          {searchMatches.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {searchMatches.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelectedEntryId(m.id)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    activeEntry.id === m.id
                      ? "bg-[#f59e0b] text-[#0b141e]"
                      : "border border-white/15 bg-white/5 text-slate-200 hover:bg-white/10"
                  }`}
                >
                  {m.brand} — {m.seriesLabel}
                </button>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-amber-400/30 bg-amber-500/10 p-3.5 text-xs text-amber-200 flex flex-wrap items-center justify-between gap-2">
              <span>
                No encontramos una coincidencia exacta para «{searchQuery}» en el catálogo rápido.
                Consulta al Asesor Técnico Online con el modelo exacto de tu etiqueta trasera.
              </span>
              <button
                type="button"
                onClick={() =>
                  openChat(`¿Qué mando compatible y qué códigos universales sirven para mi equipo ${searchQuery}?`)
                }
                className="rounded-lg bg-[#f59e0b] px-3 py-1.5 font-bold text-[#0b141e] cursor-pointer"
              >
                Preguntar al Asesor IA
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor="finder-brand-select"
              className="block font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400"
            >
              1. Selecciona la marca de tu equipo
            </label>
            <select
              id="finder-brand-select"
              value={selectedBrand}
              onChange={(e) => handleBrandChange(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0b141e] px-3.5 py-2.5 text-sm font-semibold text-white outline-none focus:border-[#38bdf8]"
            >
              {brandsInCategory.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="finder-series-select"
              className="block font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400"
            >
              2. Serie, gama o año aproximado
            </label>
            <select
              id="finder-series-select"
              value={activeEntry.id}
              onChange={(e) => setSelectedEntryId(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0b141e] px-3.5 py-2.5 text-sm font-semibold text-white outline-none focus:border-[#38bdf8]"
            >
              {entriesForBrand.map((entry) => (
                <option key={entry.id} value={entry.id}>
                  {entry.seriesLabel}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Result Diagnostic Panel */}
      <div className="mt-5 grid gap-4 lg:grid-cols-12">
        {/* Column 1: Exact OEM / Replacement */}
        <div className="rounded-2xl border border-[#38bdf8]/35 bg-[#0b141e]/90 p-5 lg:col-span-6">
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-full bg-[#0ea5e9]/20 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#38bdf8]">
              Mando Directo / Original Recomendado
            </span>
            <span className="font-mono text-[11px] text-slate-400">{activeEntry.years}</span>
          </div>

          <h3 className="mt-2.5 font-display text-lg font-extrabold text-white">
            {activeEntry.oemRemoteName}
          </h3>
          <p className="mt-1 font-mono text-xs font-bold text-[#f59e0b]">
            Código OEM: {activeEntry.oemRemoteCode}
          </p>
          <p className="mt-2 text-xs text-slate-300">
            <strong className="text-white">Protocolo:</strong> {activeEntry.signalType}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            <strong className="text-slate-200">Modelos ejemplo:</strong> {activeEntry.exampleModels}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <AmazonButton
              spec={{ queryES: activeEntry.oemQueryES, queryUS: activeEntry.oemQueryUS }}
              label="Ver mando exacto"
              showRegionToggle
            />
          </div>
        </div>

        {/* Column 2: Universal Alternative & Codes */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 lg:col-span-6">
          <span className="rounded-full bg-amber-500/20 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-amber-300">
            Alternativa Universal + Códigos
          </span>

          <h3 className="mt-2.5 font-display text-base font-extrabold text-white">
            {activeEntry.universalName}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-300">
            {activeEntry.universalNote}
          </p>

          <div className="mt-3">
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Códigos universales de configuración (pulsa para copiar)
            </p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {activeEntry.universalCodes.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => handleCopy(code)}
                  className="rounded-lg border border-[#38bdf8]/35 bg-[#0b141e] px-2.5 py-1 font-mono text-xs font-bold text-[#38bdf8] hover:bg-[#0ea5e9] hover:text-white transition-colors cursor-pointer"
                >
                  {copiedCode === code ? "✓ Copiado" : code}
                </button>
              ))}
            </div>
          </div>

          <p className="mt-3 rounded-xl border border-white/10 bg-black/25 p-2.5 text-[11px] leading-relaxed text-slate-300">
            <strong className="text-[#38bdf8]">Sincronización:</strong> {activeEntry.pairingTip}
          </p>

          <div className="mt-3.5 flex flex-wrap items-center gap-2">
            <AmazonButton
              spec={{
                queryES: activeEntry.universalQueryES,
                queryUS: activeEntry.universalQueryUS,
              }}
              label="Ver alternativa universal"
              variant="secondary"
            />
            {hasPublishedGuide ? (
              <Link
                href={`/${activeEntry.guideSlug}/`}
                className="inline-flex items-center gap-1 rounded-xl border border-white/20 px-3 py-2 text-xs font-bold text-white hover:border-[#38bdf8] hover:text-[#38bdf8] transition-colors"
              >
                Leer análisis completo →
              </Link>
            ) : (
              <Link
                href={`/categoria/${activeEntry.clusterSlug}/`}
                className="inline-flex items-center gap-1 rounded-xl border border-white/20 px-3 py-2 text-xs font-bold text-white hover:border-[#38bdf8] hover:text-[#38bdf8] transition-colors"
              >
                Ver guías de esta categoría →
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
