import Link from "next/link";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-200 bg-[#0b141e] text-slate-300">
      <div className="wrap py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="font-display text-lg font-extrabold text-white">
              {SITE_DOMAIN}
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              Guía independiente en español para España y Latinoamérica especializada en mandos a
              distancia y controles remotos compatibles para Smart TV, aire acondicionado,
              proyectores, barras de sonido y dispositivos multimedia.
            </p>
            <p className="mt-4 rounded-xl border border-white/10 bg-white/5 p-3 text-[11px] leading-relaxed text-slate-400">
              En calidad de Afiliado de Amazon, obtenemos ingresos por las compras adscritas que
              cumplen los requisitos aplicables sin ningún coste extra para ti.
            </p>
          </div>

          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#38bdf8]">
              Categorías Principales
            </p>
            <ul className="mt-3 space-y-2 text-xs">
              {CLUSTERS.map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/categoria/${c.id}/`}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {c.icon} {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#38bdf8]">
              Herramientas y Recursos
            </p>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link href="/buscador/" className="text-slate-300 hover:text-white transition-colors">
                  Buscador Interactivo Marca y Modelo
                </Link>
              </li>
              <li>
                <Link href="/guias/" className="text-slate-300 hover:text-white transition-colors">
                  Índice Completo de Guías y Rankings
                </Link>
              </li>
              <li>
                <Link
                  href="/sobre-nosotros/"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Sobre Nosotros y Metodología Editorial
                </Link>
              </li>
              <li>
                <Link
                  href="/carlos-eden-lingan-borja/"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Propietario y Responsable Editorial
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#38bdf8]">
              Transparencia y Legal
            </p>
            <ul className="mt-3 space-y-2 text-xs">
              <li>
                <Link
                  href="/aviso-afiliados-amazon/"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Aviso de Afiliados de Amazon
                </Link>
              </li>
              <li>
                <Link
                  href="/politica-de-privacidad/"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link
                  href="/terminos-y-condiciones/"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Términos y Condiciones
                </Link>
              </li>
              <li>
                <Link
                  href="/aviso-legal/"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Aviso Legal y Contacto
                </Link>
              </li>
            </ul>
            <p className="mt-4 font-mono text-[11px] text-slate-400">
              Contacto:{" "}
              <a
                href={`mailto:${LEGAL_OWNER.email}`}
                className="text-[#38bdf8] hover:underline"
              >
                {LEGAL_OWNER.email}
              </a>
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center text-xs text-slate-400 sm:flex-row sm:text-left">
          <p>
            Esta web es Propiedad de{" "}
            <Link
              href="/carlos-eden-lingan-borja/"
              className="font-bold text-white underline decoration-[#38bdf8]/60 underline-offset-4 hover:text-[#38bdf8] transition-colors"
            >
              CARLOS EDEN LINGAN BORJA
            </Link>
            .
          </p>
          <p className="font-mono text-[11px] text-slate-500">
            © {new Date().getFullYear()} {SITE_DOMAIN} · Lima, Perú
          </p>
        </div>
      </div>
    </footer>
  );
}
