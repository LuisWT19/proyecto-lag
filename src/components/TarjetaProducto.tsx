'use client';

import Image from 'next/image';
import { formatearLargoTallo } from '@/lib/catalogo';
import { getFlowerImageUrl } from '@/lib/cloudinary';
import { Producto } from '@/types/catalogo';

interface TarjetaProductoProps {
  producto: Producto;
  nombreCategoria: string;
  enCotizacion: boolean;
  onToggleCotizacion: (slug: string) => void;
}

export function TarjetaProducto({
  producto,
  nombreCategoria,
  enCotizacion,
  onToggleCotizacion,
}: TarjetaProductoProps) {
  const etiquetaTallo = formatearLargoTallo(producto);
  const tieneFoto = Boolean(producto.imagen_public_id || producto.imagen_url);
  const fotoUrl = getFlowerImageUrl(producto, { width: 720, height: 480 });

  return (
    <article className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition hover:border-emerald-800/40 hover:shadow-md">
      <div>
        <div className="relative mb-4 flex h-36 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-stone-800 p-4 text-center text-amber-50">
          {tieneFoto ? (
            <Image
              src={fotoUrl}
              alt={`${producto.nombre} - Finca LAG`}
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover"
            />
          ) : (
            <div>
              <p className="text-[11px] uppercase tracking-widest text-emerald-200">
                {nombreCategoria}
              </p>
              <p className="mt-1 text-lg font-semibold">{producto.nombre}</p>
              <p className="text-xs text-stone-300">
                {producto.variedad ?? 'Estándar'}
              </p>
            </div>
          )}
        </div>

        <div className="flex items-start justify-between gap-2">
          <h3 className="text-lg font-semibold text-stone-900">
            {producto.nombre}
          </h3>
          {producto.destacado && (
            <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-medium text-amber-900">
              Destacado
            </span>
          )}
        </div>

        <dl className="mt-3 space-y-1.5 text-sm text-stone-600">
          <div className="flex justify-between gap-2">
            <dt className="text-stone-400">Colores:</dt>
            <dd className="text-right font-medium text-stone-800">
              {producto.color ?? 'Consultar'}
            </dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-stone-400">Tallo:</dt>
            <dd className="text-right font-medium text-emerald-900">
              {etiquetaTallo}
            </dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-stone-400">Empaque:</dt>
            <dd className="text-right text-stone-700">{producto.medida_caja}</dd>
          </div>
        </dl>
      </div>

      <div className="mt-5 border-t border-stone-100 pt-4">
        <button
          type="button"
          onClick={() => onToggleCotizacion(producto.slug)}
          className={`w-full rounded-xl px-4 py-2.5 text-sm font-medium transition ${
            enCotizacion
              ? 'bg-emerald-950 text-amber-50 hover:bg-emerald-900'
              : 'border border-emerald-900 text-emerald-900 hover:bg-emerald-50'
          }`}
        >
          {enCotizacion ? 'Agregado a cotización ✓' : 'Agregar a cotización'}
        </button>
      </div>
    </article>
  );
}
