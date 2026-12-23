"use client";

import { useState } from "react";
import Link from "next/link";

const PROTOCOLS = [
  {
    id: "ir",
    code: "IR · 38 kHz",
    name: "Infrarrojo (IR Clásico)",
    icon: "🔴",
    range: "7 a 12 metros (línea de visión)",
    battery: "12 a 24 meses (2× AAA alcalinas)",
    howToCheck:
      "Apunta el extremo frontal del mando a la cámara de tu teléfono Android (o cámara frontal de iPhone) y pulsa cualquier tecla: verás un destello violeta.",
    bestFor:
      "Televisores clásicos, aires acondicionados split, barras de sonido ópticas, decodificadores TDT y proyectores.",
    warning:
      "No atraviesa puertas de madera ni muebles cerrados. Si quieres controlar equipos ocultos necesitas un repetidor IR o un Hub Wi-Fi.",
    clusterHref: "/categoria/mandos-universales/",
  },
  {
    id: "ble",
    code: "BLE · Voz / Puntero",
    name: "Bluetooth (Smart TV y Streaming)",
    icon: "🔵",
    range: "10 metros en 360° (sin apuntar)",
    battery: "4 a 10 meses (o carga solar / USB-C)",
    howToCheck:
      "Funciona aunque apuntes hacia el techo o detrás de un cojín y suele incluir botón de micrófono para Google Assistant, Alexa o puntero aéreo.",
    bestFor:
      "Samsung SolarCell/One Remote, LG Magic Remote, Sony Bravia Google TV, Xiaomi TV, Fire TV Stick, Chromecast y Apple TV.",
    warning:
      "Un mando universal económico de solo infrarrojos NO maneja el micrófono ni el puntero aéreo: para eso necesitas repuesto OEM o híbrido Bluetooth (SofaBaton U2/X1S).",
    clusterHref: "/categoria/mandos-tv/",
  },
  {
    id: "rf",
    code: "RF · 433 MHz",
    name: "Radiofrecuencia (RF 433 MHz)",
    icon: "📡",
    range: "15 a 30 metros (atraviesa paredes)",
    battery: "12 a 18 meses",
    howToCheck:
      "No emite luz en la cámara del móvil y suele controlar ventiladores de techo, pantallas de proyección motorizadas, toldos o enchufes.",
    bestFor:
      "Ventiladores de techo con luz, pantallas de cine motorizadas y persianas de código fijo 433 MHz (clonables con BroadLink RM4 Pro).",
    warning:
      "Las puertas de garaje modernas usan código rodante (Rolling Code) encriptado y NO pueden clonarse con un hub domótico estándar.",
    clusterHref: "/categoria/mandos-inteligentes-wifi/",
  },
  {
    id: "cec",
    code: "HDMI-CEC · ARC",
    name: "Control por Cable HDMI-CEC",
    icon: "🔌",
    range: "Directo por el cable HDMI",
    battery: "Usa el mando principal de tu TV",
    howToCheck:
      "Busca en los ajustes del televisor el nombre comercial de tu marca: Anynet+ (Samsung), Simplink (LG), Bravia Sync (Sony), EasyLink (Philips) o T-Link (TCL).",
    bestFor:
      "Subir el volumen de tu barra de sonido HDMI ARC/eARC y manejar Fire TV, Apple TV, Chromecast o consolas sin cambiar de mando.",
    warning:
      "No funciona si tu barra de sonido está conectada únicamente por cable óptico Toslink (en ese caso usa aprendizaje IR).",
    clusterHref: "/categoria/mandos-proyectores-sonido/",
  },
  {
    id: "wifi",
    code: "Wi-Fi · Matter",
    name: "Hub Inteligente Wi-Fi + App / Voz",
    icon: "🏠",
    range: "Control mundial desde el móvil",
    battery: "Alimentación USB permanente",
    howToCheck:
      "Un emisor 360° (BroadLink RM4, SwitchBot Hub 2, Sensibo Sky o Tado° V3+) replica las señales IR/RF de tus aparatos y las conecta a Alexa, Google Home y Siri.",
    bestFor:
      "Encender el aire acondicionado antes de llegar a casa, rutinas «Modo Cine» y unificar TV + clima + ventilador desde el teléfono.",
    warning:
      "Requiere red Wi-Fi de 2.4 GHz y ubicación con línea de visión despejada hacia el televisor y el split.",
    clusterHref: "/categoria/mandos-inteligentes-wifi/",
  },
];

export default function SignalProtocolMatrix() {
  const [selectedId, setSelectedId] = useState("ir");
  const current = PROTOCOLS.find((p) => p.id === selectedId) || PROTOCOLS[0];

  return (
    <section className="signal-stage py-20">
      <div className="signal-grid" aria-hidden="true" />
      <div className="wrap relative z-10">
        <div className="max-w-2xl" data-reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#38bdf8]/35 bg-[#0ea5e9]/15 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#38bdf8]">
            Diagnóstico Técnico en 30 Segundos
          </span>
          <h2 className="mt-3 font-display text-3xl font-black text-white sm:text-4xl">
            Cómo saber qué tecnología usa tu equipo antes de comprar
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            El 70% de las devoluciones en Amazon ocurren por confundir un mando infrarrojo con uno
            Bluetooth o radiofrecuencia. Selecciona cada protocolo para ver cómo comprobarlo en casa.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-2.5 lg:col-span-5">
            {PROTOCOLS.map((p) => {
              const active = p.id === current.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedId(p.id)}
                  className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left transition-all cursor-pointer ${
                    active
                      ? "border-[#38bdf8] bg-[#0ea5e9]/15 text-white shadow-lg"
                      : "border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/[0.07]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl" aria-hidden="true">
                      {p.icon}
                    </span>
                    <div>
                      <p className="font-display text-sm font-extrabold text-white">{p.name}</p>
                      <p className="font-mono text-[11px] text-[#38bdf8]">{p.code}</p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-slate-400">{active ? "●" : "→"}</span>
                </button>
              );
            })}
          </div>

          <div className="rounded-3xl border border-white/15 bg-[#101d2c]/95 p-6 sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <span className="text-3xl">{current.icon}</span>
                <div>
                  <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#38bdf8]">
                    {current.code}
                  </p>
                  <h3 className="font-display text-2xl font-black text-white">{current.name}</h3>
                </div>
              </div>
              <Link
                href={current.clusterHref}
                className="rounded-xl bg-[#f59e0b] px-4 py-2 text-xs font-extrabold text-[#0b141e] hover:bg-[#fbbf24] transition-colors"
              >
                Explorar mandos compatibles →
              </Link>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Alcance real
                </p>
                <p className="mt-1 text-sm font-bold text-white">{current.range}</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Autonomía típica
                </p>
                <p className="mt-1 text-sm font-bold text-white">{current.battery}</p>
              </div>
            </div>

            <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-slate-300">
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#38bdf8]">
                  Cómo identificarlo en casa
                </p>
                <p className="mt-1">{current.howToCheck}</p>
              </div>
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                  Dónde se usa habitualmente
                </p>
                <p className="mt-1">{current.bestFor}</p>
              </div>
              <div className="rounded-2xl border border-amber-400/30 bg-amber-500/10 p-4 text-xs text-amber-100">
                <strong className="font-mono uppercase tracking-wider text-amber-300">
                  Error frecuente a evitar:{" "}
                </strong>
                {current.warning}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
