import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import {
  formatearLargoTallo,
  obtenerCategorias,
  obtenerConfiguracionNegocio,
  obtenerProductos,
} from '@/lib/catalogo';
import { getFlowerImageUrl } from '@/lib/cloudinary';

interface DetallePageProps {
  params: Promise<{ slug: string }>;
}

async function DetalleContenido({ params }: DetallePageProps) {
  const { slug } = await params;

  const [productos, categorias, config] = await Promise.all([
    obtenerProductos(),
    obtenerCategorias(),
    obtenerConfiguracionNegocio(),
  ]);

  const indice = productos.findIndex((p) => p.slug === slug);
  if (indice === -1) {
    notFound();
  }

  const producto = productos[indice];
  const categoria = categorias.find((c) => c.id === producto.categoria_id);
  const anterior =
    productos[(indice - 1 + productos.length) % productos.length];
  const siguiente = productos[(indice + 1) % productos.length];
  const relacionados = productos
    .filter(
      (p) => p.slug !== producto.slug && p.categoria_id === producto.categoria_id
    )
    .slice(0, 4);

  const whatsappVentas = config?.whatsapp_ventas ?? '593984761229';
  const mensajePrefijo =
    config?.mensaje_prefijo ?? 'Hola LAG, me gustaría cotizar las siguientes flores:';
  const unidadEmpaque =
    config?.unidad_empaque_label ?? 'Empaque de caja única estandarizada';

  const textoWhatsapp = encodeURIComponent(
    `${mensajePrefijo}\n- Variedad: ${producto.nombre} (${producto.color ?? 'Estándar'})\n- Tallo: ${formatearLargoTallo(producto)}\n- Empaque: ${producto.medida_caja}`
  );
  const urlWhatsapp = `https://wa.me/${whatsappVentas}?text=${textoWhatsapp}`;

  const tieneFoto = Boolean(producto.imagen_public_id || producto.imagen_url);
  const fotoUrl = getFlowerImageUrl(producto, { width: 900, height: 900 });

  return (
    <>
      <section className="relative flex min-h-[64vh] flex-col justify-end bg-gradient-to-br from-emerald-950 via-emerald-900 to-stone-900 px-6 pb-14 pt-28 text-amber-50">
        <div className="mx-auto w-full max-w-6xl">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-300">
              Catálogo / {categoria?.nombre ?? 'Variedad'}
            </p>

            <Link
              href="/catalogo"
              className="inline-flex items-center gap-2 rounded-full border border-amber-50/45 bg-white/10 px-5 py-2 text-xs font-semibold tracking-wide text-amber-50 backdrop-blur-sm transition hover:bg-amber-50 hover:text-emerald-950"
            >
              <span>←</span>
              <span>Regresar al catálogo</span>
            </Link>
          </div>

          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-6xl">
            {producto.nombre}
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-emerald-100/90 sm:text-base">
            {producto.descripcion_evento ??
              'Variedad seleccionada de Finca LAG disponible para cotización directa.'}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="relative flex min-h-[360px] flex-col items-center justify-center overflow-hidden rounded-3xl border border-stone-200 bg-white p-8 text-center shadow-sm">
            {tieneFoto ? (
              <Image
                src={fotoUrl}
                alt={`${producto.nombre} - Finca LAG`}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            ) : (
              <>
                <div className="flex h-52 w-52 items-center justify-center rounded-full bg-emerald-950/5 text-emerald-950">
                  <span className="px-4 text-xl font-semibold">
                    {producto.nombre}
                  </span>
                </div>
                <p className="mt-4 text-xs uppercase tracking-widest text-stone-400">
                  Fotografía pendiente en Cloudinary
                </p>
              </>
            )}
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-stone-100 pb-4">
                <div>
                  <h2 className="text-2xl font-semibold text-emerald-950">
                    {producto.nombre}
                  </h2>
                  <p className="text-sm text-stone-500">
                    {producto.variedad ?? 'Selección comercial'}
                  </p>
                </div>

                <div className="flex gap-2">
                  <Link
                    href={`/catalogo/${anterior.slug}`}
                    aria-label="Variedad anterior"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-300 text-sm text-stone-700 hover:border-emerald-900 hover:text-emerald-950"
                  >
                    ‹
                  </Link>
                  <Link
                    href={`/catalogo/${siguiente.slug}`}
                    aria-label="Siguiente variedad"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-300 text-sm text-stone-700 hover:border-emerald-900 hover:text-emerald-950"
                  >
                    ›
                  </Link>
                </div>
              </div>

              <dl className="mt-6 divide-y divide-stone-100 text-sm">
                <div className="flex justify-between py-3">
                  <dt className="text-stone-500">Largo de tallo</dt>
                  <dd className="font-semibold text-emerald-950">
                    {formatearLargoTallo(producto)}
                  </dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt className="text-stone-500">Grado</dt>
                  <dd className="font-medium text-stone-800">
                    {producto.grados.join(', ') || 'Estándar'}
                  </dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt className="text-stone-500">Colores / variantes</dt>
                  <dd className="font-medium text-stone-800">
                    {producto.color ?? 'Consultar'}
                  </dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt className="text-stone-500">Empaque</dt>
                  <dd className="font-medium text-stone-800">
                    {producto.medida_caja}
                  </dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt className="text-stone-500">Disponibilidad</dt>
                  <dd className="font-medium text-emerald-800">
                    {producto.disponible ? 'Sujeto a cosecha' : 'Consultar'}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={urlWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 rounded-xl bg-emerald-950 px-5 py-3 text-center text-sm font-semibold text-amber-50 transition hover:bg-emerald-900"
              >
                Cotizar por WhatsApp
              </a>
              <Link
                href="/catalogo"
                className="rounded-xl border border-emerald-950 px-5 py-3 text-center text-sm font-semibold text-emerald-950 transition hover:bg-emerald-50"
              >
                Regresar al catálogo
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 rounded-3xl border border-stone-200 bg-[#f3ede2] p-8">
          <h2 className="text-xl font-semibold text-emerald-950">
            Empaque y Presentación · Finca LAG
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-stone-700">
            Operamos con <strong>{unidadEmpaque}</strong> para comercio mayorista y también coordinamos arreglos para eventos u obsequios individuales. Los precios finales se confirman directamente con ventas.
          </p>
        </div>

        {relacionados.length > 0 && (
          <div className="mt-14">
            <h2 className="text-2xl font-semibold text-emerald-950">
              Productos relacionados
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {relacionados.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/catalogo/${rel.slug}`}
                  className="rounded-2xl border border-stone-200 bg-white p-5 transition hover:border-emerald-800/40 hover:shadow-sm"
                >
                  <p className="text-base font-semibold text-stone-900">
                    {rel.nombre}
                  </p>
                  <p className="mt-1 text-xs text-stone-500">{rel.color}</p>
                  <p className="mt-3 text-xs font-medium text-emerald-900">
                    {formatearLargoTallo(rel)}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>
    </>
  );
}

export default function ProductoDetallePage({ params }: DetallePageProps) {
  return (
    <main className="overflow-x-clip bg-[#faf8f5] text-stone-900">
      <Suspense
        fallback={
          <section className="flex min-h-[64vh] items-center justify-center bg-gradient-to-br from-emerald-950 via-emerald-900 to-stone-900 px-6 pt-28 text-amber-50">
            <p className="text-sm tracking-wide text-emerald-200">
              Cargando variedad de Finca LAG...
            </p>
          </section>
        }
      >
        <DetalleContenido params={params} />
      </Suspense>
    </main>
  );
}
