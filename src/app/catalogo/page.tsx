import { Suspense } from 'react';
import { CatalogoInteractivo } from '@/components/CatalogoInteractivo';
import { obtenerCategorias, obtenerProductos } from '@/lib/catalogo';

async function CatalogoContenido() {
  const [categorias, productos] = await Promise.all([
    obtenerCategorias(),
    obtenerProductos(),
  ]);

  return (
    <>
      <section className="flex min-h-[52vh] flex-col justify-end bg-gradient-to-br from-emerald-950 via-emerald-900 to-stone-900 px-6 pb-12 pt-28 text-amber-50">
        <div className="mx-auto w-full max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-300">
            Variedades · Finca LAG
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Catálogo Florícola
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-emerald-100/90 sm:text-base">
            Filtra por categoría, tipo o color y consulta las especificaciones de tallo y empaque de caja única.
          </p>

          <div className="mt-7 grid grid-cols-3 gap-3 sm:max-w-xl">
            {categorias.map((cat) => (
              <div
                key={cat.id}
                className="rounded-xl border border-amber-50/20 bg-white/10 px-4 py-3 text-center backdrop-blur-sm"
              >
                <p className="text-xs font-semibold text-amber-50">{cat.nombre}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CatalogoInteractivo categorias={categorias} productos={productos} />
    </>
  );
}

export default function CatalogoPage() {
  return (
    <main className="overflow-x-clip bg-[#faf8f5]">
      <Suspense
        fallback={
          <section className="flex min-h-[52vh] items-center justify-center bg-gradient-to-br from-emerald-950 via-emerald-900 to-stone-900 px-6 pt-28 text-amber-50">
            <p className="text-sm tracking-wide text-emerald-200">
              Cargando catálogo de Finca LAG...
            </p>
          </section>
        }
      >
        <CatalogoContenido />
      </Suspense>
    </main>
  );
}
