"use client";

import Link from "next/link";
import { useState } from "react";
import { CLUSTERS, SITE_DOMAIN } from "@/lib/site";
import { openChat } from "@/lib/chat-constants";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0b141e]/95 text-white backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#0ea5e9] to-[#0369a1] font-mono text-sm font-black text-white shadow-md">
            IR
          </span>
          <div>
            <span className="block font-display text-base font-extrabold tracking-tight text-white group-hover:text-[#38bdf8] transition-colors">
              {SITE_DOMAIN}
            </span>
            <span className="hidden sm:block font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Guía de Mandos Compatibles &amp; Códigos
            </span>
          </div>
        </Link>

        <nav aria-label="Navegación principal" className="hidden items-center gap-1 lg:flex">
          <Link
            href="/buscador/"
            className="rounded-lg bg-[#0ea5e9]/15 px-3 py-1.5 text-xs font-bold text-[#38bdf8] border border-[#0ea5e9]/30 hover:bg-[#0ea5e9]/25 transition-colors"
          >
            🔍 Buscador Marca/Modelo
          </Link>
          {CLUSTERS.slice(0, 4).map((c) => (
            <Link
              key={c.id}
              href={`/categoria/${c.id}/`}
              className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/10 hover:text-white transition-colors"
            >
              {c.shortName}
            </Link>
          ))}
          <Link
            href="/guias/"
            className="rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/10 hover:text-white transition-colors"
          >
            Todas las Guías
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => openChat()}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-[#f59e0b] px-3.5 py-2 text-xs font-extrabold text-[#0b141e] hover:bg-[#fbbf24] transition-colors cursor-pointer"
          >
            <span>💬</span>
            <span>Asesor Online</span>
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Abrir menú"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white lg:hidden"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 bg-[#0b141e] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-2">
            <Link
              href="/buscador/"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl bg-[#0ea5e9]/20 px-3.5 py-2.5 text-sm font-bold text-[#38bdf8]"
            >
              🔍 Buscador Interactivo por Marca y Modelo
            </Link>
            {CLUSTERS.map((c) => (
              <Link
                key={c.id}
                href={`/categoria/${c.id}/`}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-3.5 py-2 text-sm font-medium text-slate-200 hover:bg-white/10"
              >
                {c.icon} {c.name}
              </Link>
            ))}
            <Link
              href="/guias/"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl px-3.5 py-2 text-sm font-medium text-slate-200 hover:bg-white/10"
            >
              📚 Todas las Guías y Comparativas
            </Link>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                openChat();
              }}
              className="mt-1 rounded-xl bg-[#f59e0b] px-3.5 py-2.5 text-left text-sm font-extrabold text-[#0b141e]"
            >
              💬 Consultar al Asesor Técnico Online
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
