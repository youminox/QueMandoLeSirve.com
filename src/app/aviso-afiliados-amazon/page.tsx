import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Aviso de Afiliados de Amazon — ${SITE_DOMAIN}`,
  description:
    "Declaración oficial de participación de QueMandoLeSirve.com en el Programa de Afiliados de Amazon España y Amazon Estados Unidos.",
  alternates: { canonical: `${SITE_URL}/aviso-afiliados-amazon/` },
};

export default function AvisoAfiliadosPage() {
  return (
    <section className="wrap py-12 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <nav aria-label="Migas de pan" className="font-mono text-xs text-slate-500">
          <Link href="/" className="hover:text-[#0369a1]">Inicio</Link>
          <span className="mx-2">/</span>
          <span>Aviso de Afiliados de Amazon</span>
        </nav>

        <h1 className="mt-4 font-display text-3xl font-black text-[#0b141e] sm:text-4xl">
          Aviso de Afiliados de Amazon
        </h1>

        <div className="prose-qmls mt-6 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <p>
            <strong>En calidad de Afiliado de Amazon, obtenemos ingresos por las compras adscritas
            que cumplen los requisitos aplicables.</strong>
          </p>
          <p>
            {SITE_DOMAIN}, propiedad de{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-bold text-[#0369a1] underline">
              {LEGAL_OWNER.name}
            </Link>{" "}
            (domiciliado en {LEGAL_OWNER.address}, correo electrónico{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="text-[#0369a1] underline">
              {LEGAL_OWNER.email}
            </a>
            ), participa en el Programa de Afiliados de Amazon EU (`amazon.es`) y Amazon Services
            LLC Associates Program (`amazon.com`), diseñados para ofrecer a los sitios web un modo
            de obtener comisiones publicitarias mediante enlaces verificados hacia Amazon.
          </p>
          <h2>¿Esto aumenta el precio para ti?</h2>
          <p>
            No. El precio que pagas en Amazon es exactamente el mismo accedas desde un enlace de{" "}
            {SITE_DOMAIN} o directamente desde el buscador de Amazon. Las comisiones nos permiten
            mantener actualizado el buscador de compatibilidad y las guías técnicas de forma
            gratuita.
          </p>
          <h2>Independencia de nuestras recomendaciones</h2>
          <p>
            Todos los enlaces hacia Amazon se identifican con los atributos técnicos{" "}
            <code>rel=&quot;nofollow sponsored&quot;</code>. Los precios y la disponibilidad pueden
            variar en tiempo real en la tienda de Amazon; el precio vigente siempre es el que se
            muestra en la página final de Amazon al momento de realizar el pedido.
          </p>
        </div>
      </div>
    </section>
  );
}
