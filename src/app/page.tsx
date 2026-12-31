import type { Metadata } from "next";
import Link from "next/link";
import {
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
  getPublishedArticleIndex,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";
import RemoteCompatibilityFinder from "@/components/RemoteCompatibilityFinder";
import SignalProtocolMatrix from "@/components/SignalProtocolMatrix";
import AmazonHomeShowcase from "@/components/AmazonHomeShowcase";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `${SITE_DOMAIN} — ¿Qué Mando Le Sirve a tu TV, Aire Acondicionado o Proyector?`,
  description:
    "Encuentra qué mando a distancia o control remoto es compatible con tu televisor, aire acondicionado, proyector, barra de sonido o TV Box. Buscador por marca y modelo, códigos universales y comparativas en Amazon.",
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: `${SITE_URL}/`,
    title: `${SITE_DOMAIN} — Buscador de Mandos Compatibles, Códigos y Comparativas`,
    description:
      "Identifica el mando OEM exacto, los códigos universales de configuración y las mejores alternativas en Amazon para Samsung, LG, Sony, Xiaomi, TCL, Hisense, Daikin, Midea y más.",
  },
};

const MARQUEE_1 = [
  "Samsung SolarCell TM2360E",
  "LG Magic Remote MR24GA",
  "Sony Bravia RMF-TX800U",
  "One For All Contour URC1210",
  "SofaBaton U2 & X1S",
  "Chunghop K-1028E (1000 en 1)",
  "BroadLink RM4 Pro IR+RF",
  "Alexa Voice Remote Pro",
];

const MARQUEE_2 = [
  "Infrarrojo IR 38 kHz",
  "Bluetooth Voz & Puntero",
  "Radiofrecuencia 433 MHz",
  "HDMI-CEC ARC / eARC",
  "Códigos 3, 4 y 5 Dígitos",
  "Matter & Apple HomeKit",
  "España · Amazon.es",
  "USA & Latam · Amazon.com",
];

const HOME_FAQS = [
  {
    q: "¿Cómo sé si mi televisor necesita un mando infrarrojo o Bluetooth?",
    a: "Haz la prueba de la cámara del móvil: apunta el extremo frontal de tu mando antiguo a la cámara de un Android (o cámara frontal de iPhone) y pulsa un botón. Si ves un destello violeta, emite infrarrojos (IR). Si el mando original tiene micrófono para voz o puntero aéreo (como LG Magic Remote, Samsung SolarCell o Xiaomi), usa Bluetooth además de IR para el encendido.",
  },
  {
    q: "¿Un mando universal barato sirve para aire acondicionado split?",
    a: "Los mandos universales de TV no sirven para climatización porque el protocolo infrarrojo del aire acondicionado envía todo el estado completo (modo, grados, velocidad y lamas) en cada pulsación. Para splits e inverters necesitas un mando universal específico de climatización como Chunghop K-1028E, KT-9018E, One For All URC1035 o un repuesto OEM de tu fabricante.",
  },
  {
    q: "¿Puedo controlar mi TV y mi aire acondicionado antiguo desde el móvil con Alexa o Google?",
    a: "Sí. Un emisor infrarrojo Wi-Fi como BroadLink RM4 Mini (o RM4 Pro si también quieres radiofrecuencia 433 MHz para ventiladores y pantallas) o SwitchBot Hub 2 (compatible con Matter y Apple HomeKit) sustituye varios mandos a la vez sin obras ni instalaciones complejas.",
  },
  {
    q: "¿Los mandos compatibles de Amazon funcionan tanto en España como en Latinoamérica?",
    a: "Sí. Los códigos infrarrojos y los perfiles Bluetooth de Samsung, LG, Sony, Xiaomi, Hisense, TCL, Daikin, Midea o Roku son compatibles a nivel internacional. En QueMandoLeSirve.com detectamos automáticamente tu región para mostrarte disponibilidad en Amazon España (amazon.es) o Amazon USA y Latinoamérica (amazon.com).",
  },
];

