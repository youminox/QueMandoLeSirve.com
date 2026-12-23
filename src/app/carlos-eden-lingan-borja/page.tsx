import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

const CANONICAL_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: `Carlos Eden Lingan Borja (Charlie Lingan) — Propietario de ${SITE_DOMAIN}`,
  description:
    "Conoce a Carlos Eden Lingan Borja (Charlie Lingan), propietario legal, fundador y director editorial de QueMandoLeSirve.com, nuestra misión en compatibilidad de mandos a distancia y contacto oficial.",
  alternates: { canonical: CANONICAL_URL },
  openGraph: {
    type: "profile",
    locale: "es_ES",
    url: CANONICAL_URL,
    title: `Carlos Eden Lingan Borja (Charlie Lingan) — Fundador de ${SITE_DOMAIN}`,
    description:
      "Identidad oficial del propietario legal y director editorial de QueMandoLeSirve.com, trayectoria empresarial y canal de contacto directo.",
  },
  robots: { index: true, follow: true },
};

const ownerProfileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: CANONICAL_URL,
  name: `Carlos Eden Lingan Borja — Propietario y Director Editorial de ${SITE_DOMAIN}`,
  inLanguage: "es",
  isPartOf: {
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
  },
  mainEntity: {
    "@type": "Person",
    name: "Carlos Eden Lingan Borja",
    alternateName: "Charlie Lingan",
    email: "info@charlielingan.com",
    url: "https://charlielingan.com",
    sameAs: ["https://charlielingan.com"],
    jobTitle: "Fundador, Propietario Legal y Director Editorial",
    description:
      "Emprendedor digital y responsable editorial de QueMandoLeSirve.com, impulsor de marcas y operaciones empresariales como You Minox, Venzzio y Proflimsa.",
  },
};

const VENTURES = [
  {
    name: "You Minox",
    focus: "Comercio electrónico especializado y posicionamiento de marca",
    detail:
      "Experiencia directa en catálogo especializado, logística comercial y comunicación clara orientada a resolver problemas reales del comprador.",
  },
  {
    name: "Venzzio",
    focus: "Desarrollo de marca propia y control de especificaciones",
    detail:
      "Proyecto centrado en propuesta de valor, validación técnica de producto y estándares consistentes de experiencia de usuario.",
  },
  {
    name: "Proflimsa",
    focus: "Gestión empresarial y soluciones profesionales",
    detail:
      "Trayectoria operativa en suministro confiable, atención corporativa y rigor administrativo en entornos exigentes.",
  },
];

