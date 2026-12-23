import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";
import RemoteCompatibilityFinder from "@/components/RemoteCompatibilityFinder";
import SignalProtocolMatrix from "@/components/SignalProtocolMatrix";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Buscador Interactivo de Mandos Compatibles y Códigos Universales",
  description:
    "Selecciona el tipo de equipo, la marca y la serie de tu televisor, aire acondicionado, proyector, barra de sonido o TV Box para ver el mando OEM exacto y los códigos universales.",
  alternates: { canonical: `${SITE_URL}/buscador/` },
};

export default function BuscadorPage() {
  const publishedSlugs = getPublishedArticleIndex().map((a) => a.slug);

  return (
    <>
      <section className="signal-stage border-b border-white/10 py-12 sm:py-16">
        <div className="signal-grid" aria-hidden="true" />
        <div className="wrap relative z-10">
          <nav aria-label="Migas de pan" className="font-mono text-xs text-slate-400">
            <Link href="/" className="hover:text-[#38bdf8]">
              Inicio
            </Link>
            <span className="mx-2">/</span>
            <span className="text-slate-200">Buscador de Mandos</span>
          </nav>

          <h1 className="mt-4 font-display text-3xl font-black text-white sm:text-5xl">
            Buscador Interactivo de Mandos Compatibles ({SITE_DOMAIN})
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Filtra por categoría, marca y serie o escribe el código de tu equipo para obtener el
            repuesto original exacto, la alternativa universal más fiable, los códigos de
            configuración y los pasos de sincronización Bluetooth o IR.
          </p>

          <div className="mt-8">
            <RemoteCompatibilityFinder publishedSlugs={publishedSlugs} />
          </div>
        </div>
      </section>

      <SignalProtocolMatrix />
    </>
  );
}
