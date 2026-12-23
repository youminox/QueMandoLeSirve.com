import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Política de Privacidad — ${SITE_DOMAIN}`,
  description:
    "Política de privacidad, uso de cookies, Google AdSense, Amazon Afiliados y chat técnico online de QueMandoLeSirve.com.",
  alternates: { canonical: `${SITE_URL}/politica-de-privacidad/` },
};

export default function PoliticaPrivacidadPage() {
  return (
    <section className="wrap py-12 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <nav aria-label="Migas de pan" className="font-mono text-xs text-slate-500">
          <Link href="/" className="hover:text-[#0369a1]">Inicio</Link>
          <span className="mx-2">/</span>
          <span>Política de Privacidad</span>
        </nav>

        <h1 className="mt-4 font-display text-3xl font-black text-[#0b141e] sm:text-4xl">
          Política de Privacidad de {SITE_DOMAIN}
        </h1>

        <div className="prose-qmls mt-6 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <h2>1. Responsable del tratamiento</h2>
          <p>
            El sitio web <strong>{SITE_DOMAIN}</strong> es propiedad de{" "}
            <strong>{LEGAL_OWNER.name}</strong>, domiciliado en {LEGAL_OWNER.address}, con correo
            electrónico de contacto{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="text-[#0369a1] underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>

          <h2>2. Datos que recopilamos</h2>
          <p>
            No exigimos registro de usuario para consultar nuestras guías ni el buscador interactivo
            de mandos. Únicamente recopilamos los datos estrictamente necesarios cuando:
          </p>
          <ul>
            <li>
              Utilizas el chat técnico online: almacenamos un identificador anónimo de sesión y los
              mensajes enviados para responder a tus dudas de compatibilidad y mejorar el soporte.
              No introduzcas datos bancarios ni información personal sensible en el chat.
            </li>
            <li>
              Nos escribes por correo electrónico a {LEGAL_OWNER.email}: usamos tu dirección
              exclusivamente para atender tu consulta.
            </li>
            <li>
              Preferencia local de tienda Amazon (`ES` / `US`): se guarda en el almacenamiento local
              de tu navegador (`localStorage`) sin enviarse a terceros.
            </li>
          </ul>

          <h2>3. Publicidad (Google AdSense) y Enlaces de Afiliados (Amazon)</h2>
          <p>
            Este sitio utiliza Google AdSense para mostrar anuncios y enlaces del Programa de
            Afiliados de Amazon (`amazon.es` y `amazon.com`). Terceros proveedores, incluido Google,
            pueden utilizar cookies para mostrar anuncios basados en visitas anteriores del usuario
            a este u otros sitios web. Puedes gestionar tus preferencias de anuncios personalizados
            en la configuración de anuncios de Google.
          </p>

          <h2>4. Derechos del usuario</h2>
          <p>
            Puedes solicitar el acceso, rectificación o eliminación de cualquier comunicación
            enviada escribiendo a{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="text-[#0369a1] underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
