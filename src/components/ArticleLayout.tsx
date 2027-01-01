import Link from "next/link";
import {
  SUBTYPE_LABELS,
  type ArticleCardDTO,
  type ArticleData,
  type ArticleTable,
} from "@/lib/types";
import { getClusterById, LEGAL_OWNER, SITE_NAME, SITE_URL } from "@/lib/site";
import ReadingProgress from "@/components/ReadingProgress";
import AmazonLiveComparisonBlock from "@/components/AmazonLiveComparisonBlock";

function slugifyHeading(text: string, idx: number): string {
  const base = text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return base || `seccion-${idx + 1}`;
}

function DataTable({ table }: { table: ArticleTable }) {
  // Modo Híbrido Estricto: omit static/hardcoded price columns from editorial comparison tables
  const keepIndices = table.headers
    .map((h, idx) => ({ h, idx }))
    .filter(({ h }) => !/precio/i.test(h))
    .map(({ idx }) => idx);

  const visibleHeaders =
    keepIndices.length > 0 ? keepIndices.map((i) => table.headers[i]) : table.headers;
  const visibleRows =
    keepIndices.length > 0
      ? table.rows.map((row) => keepIndices.map((i) => row[i] ?? ""))
      : table.rows;

  return (
    <div className="my-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
      <table className="w-full min-w-[540px] border-collapse text-left text-xs sm:text-sm">
        {table.caption && (
          <caption className="border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-left font-mono text-[11px] font-bold uppercase tracking-wider text-slate-600">
            {table.caption}
          </caption>
        )}
        <thead>
          <tr className="bg-[#0b141e] text-white">
            {visibleHeaders.map((h) => (
              <th key={h} className="px-4 py-3 font-display text-xs font-bold tracking-wide">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {visibleRows.map((row, rIdx) => (
            <tr key={rIdx} className={rIdx % 2 === 0 ? "bg-white" : "bg-slate-50/70"}>
              {row.map((cell, cIdx) => (
                <td
                  key={cIdx}
                  className={`px-4 py-3 leading-snug ${
                    cIdx === 0 ? "font-bold text-[#0b141e]" : "text-slate-700"
                  }`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ArticleLayout({
  article,
  related,
  isPublished,
}: {
  article: ArticleData;
  related: ArticleCardDTO[];
  isPublished: boolean;
}) {
  const cluster = getClusterById(article.cluster);
  const canonicalUrl = `${SITE_URL}/${article.slug}/`;
  const hasPhoto = Boolean(
    article.type === "transactional" && article.requiresImage && article.image
  );

  const tocItems: { id: string; heading: string }[] = [];
  if (article.comparisonTable) {
    tocItems.push({ id: "tabla-comparativa", heading: "Tabla comparativa rápida" });
  }
  if (article.products && article.products.length > 0 && article.type === "transactional") {
    tocItems.push({
      id: "modelos-analizados",
      heading:
        article.transactionalSubtype === "single-product"
          ? "Ficha técnica y alternativas en Amazon"
          : "Modelos recomendados y análisis individual",
    });
  }
  article.sections.forEach((sec, idx) => {
    const secId = sec.id || slugifyHeading(sec.heading, idx);
    if ((sec.level ?? 2) === 2) {
      tocItems.push({ id: secId, heading: sec.heading });
    }
  });
  if (article.buyersGuide) {
    tocItems.push({ id: "guia-de-compra", heading: article.buyersGuide.heading });
  }
  if (article.faqs && article.faqs.length > 0) {
    tocItems.push({ id: "preguntas-frecuentes", heading: "Preguntas frecuentes" });
  }

  // Clean JSON-LD: BreadcrumbList + Article + optional ItemList (NEVER fake AggregateRating or spam FAQPage)
  const jsonLdGraph: Record<string, unknown>[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
        ...(cluster
          ? [
              {
                "@type": "ListItem",
                position: 2,
                name: cluster.name,
                item: `${SITE_URL}/categoria/${cluster.id}/`,
              },
            ]
          : []),
        {
          "@type": "ListItem",
          position: cluster ? 3 : 2,
          name: article.title,
          item: canonicalUrl,
        },
      ],
    },
    {
      "@type": "Article",
      headline: article.title,
      description: article.metaDescription,
      mainEntityOfPage: canonicalUrl,
      inLanguage: "es",
      datePublished: article.releaseAt,
      dateModified: article.updatedAt || article.releaseAt,
      ...(hasPhoto && article.image ? { image: `${SITE_URL}${article.image}` } : {}),
      author: {
        "@type": "Person",
        name: LEGAL_OWNER.name,
        alternateName: "Charlie Lingan",
        url: `${SITE_URL}/carlos-eden-lingan-borja/`,
      },
      publisher: {
        "@type": "Organization",
        name: SITE_NAME,
        url: SITE_URL,
      },
    },
  ];

  if (article.type === "transactional" && article.products && article.products.length >= 2) {
    jsonLdGraph.push({
      "@type": "ItemList",
      name: article.title,
      itemListElement: article.products.map((p, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: p.name,
      })),
    });
  }

  return (
    <>
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({ "@context": "https://schema.org", "@graph": jsonLdGraph }),
        }}
      />

      {/* Header Band — Dual Variant (With Photo vs Clean Typographic Technical Header) */}
      <section className="signal-stage border-b border-white/10 py-10 sm:py-14">
        <div className="signal-grid" aria-hidden="true" />
        <div className="wrap relative z-10">
          <nav aria-label="Migas de pan" className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-slate-400">
            <Link href="/" className="hover:text-[#38bdf8] transition-colors">
              Inicio
            </Link>
            <span>/</span>
            {cluster && (
              <>
                <Link
                  href={`/categoria/${cluster.id}/`}
                  className="hover:text-[#38bdf8] transition-colors"
                >
                  {cluster.shortName}
                </Link>
                <span>/</span>
              </>
            )}
            <span className="text-slate-200 line-clamp-1">{article.title}</span>
          </nav>

          <div
            className={`mt-5 grid items-center gap-8 ${
              hasPhoto ? "lg:grid-cols-12" : "max-w-4xl"
            }`}
          >
            <div className={hasPhoto ? "min-w-0 lg:col-span-7" : ""}>
              <div className="flex flex-wrap items-center gap-2">
                {cluster && (
                  <Link
                    href={`/categoria/${cluster.id}/`}
                    className="rounded-full border border-[#38bdf8]/40 bg-[#0ea5e9]/15 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#38bdf8]"
                  >
                    {cluster.icon} {cluster.shortName}
                  </Link>
                )}
                <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-200">
                  {article.type === "transactional" && article.transactionalSubtype
                    ? SUBTYPE_LABELS[article.transactionalSubtype]
                    : "Guía Técnica"}
                </span>
                {!isPublished && (
                  <span className="rounded-full bg-amber-500/20 px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-amber-300">
                    Programado · {article.releaseAt}
                  </span>
                )}
              </div>

              <h1 className="mt-4 font-display text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-[2.65rem]">
                {article.title}
              </h1>

              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                {article.metaDescription}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-slate-400">
                <span>Actualizado: {article.updatedAt || article.releaseAt}</span>
                <span>·</span>
                <span>{article.readTime}</span>
                <span>·</span>
                <Link
                  href="/carlos-eden-lingan-borja/"
                  className="text-[#38bdf8] hover:underline"
                >
                  Equipo Editorial {SITE_NAME}
                </Link>
              </div>

              {!hasPhoto && article.remoteSpecBadge && (
                <div className="mt-5 grid gap-2.5 sm:grid-cols-3">
                  {article.remoteSpecBadge.signalProtocol && (
                    <div className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        Protocolo
                      </p>
                      <p className="mt-0.5 text-xs font-bold text-white">
                        {article.remoteSpecBadge.signalProtocol}
                      </p>
                    </div>
                  )}
                  {article.remoteSpecBadge.compatibility && (
                    <div className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        Equipos compatibles
                      </p>
                      <p className="mt-0.5 text-xs font-bold text-white">
                        {article.remoteSpecBadge.compatibility}
                      </p>
                    </div>
                  )}
                  {article.remoteSpecBadge.programming && (
                    <div className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        Configuración
                      </p>
                      <p className="mt-0.5 text-xs font-bold text-[#38bdf8]">
                        {article.remoteSpecBadge.programming}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {hasPhoto && article.image && (
              <div className="min-w-0 lg:col-span-5">
                <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#132030] shadow-2xl">
                  <img
                    src={article.image}
                    alt={article.imageAlt || article.title}
                    width={article.imageWidth || 840}
                    height={article.imageHeight || 560}
                    className="h-auto w-full object-cover"
                    fetchPriority="high"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Article Body + Sticky Sidebar */}
      <div className="wrap py-10 sm:py-14">
        {/* Affiliate Disclosure Bar */}
        <div className="mb-8 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-xs text-slate-600 flex flex-wrap items-center justify-between gap-2">
          <p>
            <strong className="text-[#0b141e]">Transparencia editorial:</strong> Como afiliados de
            Amazon, podemos recibir una pequeña comisión si compras desde nuestros enlaces verificados
            (España y USA/Latinoamérica) sin ningún coste adicional para ti.{" "}
            <Link href="/aviso-afiliados-amazon/" className="text-[#0369a1] underline">
              Más información
            </Link>
            .
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Primary Content Column */}
          <article className="min-w-0 prose-qmls lg:col-span-8">
            {/* Direct Answer / Quick Verdict Box (Featured Snippets + Dwell Time) */}
            <div className="mb-8 rounded-2xl border-l-4 border-[#0ea5e9] bg-white p-5 shadow-xs sm:p-6">
              <p className="font-mono text-xs font-extrabold uppercase tracking-wider text-[#0369a1]">
                {article.type === "transactional"
                  ? "Veredicto rápido y recomendación clave"
                  : "Respuesta directa en 30 segundos"}
              </p>
              <p className="mt-2 mb-0 text-[1.03rem] font-medium leading-relaxed text-[#0b141e]">
                {article.directAnswer}
              </p>
            </div>

            {/* Mobile TOC */}
            {tocItems.length > 0 && (
              <details className="mb-8 rounded-2xl border border-slate-200 bg-white p-4 lg:hidden">
                <summary className="cursor-pointer font-display text-sm font-extrabold text-[#0b141e]">
                  Índice de contenidos ({tocItems.length} secciones)
                </summary>
                <ol className="mt-3 space-y-1.5 pl-4 text-xs text-[#0369a1]">
                  {tocItems.map((t) => (
                    <li key={t.id}>
                      <a href={`#${t.id}`} className="hover:underline">
                        {t.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </details>
            )}

            {/* Above-the-fold Comparison Table on Transactional Articles */}
            {article.comparisonTable && (
              <section id="tabla-comparativa" className="scroll-mt-24">
                <h2>Tabla comparativa rápida</h2>
                <DataTable table={article.comparisonTable} />
              </section>
            )}

            {/* Transactional Products Block */}
            {article.type === "transactional" && article.products && article.products.length > 0 && (
              <section id="modelos-analizados" className="scroll-mt-24">
                <h2>
                  {article.transactionalSubtype === "single-product"
                    ? "Análisis del modelo protagonista y alternativas en Amazon"
                    : "Comparativa individual de los mejores modelos en Amazon"}
                </h2>
                <AmazonLiveComparisonBlock products={article.products} />
              </section>
            )}

            {/* Structured Content Sections */}
            {article.sections.map((sec, idx) => {
              const secId = sec.id || slugifyHeading(sec.heading, idx);
              const isH3 = sec.level === 3;
              return (
                <section key={secId} id={secId} className="scroll-mt-24">
                  {isH3 ? <h3>{sec.heading}</h3> : <h2>{sec.heading}</h2>}
                  {sec.paragraphs?.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul>
                      {sec.bullets.map((b, bIdx) => (
                        <li key={bIdx}>{b}</li>
                      ))}
                    </ul>
                  )}
                  {sec.table && <DataTable table={sec.table} />}
                  {sec.callout && (
                    <div className="my-5 rounded-2xl border border-[#0ea5e9]/30 bg-[#e0f2fe]/55 p-4 sm:p-5">
                      <p className="mb-1 font-mono text-xs font-extrabold uppercase tracking-wider text-[#0369a1]">
                        💡 {sec.callout.label}
                      </p>
                      <p className="mb-0 text-sm leading-relaxed text-[#0b141e]">
                        {sec.callout.text}
                      </p>
                    </div>
                  )}
                </section>
              );
            })}

            {/* Contextual Amazon Recommendation on Informational Articles */}
            {article.type === "informational" && article.products && article.products.length > 0 && (
              <section id="mando-recomendado" className="scroll-mt-24">
                <h2>Mando compatible recomendado en Amazon para este caso</h2>
                <AmazonLiveComparisonBlock products={article.products} />
              </section>
            )}

            {/* Buyer's Guide Block */}
            {article.buyersGuide && (
              <section
                id="guia-de-compra"
                className="scroll-mt-24 my-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-7"
              >
                <h2 className="mt-0">{article.buyersGuide.heading}</h2>
                {article.buyersGuide.paragraphs.map((p, idx) => (
                  <p key={idx} className={idx === article.buyersGuide!.paragraphs.length - 1 ? "mb-0" : ""}>
                    {p}
                  </p>
                ))}
              </section>
            )}

            {/* FAQs Accordion */}
            {article.faqs && article.faqs.length > 0 && (
              <section id="preguntas-frecuentes" className="scroll-mt-24 mt-10">
                <h2>Preguntas frecuentes</h2>
                <div className="space-y-3">
                  {article.faqs.map((faq) => (
                    <details
                      key={faq.question}
                      className="group rounded-2xl border border-slate-200 bg-white p-4 open:border-[#0ea5e9]/60"
                    >
                      <summary className="cursor-pointer list-none font-display text-base font-bold text-[#0b141e] flex items-center justify-between gap-3">
                        <span>{faq.question}</span>
                        <span className="font-mono text-sm text-[#0ea5e9] group-open:rotate-45 transition-transform">
                          +
                        </span>
                      </summary>
                      <p className="mt-3 mb-0 text-sm leading-relaxed text-slate-600">
                        {faq.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* E-E-A-T Editorial Trust Box */}
            <aside className="mt-10 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0369a1]">
                Cómo investigamos y verificamos la compatibilidad
              </p>
              <p className="mt-2 mb-0 text-xs leading-relaxed text-slate-600">
                Cada referencia OEM, tabla de códigos y protocolo (IR 38 kHz, Bluetooth BLE, RF 433
                MHz y HDMI-CEC) publicada en <strong>QueMandoLeSirve.com</strong> es revisada por el
                equipo editorial dirigido por{" "}
                <Link
                  href="/carlos-eden-lingan-borja/"
                  className="font-bold text-[#0b141e] underline"
                >
                  {LEGAL_OWNER.name}
                </Link>{" "}
                contrastando manuales técnicos de fabricante y disponibilidad real en Amazon España
                y América. Consulta nuestra{" "}
                <Link href="/sobre-nosotros/" className="text-[#0369a1] underline">
                  metodología editorial
                </Link>
                .
              </p>
            </aside>
          </article>

          {/* Desktop Sticky Sidebar */}
          <aside className="min-w-0 space-y-6 lg:col-span-4">
            <div className="sticky top-22 space-y-6">
              {tocItems.length > 0 && (
                <div className="hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:block">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    En esta guía
                  </p>
                  <nav aria-label="Tabla de contenidos" className="mt-3">
                    <ol className="space-y-2 text-xs font-medium text-slate-700">
                      {tocItems.map((t) => (
                        <li key={t.id}>
                          <a
                            href={`#${t.id}`}
                            className="block rounded-lg px-2 py-1 hover:bg-[#e0f2fe] hover:text-[#0369a1] transition-colors"
                          >
                            {t.heading}
                          </a>
                        </li>
                      ))}
                    </ol>
                  </nav>
                </div>
              )}

              <div className="rounded-2xl bg-[#0b141e] p-5 text-white shadow-lg">
                <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#38bdf8]">
                  Herramienta gratuita
                </p>
                <h3 className="mt-1.5 font-display text-lg font-extrabold text-white">
                  ¿Dudas con tu modelo exacto?
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  Selecciona la marca y serie de tu televisor, aire acondicionado, barra de sonido o
                  proyector en nuestro buscador interactivo.
                </p>
                <Link
                  href="/buscador/"
                  className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-[#0ea5e9] px-4 py-2.5 text-xs font-extrabold text-white hover:bg-[#38bdf8] transition-colors"
                >
                  Abrir Buscador de Mandos →
                </Link>
              </div>

              {related.length > 0 && (
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Guías y análisis relacionados
                  </p>
                  <ul className="mt-3 space-y-3">
                    {related.slice(0, 5).map((rel) => (
                      <li key={rel.slug} className="border-b border-slate-100 pb-3 last:border-0 last:pb-0">
                        <Link
                          href={`/${rel.slug}/`}
                          className="group block"
                        >
                          <span className="font-mono text-[10px] uppercase tracking-wider text-[#0369a1]">
                            {rel.type === "transactional" ? "Comparativa / Análisis" : "Guía Técnica"}
                          </span>
                          <p className="mt-0.5 font-display text-sm font-bold leading-snug text-[#0b141e] group-hover:text-[#0369a1] transition-colors">
                            {rel.title}
                          </p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
