import Image from 'next/image';
import Link from 'next/link';
import { Suspense } from 'react';
import { TypewriterVariedad } from '@/components/TypewriterVariedad';
import {
  formatearLargoTallo,
  obtenerConfiguracionNegocio,
  obtenerProductos,
} from '@/lib/catalogo';
import { getFlowerImageUrl } from '@/lib/cloudinary';

const NOMBRES_ANIMADOS = [
  'Ruscus',
  'Ornithogalum',
  'Eryngium',
  'Craspedia',
  'Hydrangea',
  'Miniclavel',
  'Verónica',
  'Alstroemeria',
];

async function HomeContenido() {
  const [productos, config] = await Promise.all([
    obtenerProductos(),
    obtenerConfiguracionNegocio(),
  ]);

  const destacados = productos.filter((p) => p.destacado).slice(0, 5);
  const unidadEmpaque =
    config?.unidad_empaque_label ?? 'Empaque de caja única estandarizada';

  return (
    <>
      {/* 2. Bloque dividido: Finca LAG -> /nosotros */}
      <section
        id="finca-lag"
        className="relative z-10 grid min-h-[78vh] grid-cols-1 md:grid-cols-2 md:sticky md:top-0"
      >
        <div className="flex flex-col justify-center bg-emerald-950 px-8 py-16 text-amber-50 sm:px-14">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-300">
            Origen y cultivo · Finca LAG
          </p>
          <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
            Cosecha cuidada desde el tallo hasta tu pedido
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-emerald-100/85 sm:text-base">
            Trabajamos con empaque de caja única para comercio mayorista y también preparamos arreglos para eventos y obsequios individuales, sin precios públicos en vitrina.
          </p>
          <div className="mt-8">
            <Link
              href="/nosotros"
              className="inline-flex items-center rounded-xl border border-amber-50/50 px-6 py-3 text-sm font-semibold text-amber-50 transition hover:bg-amber-50 hover:text-emerald-950"
            >
              Conoce más
            </Link>
          </div>
        </div>

        <div className="flex min-h-[340px] flex-col justify-end bg-gradient-to-t from-stone-950/80 via-emerald-900/40 to-[#e8e2d5] p-8 sm:p-12">
          <div className="rounded-2xl border border-white/20 bg-emerald-950/75 p-6 text-amber-50 backdrop-blur-sm">
            <p className="text-xs uppercase tracking-widest text-emerald-300">
              Modelo operativo
            </p>
            <p className="mt-1 text-lg font-medium">{unidadEmpaque}</p>
            <p className="mt-2 text-xs text-emerald-100/80">
              Cotización directa por WhatsApp con respaldo de inventario normalizado.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Buscador animado + Vitrina destacada */}
      <section className="relative z-20 rounded-t-[2rem] bg-[#faf8f5] px-4 py-20 shadow-[0_-20px_50px_rgba(0,0,0,0.12)] sm:px-6">
        <div className="mx-auto max-w-6xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-800">
            Variedades &amp; Diseño
          </p>
          <h2 className="mt-3 text-2xl font-light text-stone-800 sm:text-4xl">
            ¿Estás buscando <TypewriterVariedad variedades={NOMBRES_ANIMADOS} />?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-stone-600">
            Abastecimiento por tallos para exportación y mercado nacional, además de arreglos para eventos y obsequios individuales.
          </p>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {destacados.map((flor) => {
              const tieneFoto = Boolean(
                flor.imagen_public_id || flor.imagen_url
              );
              const fotoUrl = getFlowerImageUrl(flor, {
                width: 600,
                height: 450,
              });

              return (
                <Link
                  key={flor.id}
                  href={`/catalogo/${flor.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 text-left transition hover:-translate-y-1 hover:border-emerald-800/40 hover:shadow-md"
                >
                  <div>
                    <div className="relative flex h-32 items-center justify-center overflow-hidden rounded-xl bg-emerald-950/5 px-3 text-center">
                      {tieneFoto ? (
                        <Image
                          src={fotoUrl}
                          alt={flor.nombre}
                          fill
                          sizes="(max-width: 1024px) 50vw, 20vw"
                          className="object-cover transition duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <span className="text-sm font-semibold text-emerald-950 group-hover:text-emerald-700">
                          {flor.nombre}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-stone-900">
                      {flor.nombre}
                    </h3>
                    <p className="mt-1 text-xs text-stone-500">{flor.color}</p>
                  </div>
                  <p className="mt-4 text-xs font-medium text-emerald-800">
                    {formatearLargoTallo(flor)}
                  </p>
                </Link>
              );
            })}
          </div>

          <div className="mt-10">
            <Link
              href="/catalogo"
              className="inline-flex rounded-xl border border-emerald-950 px-7 py-3 text-xs font-semibold uppercase tracking-widest text-emerald-950 transition hover:bg-emerald-950 hover:text-amber-50"
            >
              Ver catálogo
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default function HomePage() {
  return (
    <main className="overflow-x-clip">
      {/* 1. Hero principal */}
      <section className="relative flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-emerald-950 via-emerald-900 to-stone-900 px-6 pt-20 text-center text-amber-50">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-15 bg-[radial-gradient(#fef3c7_1px,transparent_1px)] [background-size:28px_28px]"
        />
        <div className="relative z-10 max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-200">
            LAG · Quito, Ecuador
          </p>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-white sm:text-6xl">
            Abastecimiento floral de origen
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-emerald-100/90 sm:text-xl">
            Flores que conectan: abastecimiento por tallos y diseño floral a un clic
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/catalogo"
              className="rounded-full bg-amber-50 px-7 py-3 text-sm font-semibold text-emerald-950 transition hover:bg-amber-100"
            >
              Explorar catálogo
            </Link>
            <Link
              href="/nosotros"
              className="rounded-full border border-amber-50/40 px-7 py-3 text-sm font-semibold text-amber-50 transition hover:bg-white/10"
            >
              Conocer la finca
            </Link>
          </div>
        </div>

        <a
          href="#finca-lag"
          className="relative z-10 mt-16 flex flex-col items-center gap-2 text-[11px] font-medium uppercase tracking-[0.25em] text-emerald-200/80 hover:text-white"
        >
          <span className="flex h-10 w-6 items-start justify-center rounded-full border border-amber-50/50 p-1.5">
            <span className="h-2 w-1 animate-bounce rounded-full bg-amber-50" />
          </span>
          Scroll down
        </a>
      </section>

      <Suspense
        fallback={
          <section className="bg-[#faf8f5] px-6 py-20 text-center text-sm text-stone-600">
            Cargando variedades de Finca LAG...
          </section>
        }
      >
        <HomeContenido />
      </Suspense>

      {/* 4. Estándares de calidad */}
      <section className="relative z-20 border-t border-stone-200 bg-white px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="text-2xl font-semibold text-emerald-950">
            Estándares de Finca LAG
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-stone-500">
            Criterios operativos en desarrollo y validación continua para cada envío.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            <div className="rounded-2xl border border-stone-200 bg-[#faf8f5] p-6">
              <p className="text-sm font-semibold text-emerald-950">
                Selección por Tallo
              </p>
              <p className="mt-2 text-xs leading-relaxed text-stone-600">
                Reglas claras de medida fija o largo mínimo para mantener consistencia en cada lote.
              </p>
            </div>
            <div className="rounded-2xl border border-stone-200 bg-[#faf8f5] p-6">
              <p className="text-sm font-semibold text-emerald-950">
                Caja Única Estandarizada
              </p>
              <p className="mt-2 text-xs leading-relaxed text-stone-600">
                Empaque simplificado para cotizaciones rápidas en exportación, comercio nacional y eventos.
              </p>
            </div>
            <div className="rounded-2xl border border-stone-200 bg-[#faf8f5] p-6">
              <p className="text-sm font-semibold text-emerald-950">
                Atención Directa
              </p>
              <p className="mt-2 text-xs leading-relaxed text-stone-600">
                Coordinación ágil por WhatsApp y correo sin precios públicos desactualizados.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