export default function HomePage() {
  const published = getPublishedArticleIndex();
  const featuredWithPhotos = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfos = getFeaturedInformationalArticles(8);
  const publishedSlugs = published.map((a) => a.slug);

  const countByCluster = new Map<string, number>();
  for (const a of published) {
    countByCluster.set(a.cluster, (countByCluster.get(a.cluster) || 0) + 1);
  }

  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        alternateName: SITE_DOMAIN,
        inLanguage: "es",
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        founder: {
          "@type": "Person",
          name: LEGAL_OWNER.name,
          alternateName: "Charlie Lingan",
          url: `${SITE_URL}/carlos-eden-lingan-borja/`,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />

      {/* 1. Hero + Interactive Compatibility Finder */}
      <section className="signal-stage border-b border-white/10 py-12 sm:py-16 lg:py-20">
        <div className="signal-grid" aria-hidden="true" />
        <div className="wrap relative z-10">
          <div className="max-w-4xl">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#38bdf8]/40 bg-[#0ea5e9]/15 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#38bdf8]">
              <span>España &amp; Latinoamérica</span>
              <span>·</span>
              <span>TV · Aire Acondicionado · Proyectores · Audio · Streaming</span>
            </div>

            <h1 className="mt-4 font-display text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
              Encuentra exactamente{" "}
              <span className="bg-gradient-to-r from-[#38bdf8] via-[#7dd3fc] to-[#f59e0b] bg-clip-text text-transparent">
                qué mando le sirve
              </span>{" "}
              a tu equipo sin fallar
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Identifica el código OEM original, los códigos universales de 3 a 5 dígitos y las
              mejores alternativas en Amazon para televisores, aires acondicionados, barras de
              sonido, proyectores y dispositivos multimedia.
            </p>
          </div>

          <div className="mt-8">
            <RemoteCompatibilityFinder publishedSlugs={publishedSlugs} compact />
          </div>
        </div>
      </section>

      {/* 2. Dual-Direction 60fps Marquee (prunex1.com engine) */}
      <div className="relative border-b border-slate-200 bg-white py-5">
        <div className="marquee">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track font-display text-base font-extrabold text-[#0b141e]/85"
              aria-hidden={k === 1}
            >
              {MARQUEE_1.map((t) => (
                <span key={t} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-2 w-2 rotate-45 rounded-[2px] bg-[#0ea5e9]" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="marquee reverse mt-2.5" aria-hidden="true">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0369a1]/80"
            >
              {MARQUEE_2.map((t) => (
                <span key={t} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#f59e0b]" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 2b. Live Amazon ES Star Remotes Showcase */}
      <AmazonHomeShowcase publishedSlugs={publishedSlugs} />

      {/* 3. MANDATORY FEATURED VISUAL GALLERY — 100% REAL .WEBP < 100 KB PHOTOS ONLY */}
      {featuredWithPhotos.length > 0 && (
        <section className="wrap py-16 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4" data-reveal>
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-[#e0f2fe] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#0369a1]">
                Rankings y Análisis Destacados en Amazon
              </span>
              <h2 className="mt-3 font-display text-3xl font-black text-[#0b141e] sm:text-4xl">
                Comparativas y modelos estrella analizados a fondo
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                Selección visual con nuestras principales guías de compra, duelos directos y análisis
                por código OEM verificados para España y Latinoamérica.
              </p>
            </div>
            <Link
              href="/guias/"
              className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-extrabold text-[#0b141e] hover:border-[#0ea5e9] hover:text-[#0369a1] transition-colors"
            >
              Ver todas las guías ({published.length}) →
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredWithPhotos.map((item, idx) => (
              <Link
                key={item.slug}
                href={`/${item.slug}/`}
                className="remote-card spot group flex flex-col overflow-hidden"
                data-reveal
                data-reveal-delay={String(idx % 4)}
              >
                <div className="relative aspect-[3/2] w-full overflow-hidden bg-[#0b141e]">
                  <img
                    src={item.image!}
                    alt={item.imageAlt || item.title}
                    width={item.imageWidth || 840}
                    height={item.imageHeight || 560}
                    loading={idx < 4 ? "eager" : "lazy"}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#0b141e]/85 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#38bdf8] backdrop-blur-xs">
                    {item.transactionalSubtype
                      ? SUBTYPE_LABELS[item.transactionalSubtype]
                      : "Análisis"}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="font-display text-base font-extrabold leading-snug text-[#0b141e] group-hover:text-[#0369a1] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 flex-1 text-xs leading-relaxed text-slate-600">
                    {item.metaDescription}
                  </p>
                  <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5 font-mono text-[11px]">
                    <span className="text-slate-400">{item.readTime}</span>
                    <span className="font-bold text-[#0369a1]">Ver comparativa →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 4. Interactive Signal Protocol Matrix (prunex1.com high-retention dark section) */}
      <SignalProtocolMatrix />

      {/* 5. Six Cluster Hubs */}
      <section className="wrap py-16 sm:py-20">
        <div className="max-w-2xl" data-reveal>
          <span className="inline-block rounded-full bg-amber-100 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-amber-900">
            Directorio por Tipo de Equipo
          </span>
          <h2 className="mt-3 font-display text-3xl font-black text-[#0b141e] sm:text-4xl">
            Explora nuestras 6 áreas especializadas
          </h2>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CLUSTERS.map((c, idx) => (
            <Link
              key={c.id}
              href={`/categoria/${c.id}/`}
              className="remote-card spot group flex flex-col p-6"
              data-reveal
              data-reveal-delay={String(idx % 3)}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0b141e] text-2xl shadow-sm">
                  {c.icon}
                </span>
                <span className="rounded-full bg-slate-100 px-3 py-1 font-mono text-[11px] font-bold text-slate-600">
                  {countByCluster.get(c.id) || 0} guías activas
                </span>
              </div>
              <h3 className="mt-4 font-display text-xl font-extrabold text-[#0b141e] group-hover:text-[#0369a1] transition-colors">
                {c.name}
              </h3>
              <p className="mt-1 font-mono text-[11px] font-semibold text-[#0369a1]">{c.badge}</p>
              <p className="mt-2.5 flex-1 text-xs leading-relaxed text-slate-600">
                {c.description}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 font-mono text-xs font-extrabold text-[#0b141e] group-hover:text-[#0369a1]">
                Entrar a la categoría →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. Featured Informational Troubleshooting & Codes Guides (Zero Image Clean Typographic Cards) */}
      {featuredInfos.length > 0 && (
        <section className="border-y border-slate-200 bg-white py-16 sm:py-20">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4" data-reveal>
              <div className="max-w-2xl">
                <span className="inline-block rounded-full bg-[#e0f2fe] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#0369a1]">
                  Códigos, Sincronización y Reparación
                </span>
                <h2 className="mt-3 font-display text-3xl font-black text-[#0b141e] sm:text-4xl">
                  Guías técnicas para programar y rescatar tu mando
                </h2>
              </div>
              <Link
                href="/guias/"
                className="text-xs font-extrabold text-[#0369a1] hover:underline"
              >
                Explorar archivo completo →
              </Link>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {featuredInfos.map((info) => (
                <Link
                  key={info.slug}
                  href={`/${info.slug}/`}
                  className="remote-card spot group flex flex-col p-5"
                >
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0369a1]">
                    Guía práctica · {info.readTime}
                  </span>
                  <h3 className="mt-2 font-display text-base font-extrabold leading-snug text-[#0b141e] group-hover:text-[#0369a1] transition-colors">
                    {info.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 flex-1 text-xs leading-relaxed text-slate-600">
                    {info.metaDescription}
                  </p>
                  <span className="mt-3 font-mono text-[11px] font-bold text-[#0b141e] group-hover:text-[#0369a1]">
                    Ver solución paso a paso →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. Home FAQs + E-E-A-T Editorial Standard */}
      <section className="wrap py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal>
            <span className="inline-block rounded-full bg-slate-200 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-slate-700">
              Preguntas Frecuentes
            </span>
            <h2 className="mt-3 font-display text-3xl font-black text-[#0b141e]">
              Dudas clave antes de sustituir tu control remoto
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Nuestro equipo verifica códigos OEM, frecuencias IR/RF y emparejamiento Bluetooth para
              que compres una sola vez y funcione desde el primer minuto.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/sobre-nosotros/"
                className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-[#0b141e] hover:border-[#0ea5e9]"
              >
                Metodología editorial
              </Link>
              <Link
                href="/carlos-eden-lingan-borja/"
                className="rounded-xl bg-[#0b141e] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#0369a1]"
              >
                Sobre el fundador
              </Link>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-7">
            {HOME_FAQS.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-2xl border border-slate-200 bg-white p-5 open:border-[#0ea5e9]/60"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-display text-base font-extrabold text-[#0b141e]">
                  <span>{faq.q}</span>
                  <span className="font-mono text-[#0ea5e9] group-open:rotate-45 transition-transform">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
