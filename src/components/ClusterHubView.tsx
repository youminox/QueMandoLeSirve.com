import Link from "next/link";
import { SUBTYPE_LABELS, type ArticleCardDTO } from "@/lib/types";
import { CLUSTERS, ITEMS_PER_HUB_PAGE } from "@/lib/site";

export default function ClusterHubView({
  title,
  badge,
  description,
  basePath,
  articles,
  currentPage,
  activeClusterId,
}: {
  title: string;
  badge: string;
  description: string;
  basePath: string;
  articles: ArticleCardDTO[];
  currentPage: number;
  activeClusterId?: string;
}) {
  const totalPages = Math.max(1, Math.ceil(articles.length / ITEMS_PER_HUB_PAGE));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const start = (safePage - 1) * ITEMS_PER_HUB_PAGE;
  const pageItems = articles.slice(start, start + ITEMS_PER_HUB_PAGE);

  const pageHref = (p: number) => (p <= 1 ? `${basePath}/` : `${basePath}/pagina/${p}/`);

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
            <span className="text-slate-200">{title}</span>
          </nav>

          <span className="mt-4 inline-block rounded-full border border-[#38bdf8]/40 bg-[#0ea5e9]/15 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#38bdf8]">
            {badge}
          </span>
          <h1 className="mt-3 font-display text-3xl font-black text-white sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {description}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            <Link
              href="/guias/"
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
                !activeClusterId
                  ? "bg-[#0ea5e9] text-white"
                  : "border border-white/15 bg-white/5 text-slate-200 hover:bg-white/10"
              }`}
            >
              Todas las categorías
            </Link>
            {CLUSTERS.map((c) => (
              <Link
                key={c.id}
                href={`/categoria/${c.id}/`}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition-colors ${
                  activeClusterId === c.id
                    ? "bg-[#0ea5e9] text-white"
                    : "border border-white/15 bg-white/5 text-slate-200 hover:bg-white/10"
                }`}
              >
                {c.icon} {c.shortName}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-12 sm:py-16">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-xs font-semibold text-slate-600">
            Mostrando {pageItems.length} de {articles.length} publicaciones activas · Página{" "}
            {safePage} de {totalPages}
          </p>
          <Link
            href="/buscador/"
            className="rounded-xl bg-[#0b141e] px-4 py-2 text-xs font-bold text-white hover:bg-[#0369a1] transition-colors"
          >
            🔍 Buscar compatibilidad por marca y modelo
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pageItems.map((item) => (
            <Link
              key={item.slug}
              href={`/${item.slug}/`}
              className="remote-card spot group flex flex-col overflow-hidden"
            >
              {item.requiresImage && item.image && (
                <div className="aspect-[3/2] w-full overflow-hidden bg-slate-900">
                  <img
                    src={item.image}
                    alt={item.imageAlt || item.title}
                    width={item.imageWidth || 840}
                    height={item.imageHeight || 560}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${
                      item.type === "transactional"
                        ? "bg-amber-100 text-amber-900"
                        : "bg-[#e0f2fe] text-[#0369a1]"
                    }`}
                  >
                    {item.type === "transactional" && item.transactionalSubtype
                      ? SUBTYPE_LABELS[item.transactionalSubtype]
                      : "Guía Técnica"}
                  </span>
                  <span className="font-mono text-[10px] text-slate-500">{item.readTime}</span>
                </div>

                <h2 className="mt-3 font-display text-lg font-extrabold leading-snug text-[#0b141e] group-hover:text-[#0369a1] transition-colors">
                  {item.title}
                </h2>
                <p className="mt-2 line-clamp-3 flex-1 text-xs leading-relaxed text-slate-600">
                  {item.metaDescription}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 font-mono text-[11px]">
                  <span className="text-slate-400">{item.releaseAt}</span>
                  <span className="font-bold text-[#0369a1]">Leer guía →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {totalPages > 1 && (
          <nav
            aria-label="Paginación"
            className="mt-10 flex flex-wrap items-center justify-center gap-2"
          >
            {safePage > 1 && (
              <Link
                href={pageHref(safePage - 1)}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-[#0b141e] hover:border-[#0ea5e9]"
              >
                ← Anterior
              </Link>
            )}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <Link
                key={p}
                href={pageHref(p)}
                aria-current={p === safePage ? "page" : undefined}
                className={`rounded-xl px-3.5 py-2 font-mono text-xs font-bold ${
                  p === safePage
                    ? "bg-[#0b141e] text-white"
                    : "border border-slate-300 bg-white text-slate-700 hover:border-[#0ea5e9]"
                }`}
              >
                {p}
              </Link>
            ))}
            {safePage < totalPages && (
              <Link
                href={pageHref(safePage + 1)}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-[#0b141e] hover:border-[#0ea5e9]"
              >
                Siguiente →
              </Link>
            )}
          </nav>
        )}
      </section>
    </>
  );
}
