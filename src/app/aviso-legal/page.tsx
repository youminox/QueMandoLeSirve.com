import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Aviso Legal y Contacto — ${SITE_DOMAIN}`,
  description:
    "Datos identificativos del titular legal de QueMandoLeSirve.com y vías de contacto directo.",
  alternates: { canonical: `${SITE_URL}/aviso-legal/` },
};

export default function AvisoLegalPage() {
  return (
    <section className="wrap py-12 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <nav aria-label="Migas de pan" className="font-mono text-xs text-slate-500">
          <Link href="/" className="hover:text-[#0369a1]">Inicio</Link>
          <span className="mx-2">/</span>
          <span>Aviso Legal y Contacto</span>
        </nav>

        <h1 className="mt-4 font-display text-3xl font-black text-[#0b141e] sm:text-4xl">
          Aviso Legal y Contacto
        </h1>

        <div className="prose-qmls mt-6 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <h2>Identificación del titular</h2>
          <ul>
            <li>
              <strong>Titular y propietario:</strong>{" "}
              <Link href="/carlos-eden-lingan-borja/" className="font-bold text-[#0369a1] underline">
                {LEGAL_OWNER.name}
              </Link>
            </li>
            <li>
              <strong>Domicilio:</strong> {LEGAL_OWNER.address}
            </li>
            <li>
              <strong>Dominio web:</strong> {SITE_DOMAIN} ({SITE_URL})
            </li>
            <li>
              <strong>Correo electrónico de contacto:</strong>{" "}
              <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#0369a1] underline">
                {LEGAL_OWNER.email}
              </a>
            </li>
          </ul>

          <h2>Contacto directo</h2>
          <p>
            Si necesitas comunicarte con el responsable legal y editorial de {SITE_DOMAIN} para
            reportar un error técnico, solicitar información sobre privacidad o proponer una
            corrección de compatibilidad, escribe directamente a{" "}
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
