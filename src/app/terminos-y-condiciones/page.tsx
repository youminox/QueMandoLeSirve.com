import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Términos y Condiciones — ${SITE_DOMAIN}`,
  description:
    "Condiciones de uso, propiedad intelectual y alcance informativo de las guías y herramientas de QueMandoLeSirve.com.",
  alternates: { canonical: `${SITE_URL}/terminos-y-condiciones/` },
};

export default function TerminosCondicionesPage() {
  return (
    <section className="wrap py-12 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <nav aria-label="Migas de pan" className="font-mono text-xs text-slate-500">
          <Link href="/" className="hover:text-[#0369a1]">Inicio</Link>
          <span className="mx-2">/</span>
          <span>Términos y Condiciones</span>
        </nav>

        <h1 className="mt-4 font-display text-3xl font-black text-[#0b141e] sm:text-4xl">
          Términos y Condiciones de Uso
        </h1>

        <div className="prose-qmls mt-6 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <h2>1. Titularidad del sitio web</h2>
          <p>
            El dominio <strong>{SITE_DOMAIN}</strong> y todo su contenido editorial pertenecen a{" "}
            <strong>{LEGAL_OWNER.name}</strong>, domiciliado en {LEGAL_OWNER.address} (correo de
            contacto:{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="text-[#0369a1] underline">
              {LEGAL_OWNER.email}
            </a>
            ).
          </p>

          <h2>2. Carácter informativo de las guías</h2>
          <p>
            La información publicada en {SITE_DOMAIN} sobre compatibilidad de mandos, códigos
            universales, sincronización y reparación tiene fines exclusivamente informativos y de
            orientación al consumidor. Aunque verificamos cada referencia cuidadosamente, los
            fabricantes pueden cambiar revisiones de hardware o firmware entre regiones; verifica
            siempre el número de modelo exacto de tu equipo antes de realizar la compra final.
          </p>

          <h2>3. Marcas de terceros y ventas externas</h2>
          <p>
            {SITE_DOMAIN} es un portal independiente y no mantiene relación oficial con Samsung, LG,
            Sony, Xiaomi, TCL, Hisense, Philips, Panasonic, Daikin, Mitsubishi, Fujitsu, Midea,
            Amazon ni el resto de marcas citadas, que pertenecen a sus respectivos propietarios. No
            vendemos productos directamente: cualquier transacción se perfecciona exclusivamente en
            Amazon bajo sus propios términos y garantías.
          </p>

          <h2>4. Propiedad intelectual</h2>
          <p>
            Queda prohibida la reproducción total o parcial de los textos, tablas estructuradas,
            herramientas interactivas e imágenes de {SITE_DOMAIN} sin autorización expresa por
            escrito de {LEGAL_OWNER.name}.
          </p>
        </div>
      </div>
    </section>
  );
}