export default function OwnerProfilePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ownerProfileSchema) }}
      />

      {/* Hero Band */}
      <section className="signal-stage border-b border-white/10 py-14 sm:py-20">
        <div className="signal-grid" aria-hidden="true" />
        <div className="wrap relative z-10">
          <nav aria-label="Ruta de navegación" className="font-mono text-xs text-slate-400">
            <Link href="/" className="hover:text-[#38bdf8] transition-colors">
              Inicio
            </Link>
            <span className="mx-2 text-slate-600">/</span>
            <span className="text-[#38bdf8]">Carlos Eden Lingan Borja</span>
          </nav>

          <div className="mt-6 grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#38bdf8]/40 bg-[#0ea5e9]/15 px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#38bdf8]">
                <span>Titularidad Oficial Verificada</span>
                <span>·</span>
                <span>Transparencia E-E-A-T</span>
              </div>

              <h1 className="mt-4 font-display text-3xl font-black tracking-tight text-white sm:text-5xl">
                CARLOS EDEN LINGAN BORJA{" "}
                <span className="mt-1 block text-xl font-bold text-[#38bdf8] sm:text-2xl">
                  Fundador, Propietario Legal y Director Editorial de {SITE_DOMAIN}
                </span>
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
                Esta página acredita de forma pública y transparente la titularidad legal y la
                responsabilidad editorial de <strong className="text-white">{SITE_DOMAIN}</strong>,
                en estricto cumplimiento de las directrices de calidad E-E-A-T de Google, los
                requisitos de Google AdSense y el Acuerdo Operativo de Amazon Afiliados.
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur-sm">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#38bdf8]">
                  Datos del Propietario
                </p>
                <dl className="mt-3 space-y-2.5 text-xs">
                  <div className="flex items-baseline justify-between gap-3 border-b border-white/10 pb-2">
                    <dt className="text-slate-400">Propietario legal</dt>
                    <dd className="text-right font-bold text-white">{LEGAL_OWNER.name}</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3 border-b border-white/10 pb-2">
                    <dt className="text-slate-400">Nombre público</dt>
                    <dd className="text-right font-semibold text-white">Charlie Lingan</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3 border-b border-white/10 pb-2">
                    <dt className="text-slate-400">Domicilio</dt>
                    <dd className="text-right text-slate-200">{LEGAL_OWNER.address}</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-slate-400">Correo oficial</dt>
                    <dd className="text-right">
                      <a
                        href={`mailto:${LEGAL_OWNER.email}`}
                        className="font-mono text-[#38bdf8] underline underline-offset-2 hover:text-white"
                      >
                        {LEGAL_OWNER.email}
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="wrap py-12 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Primary Editorial Narrative */}
          <div className="space-y-8 lg:col-span-7">
            <div className="remote-card p-6 sm:p-8" data-reveal>
              <span className="inline-block rounded-full bg-[#e0f2fe] px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#0369a1]">
                Por qué nació este proyecto
              </span>
              <h2 className="mt-3 font-display text-2xl font-black text-[#0b141e] sm:text-3xl">
                Por qué creamos {SITE_DOMAIN} para resolver el caos de los mandos a distancia
              </h2>
              <div className="prose-qmls mt-4">
                <p>
                  Cuando se rompe o se pierde el mando del televisor, del aire acondicionado split o
                  de una barra de sonido, casi todo el mundo pasa por la misma frustración: fichas
                  de productos confusas, códigos de piezas casi idénticos (como un Samsung BN59 o un
                  LG Magic Remote que cambia según el año de fabricación) y mandos universales
                  baratos que luego no encienden el modo calor ni abren las aplicaciones.
                </p>
                <p>
                  Creamos <strong>{SITE_DOMAIN}</strong> con un objetivo muy concreto: ahorrar tiempo
                  y compras equivocadas a los usuarios de España y Latinoamérica. Reunimos en un
                  solo lugar nuestro{" "}
                  <Link href="/buscador/" className="font-bold text-[#0369a1] underline">
                    buscador interactivo de compatibilidad por marca y modelo
                  </Link>
                  , tablas reales de códigos universales, tutoriales claros de emparejamiento
                  Bluetooth e infrarrojos y comparativas honestas de mandos originales, universales
                  y hubs inteligentes disponibles en Amazon.
                </p>
                <p className="mb-0">
                  Cada análisis indica con claridad qué funciones gana y qué funciones pierde un
                  repuesto compatible frente al original (por ejemplo, micrófono de voz, puntero
                  aéreo o teclas de acceso directo), para que decidas con datos reales y sin letras
                  pequeñas.
                </p>
              </div>
            </div>

            <div className="remote-card p-6 sm:p-8" data-reveal>
              <span className="inline-block rounded-full bg-amber-100 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-amber-900">
                Dirección Editorial y Transparencia
              </span>
              <h2 className="mt-3 font-display text-2xl font-black text-[#0b141e] sm:text-3xl">
                Sobre Charlie Lingan y nuestro compromiso con los lectores
              </h2>
              <div className="prose-qmls mt-4">
                <p>
                  Detrás de este portal estoy yo, <strong>CARLOS EDEN LINGAN BORJA</strong>,
                  conocido profesionalmente en el ecosistema digital como{" "}
                  <strong>Charlie Lingan</strong>, domiciliado en Lima, Perú. Como propietario legal
                  y responsable editorial, superviso la política de contenidos, la transparencia de
                  enlaces de afiliación y la exactitud técnica de las guías publicadas en{" "}
                  {SITE_DOMAIN}.
                </p>
                <p>
                  Este proyecto se financia de manera transparente a través de programas oficiales
                  como Amazon Afiliados y publicidad automatizada de Google AdSense. Ningún
                  fabricante paga por aparecer recomendado en nuestros rankings ni por alterar un
                  veredicto técnico.
                </p>
                <p className="mb-0">
                  Si tienes dudas sobre la compatibilidad de un equipo concreto, detectas algún
                  código que debamos actualizar o deseas contactarme por motivos editoriales o
                  legales, puedes escribirme directamente a{" "}
                  <a
                    href={`mailto:${LEGAL_OWNER.email}`}
                    className="font-bold text-[#0369a1] underline"
                  >
                    {LEGAL_OWNER.email}
                  </a>
                  . También puedes conocer más sobre mi trabajo y trayectoria digital en mi web
                  oficial{" "}
                  <a
                    href="https://charlielingan.com"
                    className="font-bold text-[#0369a1] underline decoration-[#0ea5e9] underline-offset-4 hover:text-[#0b141e]"
                  >
                    charlielingan.com
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>

          {/* Right Sidebar: Business Backing (NO external links to ventures) + Direct Contact */}
          <aside className="space-y-6 lg:col-span-5">
            <div className="remote-card p-6 sm:p-7" data-reveal>
              <span className="inline-block rounded-full bg-slate-100 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-slate-700">
                Respaldo Empresarial
              </span>
              <h2 className="mt-3 font-display text-2xl font-extrabold text-[#0b141e]">
                Trayectoria y proyectos que respaldan esta publicación
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                La disciplina editorial y el enfoque práctico de {SITE_DOMAIN} se apoyan en mi
                experiencia empresarial construyendo y operando proyectos comerciales como{" "}
                <strong className="text-[#0b141e]">You Minox</strong>,{" "}
                <strong className="text-[#0b141e]">Venzzio</strong> y{" "}
                <strong className="text-[#0b141e]">Proflimsa</strong>.
              </p>

              <div className="mt-5 space-y-3">
                {VENTURES.map((v) => (
                  <div
                    key={v.name}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-base font-extrabold text-[#0b141e]">
                        {v.name}
                      </span>
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wide text-[#0369a1]">
                        Referencia profesional
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-semibold text-slate-800">{v.focus}</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">{v.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-[#0b141e] p-6 text-white shadow-xl" data-reveal>
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#38bdf8]">
                Contacto Directo con el Propietario
              </p>
              <h3 className="mt-2 font-display text-xl font-extrabold text-white">
                ¿Tienes alguna duda o sugerencia?
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Escríbeme directamente para consultas editoriales, verificación de modelos de
                mandos, avisos legales o privacidad.
              </p>
              <a
                href={`mailto:${LEGAL_OWNER.email}`}
                className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-[#0ea5e9] px-4 py-3 font-mono text-xs font-extrabold text-white hover:bg-[#38bdf8] transition-colors"
              >
                ✉ {LEGAL_OWNER.email}
              </a>
              <div className="mt-4 flex flex-wrap gap-3 text-[11px] text-slate-400">
                <Link href="/sobre-nosotros/" className="hover:text-white underline">
                  Metodología Editorial
                </Link>
                <Link href="/aviso-afiliados-amazon/" className="hover:text-white underline">
                  Aviso de Afiliados
                </Link>
                <Link href="/aviso-legal/" className="hover:text-white underline">
                  Aviso Legal
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
