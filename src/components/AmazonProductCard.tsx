import type { ArticleProduct } from "@/lib/types";
import AmazonButton from "@/components/AmazonButton";

export default function AmazonProductCard({
  product,
  index,
}: {
  product: ArticleProduct;
  index?: number;
}) {
  return (
    <div className="remote-card spot my-6 overflow-hidden p-5 sm:p-6" data-reveal>
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200/80 pb-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            {typeof index === "number" && (
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#0b141e] font-mono text-xs font-extrabold text-[#38bdf8]">
                {index + 1}
              </span>
            )}
            {product.badge && (
              <span className="rounded-full bg-[#e0f2fe] px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wide text-[#0369a1]">
                {product.badge}
              </span>
            )}
            {product.priceRange && (
              <span className="rounded-full bg-amber-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-amber-800 border border-amber-200">
                {product.priceRange}
              </span>
            )}
          </div>
          <h3 className="mt-2 font-display text-xl font-extrabold text-[#0b141e]">
            {product.name}
          </h3>
          <p className="mt-1 text-sm font-medium text-[#0369a1]">
            Ideal para: {product.bestFor}
          </p>
        </div>

        <AmazonButton
          spec={{
            queryES: product.queryES,
            queryUS: product.queryUS,
            asinES: product.asinES,
            asinUS: product.asinUS,
          }}
          label="Ver en Amazon"
          showRegionToggle
        />
      </div>

      {(product.signalType || product.compatibilityScope || product.powerOrBattery) && (
        <div className="mt-4 grid gap-2 sm:grid-cols-3">
          {product.signalType && (
            <div className="rounded-xl bg-slate-50 px-3 py-2 border border-slate-200/70">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Protocolo de señal
              </p>
              <p className="mt-0.5 text-xs font-bold text-[#0b141e]">{product.signalType}</p>
            </div>
          )}
          {product.compatibilityScope && (
            <div className="rounded-xl bg-slate-50 px-3 py-2 border border-slate-200/70">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Compatibilidad
              </p>
              <p className="mt-0.5 text-xs font-bold text-[#0b141e]">{product.compatibilityScope}</p>
            </div>
          )}
          {product.powerOrBattery && (
            <div className="rounded-xl bg-slate-50 px-3 py-2 border border-slate-200/70">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Alimentación
              </p>
              <p className="mt-0.5 text-xs font-bold text-[#0b141e]">{product.powerOrBattery}</p>
            </div>
          )}
        </div>
      )}

      {product.analysis && (
        <p className="mt-4 text-sm leading-relaxed text-slate-700">{product.analysis}</p>
      )}

      {product.keySpecs && product.keySpecs.length > 0 && (
        <div className="mt-4">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">
            Especificaciones técnicas verificadas
          </p>
          <ul className="mt-2 grid gap-1.5 text-xs text-slate-700 sm:grid-cols-2">
            {product.keySpecs.map((spec) => (
              <li key={spec} className="flex items-start gap-2">
                <span className="mt-0.5 text-[#0ea5e9]">▪</span>
                <span>{spec}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-emerald-200/80 bg-emerald-50/60 p-3.5">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-800">
            Puntos fuertes
          </p>
          <ul className="mt-2 space-y-1 text-xs text-emerald-950">
            {product.pros.map((p) => (
              <li key={p} className="flex items-start gap-1.5">
                <span className="font-bold text-emerald-600">+</span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-rose-200/80 bg-rose-50/60 p-3.5">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-rose-800">
            A tener en cuenta
          </p>
          <ul className="mt-2 space-y-1 text-xs text-rose-950">
            {product.cons.map((c) => (
              <li key={c} className="flex items-start gap-1.5">
                <span className="font-bold text-rose-600">−</span>
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
