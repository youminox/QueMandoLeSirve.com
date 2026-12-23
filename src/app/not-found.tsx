import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap py-24 text-center">
      <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0369a1]">
        Error 404
      </p>
      <h1 className="mt-3 font-display text-4xl font-black text-[#0b141e]">
        No encontramos esa guía de mando a distancia
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-sm text-slate-600">
        Usa nuestro buscador interactivo por marca y modelo o explora nuestras categorías de
        televisores, aires acondicionados, proyectores y barras de sonido.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/buscador/"
          className="rounded-xl bg-[#0ea5e9] px-5 py-3 text-sm font-extrabold text-white hover:bg-[#0284c7]"
        >
          Abrir Buscador de Mandos
        </Link>
        <Link
          href="/"
          className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-[#0b141e] hover:border-[#0ea5e9]"
        >
          Volver al Inicio
        </Link>
      </div>
    </section>
  );
}
