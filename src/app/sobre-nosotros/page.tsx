import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Sobre Nosotros y Metodología Editorial — ${SITE_DOMAIN}`,
  description:
    "Conoce cómo investigamos, verificamos códigos OEM y evaluamos los mandos a distancia originales, universales e inteligentes recomendados en QueMandoLeSirve.com.",
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
};

export default function SobreNosotrosPage() {
  return (
    <section className="wrap py-12 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <nav aria-label="Migas de pan" className="font-mono text-xs text-slate-500">
          <Link href="/" className="hover:text-[#0369a1]">Inicio</Link>
          <span className="mx-2">/</span>
          <span>Sobre Nosotros</span>
        </nav>

        <h1 className="mt-4 font-display text-3xl font-black text-[#0b141e] sm:text-4xl">
          Sobre {SITE_DOMAIN} y Cómo Evaluamos Cada Mando
        </h1>

        <div className="prose-qmls mt-6 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <p>
            <strong>{SITE_DOMAIN}</strong> ({SITE_NAME}) es una publicación técnica independiente en
            español dirigida a lectores de España y Latinoamérica. Nuestra misión es resolver una
            duda práctica muy concreta: qué mando a distancia o control remoto es 100% compatible
            con tu televisor, aire acondicionado, proyector, barra de sonido o dispositivo de
            streaming, y cómo configurarlo sin perder horas probando códigos inútiles.
          </p>

          <h2>Cómo Investigamos y Evaluamos los Productos</h2>
          <ul>
            <li>
              <strong>Verificación de referencias OEM reales:</strong> Contrastamos los códigos de
              pieza de fabricante (series Samsung BN59/TM2360E, LG MR24GA/AKB75095308, Sony RMF-TX,
              Daikin ARC480, Midea RG10A, etc.) frente a las gamas y años de fabricación oficiales.
            </li>
            <li>
              <strong>Comprobación de protocolos de señal:</strong> Distinguimos siempre entre
              infrarrojo (IR 38 kHz), Bluetooth con voz o puntero aéreo, radiofrecuencia 433 MHz y
              control HDMI-CEC para advertir al lector antes de comprar qué funciones conservará y
              cuáles no.
            </li>
            <li>
              <strong>Análisis honesto de pros y contras:</strong> Incluimos limitaciones reales de
              cada modelo (calidad de los botones de goma, dependencia de pilas frente a USB-C,
              ausencia de retroiluminación o pérdida del micrófono en clones económicos).
            </li>
            <li>
              <strong>Disponibilidad verificada en dos regiones:</strong> Revisamos modelos con
              stock real tanto en Amazon España (`amazon.es`) como en Amazon Estados Unidos y
              Latinoamérica (`amazon.com`).
            </li>
          </ul>

          <h2>Titularidad y Contacto Editorial</h2>
          <p>
            Este sitio web es propiedad de{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-bold text-[#0369a1] underline">
              {LEGAL_OWNER.name}
            </Link>
            , domiciliado en {LEGAL_OWNER.address}. Para correcciones técnicas, consultas sobre
            compatibilidad o asuntos editoriales, escribe a{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#0369a1] underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
