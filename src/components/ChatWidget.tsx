"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";
import {
  detectUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import { formatAmazonFetchedAt } from "@/lib/amazon-creators-client";

interface ChatRecommendedProduct {
  title: string;
  badge?: string | null;
  reason?: string | null;
  asin?: string | null;
  url: string;
  image_url?: string | null;
  price_display?: string | null;
  list_price_display?: string | null;
  savings_percentage?: number | null;
  in_stock?: boolean | null;
  is_out_of_stock?: boolean | null;
  live?: boolean;
  region?: AmazonStoreRegion;
  fetched_at?: string | null;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  recommended_products?: ChatRecommendedProduct[];
}

const DEFAULT_WELCOME =
  "¡Hola! Soy el asesor técnico de QueMandoLeSirve.com. Dime la marca y el modelo de tu televisor, aire acondicionado, proyector, barra de sonido o TV Box y te digo qué mando compatible, código universal o alternativa inteligente le sirve.";

const INITIAL_SUGGESTIONS = [
  "¿Qué mando Magic Remote sirve para mi TV LG?",
  "¿Cómo programar un Chunghop K-1028E en mi aire acondicionado?",
  "¿BroadLink RM4 Mini o RM4 Pro para controlar TV y split?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: DEFAULT_WELCOME },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState<string>("qmls-visitor");
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegion = (ev: Event) => {
      const detail = (ev as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setRegion(detail);
    };
    window.addEventListener("qmls-region-change", onRegion);

    try {
      let vid = localStorage.getItem("qmls_visitor_id");
      if (!vid) {
        vid = `qmls-${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem("qmls_visitor_id", vid);
      }
      setVisitorId(vid);
    } catch {
      // ignore storage errors
    }

    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && d?.config?.welcome_message) {
          setMessages([{ role: "assistant", content: d.config.welcome_message }]);
        }
      })
      .catch(() => {});

    const onOpenEvent = (ev: Event) => {
      const custom = ev as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom?.detail?.prompt) setInput(custom.detail.prompt);
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    return () => {
      window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
      window.removeEventListener("qmls-region-change", onRegion);
    };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  function trackProductClick(prod: ChatRecommendedProduct) {
    try {
      const payload = JSON.stringify({
        action: "track_click",
        session_id: sessionId,
        visitor_id: visitorId,
        article_slug: prod.asin || "chat-product",
        article_title: prod.title,
        category: "chat_product",
        target_url: prod.url,
        page_url: window.location.href,
      });
      fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        keepalive: true,
      }).catch(() => {});
    } catch {
      // never block click
    }
  }

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    const currentRegion = detectUserAmazonRegion();
    setRegion(currentRegion);
    setMessages((prev) => [...prev, { role: "user", content: clean }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorId,
          session_id: sessionId,
          page_url: window.location.href,
          region: currentRegion,
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.ok) {
        if (data.session_id) setSessionId(data.session_id);
        const recProducts: ChatRecommendedProduct[] = Array.isArray(data.recommended_products)
          ? data.recommended_products
          : [];
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: data.reply,
            recommended_products: recProducts,
          },
        ]);
        if (Array.isArray(data.suggested_options) && data.suggested_options.length > 0) {
          setSuggestions(data.suggested_options);
        }
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "No pude responder en este instante. Prueba en unos segundos o consulta nuestro Buscador Interactivo por Marca y Modelo arriba.",
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Error temporal de conexión. Mientras tanto, usa el Buscador Interactivo de Mandos Compatibles para ver el modelo y los códigos exactos.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {open ? (
        <div className="flex h-[540px] w-[375px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-[#0b141e] px-4 py-3 text-white">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0ea5e9] font-mono text-xs font-black text-white">
                IR
              </span>
              <div>
                <p className="font-display text-sm font-extrabold leading-tight">
                  Asesor QueMandoLeSirve
                </p>
                <p className="font-mono text-[10px] text-[#38bdf8]">
                  En línea · Compatibilidad, Códigos e IR/BT · {region === "ES" ? "🇪🇸 ES" : "🌎 US"}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar chat"
              className="rounded-lg px-2 py-1 text-xs text-slate-300 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-slate-50 p-3.5 text-xs">
            {messages.map((m, idx) => {
              const products = m.recommended_products || [];
              const firstLiveFetched = products.find(
                (p) => p.region === "ES" && p.live && p.price_display && p.fetched_at
              )?.fetched_at;

              return (
                <div key={idx} className="space-y-2">
                  <div
                    className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 leading-relaxed whitespace-pre-wrap ${
                        m.role === "user"
                          ? "bg-[#0b141e] text-white"
                          : "border border-slate-200 bg-white text-slate-800 shadow-xs"
                      }`}
                    >
                      {m.content}
                    </div>
                  </div>

                  {m.role === "assistant" && products.length > 0 && (
                    <div className="space-y-2 pl-1">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                        Mandos compatibles recomendados en Amazon
                      </p>
                      {products.map((prod, pIdx) => {
                        const showEsLivePrice =
                          prod.region === "ES" &&
                          prod.live === true &&
                          Boolean(prod.price_display);
                        const storeName = prod.region === "US" ? "Amazon.com" : "Amazon.es";

                        return (
                          <div
                            key={`${prod.asin || prod.title}-${pIdx}`}
                            className="flex gap-2.5 rounded-xl border border-slate-200 bg-white p-2.5 shadow-2xs"
                          >
                            {prod.image_url && (
                              <a
                                href={prod.url}
                                target="_blank"
                                rel="nofollow sponsored noopener noreferrer"
                                onClick={() => trackProductClick(prod)}
                                className="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white p-1"
                              >
                                <img
                                  src={prod.image_url}
                                  alt={prod.title}
                                  loading="lazy"
                                  className="max-h-full max-w-full object-contain"
                                />
                              </a>
                            )}

                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-1">
                                {prod.badge && (
                                  <span className="rounded-full bg-[#e0f2fe] px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-[#0369a1]">
                                    {prod.badge}
                                  </span>
                                )}
                                {showEsLivePrice && prod.in_stock && !prod.is_out_of_stock && (
                                  <span className="font-mono text-[9px] font-bold text-emerald-700">
                                    ✓ En stock
                                  </span>
                                )}
                                {prod.region === "ES" && prod.live && prod.is_out_of_stock && (
                                  <span className="font-mono text-[9px] font-bold text-amber-700">
                                    Sin stock
                                  </span>
                                )}
                              </div>

                              <p className="mt-1 line-clamp-2 font-display text-xs font-extrabold leading-snug text-[#0b141e]">
                                {prod.title}
                              </p>

                              {prod.reason && (
                                <p className="mt-0.5 line-clamp-2 text-[10px] leading-snug text-slate-600">
                                  {prod.reason}
                                </p>
                              )}

                              {showEsLivePrice && (
                                <div className="mt-1.5 flex flex-wrap items-baseline gap-1.5">
                                  <span className="font-display text-sm font-black text-[#0b141e]">
                                    {prod.price_display}
                                  </span>
                                  {prod.list_price_display &&
                                    prod.list_price_display !== prod.price_display && (
                                      <span className="font-mono text-[10px] text-slate-400 line-through">
                                        {prod.list_price_display}
                                      </span>
                                    )}
                                  {typeof prod.savings_percentage === "number" &&
                                    prod.savings_percentage > 0 && (
                                      <span className="rounded bg-emerald-600 px-1.5 py-0.5 font-mono text-[9px] font-extrabold text-white">
                                        -{prod.savings_percentage}%
                                      </span>
                                    )}
                                </div>
                              )}

                              <div className="mt-2">
                                <a
                                  href={prod.url}
                                  target="_blank"
                                  rel="nofollow sponsored noopener noreferrer"
                                  onClick={() => trackProductClick(prod)}
                                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#f59e0b] px-2.5 py-1 text-[10px] font-extrabold text-[#0b141e] hover:bg-[#fbbf24] transition-colors"
                                >
                                  <span>
                                    {showEsLivePrice ? "Ver oferta" : "Ver precio"}
                                  </span>
                                  <span className="rounded bg-black/10 px-1 py-0.5 font-mono text-[9px]">
                                    {storeName}
                                  </span>
                                </a>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                      {firstLiveFetched && (
                        <p className="px-1 font-mono text-[9px] text-slate-400">
                          Precios Amazon.es actualizados el {formatAmazonFetchedAt(firstLiveFetched)}.
                          Sujetos a cambios.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-slate-200 bg-white px-3.5 py-2 text-slate-500">
                  Verificando compatibilidad, códigos y stock en Amazon...
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {suggestions.length > 0 && (
            <div className="flex flex-wrap gap-1.5 border-t border-slate-200 bg-white px-3 py-2">
              {suggestions.slice(0, 3).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => sendMessage(s)}
                  className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[10px] font-medium text-slate-700 hover:border-[#0ea5e9] hover:text-[#0369a1] cursor-pointer text-left"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-slate-200 bg-white p-2.5">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ej: Mando para TV LG OLED55C3 o aire Daikin..."
              className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-xs text-slate-800 outline-none focus:border-[#0ea5e9]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-xl bg-[#0ea5e9] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#0284c7] disabled:opacity-50 cursor-pointer"
            >
              Enviar
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2.5 rounded-full bg-[#0b141e] px-4 py-3 text-xs font-extrabold text-white shadow-xl border border-[#38bdf8]/40 hover:bg-[#132030] transition-transform hover:-translate-y-0.5 cursor-pointer"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0ea5e9] text-[11px]">
            💬
          </span>
          <span>¿Qué mando le sirve?</span>
        </button>
      )}
    </div>
  );
}
