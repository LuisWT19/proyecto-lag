'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { formatearLargoTallo } from '@/data/catalogoMock';
import { Categoria, Producto, TipoCatalogo } from '@/types/catalogo';

interface CatalogoInteractivoProps {
  categorias: Categoria[];
  productos: Producto[];
}

type FiltroDesplegable = 'categorias' | 'tipo' | 'color' | null;
type OrdenCatalogo = 'orden' | 'nombre_asc' | 'nombre_desc';

const COLORES_DISPONIBLES = [
  'White',
  'Purple',
  'Yellow',
  'Arábico',
  'Blue',
  'Pink',
  'Hot Pink',
  'Bicolor',
  'Verde',
  'Rojo',
  'Blanco',
  'Green',
];

export function CatalogoInteractivo({
  categorias,
  productos,
}: CatalogoInteractivoProps) {
  const [panelAbierto, setPanelAbierto] = useState<FiltroDesplegable>(null);
  const [categoriaSlug, setCategoriaSlug] = useState<string>('todas');
  const [tipoFiltro, setTipoFiltro] = useState<'todos' | TipoCatalogo>('todos');
  const [colorFiltro, setColorFiltro] = useState<string>('todos');
  const [orden, setOrden] = useState<OrdenCatalogo>('orden');

  const mapaCategorias = useMemo(() => {
    const map = new Map<string, Categoria>();
    for (const cat of categorias) {
      map.set(cat.id, cat);
    }
    return map;
  }, [categorias]);

  const productosFiltrados = useMemo(() => {
    const base = productos.filter((prod) => {
      if (!prod.disponible) return false;

      if (categoriaSlug !== 'todas') {
        const cat = mapaCategorias.get(prod.categoria_id);
        if (cat?.slug !== categoriaSlug) return false;
      }

      if (tipoFiltro !== 'todos' && prod.tipo !== tipoFiltro) {
        return false;
      }

      if (colorFiltro !== 'todos') {
        const textoColor = (prod.color ?? '').toLowerCase();
        if (!textoColor.includes(colorFiltro.toLowerCase())) {
          return false;
        }
      }

      return true;
    });

    if (orden === 'nombre_asc') {
      return [...base].sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
    }
    if (orden === 'nombre_desc') {
      return [...base].sort((a, b) => b.nombre.localeCompare(a.nombre, 'es'));
    }
    return [...base].sort((a, b) => a.orden - b.orden);
  }, [productos, categoriaSlug, tipoFiltro, colorFiltro, orden, mapaCategorias]);

  const alternarPanel = (panel: Exclude<FiltroDesplegable, null>) => {
    setPanelAbierto((prev) => (prev === panel ? null : panel));
  };

  const limpiarFiltros = () => {
    setCategoriaSlug('todas');
    setTipoFiltro('todos');
    setColorFiltro('todos');
    setOrden('orden');
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      {/* Barra de filtros con flecha giratoria */}
      <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-5 text-sm">
            <span className="font-semibold text-emerald-950">Filtrado por:</span>

            <button
              type="button"
              onClick={() => alternarPanel('categorias')}
              className="inline-flex items-center gap-1.5 font-medium text-stone-700 hover:text-emerald-900"
            >
              <span>Categorías</span>
              <span
                className={`inline-block text-xs transition-transform duration-200 ${
                  panelAbierto === 'categorias' ? 'rotate-180 text-emerald-900' : ''
                }`}
              >
                ▾
              </span>
            </button>

            <button
              type="button"
              onClick={() => alternarPanel('tipo')}
              className="inline-flex items-center gap-1.5 font-medium text-stone-700 hover:text-emerald-900"
            >
              <span>Tipo</span>
              <span
                className={`inline-block text-xs transition-transform duration-200 ${
                  panelAbierto === 'tipo' ? 'rotate-180 text-emerald-900' : ''
                }`}
              >
                ▾
              </span>
            </button>

            <button
              type="button"
              onClick={() => alternarPanel('color')}
              className="inline-flex items-center gap-1.5 font-medium text-stone-700 hover:text-emerald-900"
            >
              <span>Color</span>
              <span
                className={`inline-block text-xs transition-transform duration-200 ${
                  panelAbierto === 'color' ? 'rotate-180 text-emerald-900' : ''
                }`}
              >
                ▾
              </span>
            </button>

            <span className="text-xs text-stone-500">
              {productosFiltrados.length}{' '}
              {productosFiltrados.length === 1 ? 'resultado' : 'resultados'}
            </span>
          </div>

          <div className="flex items-center gap-3 text-sm">
            <label htmlFor="orden-catalogo" className="text-xs text-stone-500">
              Ordenar por:
            </label>
            <select
              id="orden-catalogo"
              value={orden}
              onChange={(e) => setOrden(e.target.value as OrdenCatalogo)}
              className="rounded-xl border border-stone-300 bg-[#faf8f5] px-3 py-1.5 text-xs font-medium text-stone-800 focus:border-emerald-800 focus:outline-none"
            >
              <option value="orden">Clasificación por defecto</option>
              <option value="nombre_asc">Nombre (A–Z)</option>
              <option value="nombre_desc">Nombre (Z–A)</option>
            </select>
          </div>
        </div>

        {/* Panel desplegable animado */}
        <div
          className={`grid transition-all duration-300 ease-out ${
            panelAbierto
              ? 'mt-5 grid-rows-[1fr] opacity-100'
              : 'grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stone-100 pt-4">
              {panelAbierto === 'categorias' && (
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setCategoriaSlug('todas')}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                      categoriaSlug === 'todas'
                        ? 'bg-emerald-950 text-amber-50'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                    }`}
                  >
                    Todas
                  </button>
                  {categorias.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setCategoriaSlug(cat.slug)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                        categoriaSlug === cat.slug
                          ? 'bg-emerald-950 text-amber-50'
                          : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                      }`}
                    >
                      {cat.nombre}
                    </button>
                  ))}
                </div>
              )}

              {panelAbierto === 'tipo' && (
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      ['todos', 'Todos'],
                      ['exportacion_nacional', 'Exportación / Nacional'],
                      ['eventos', 'Eventos'],
                    ] as const
                  ).map(([valor, etiqueta]) => (
                    <button
                      key={valor}
                      type="button"
                      onClick={() => setTipoFiltro(valor)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                        tipoFiltro === valor
                          ? 'bg-emerald-950 text-amber-50'
                          : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                      }`}
                    >
                      {etiqueta}
                    </button>
                  ))}
                </div>
              )}

              {panelAbierto === 'color' && (
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setColorFiltro('todos')}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                      colorFiltro === 'todos'
                        ? 'bg-emerald-950 text-amber-50'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                    }`}
                  >
                    Todos
                  </button>
                  {COLORES_DISPONIBLES.map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setColorFiltro(color)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                        colorFiltro === color
                          ? 'bg-emerald-950 text-amber-50'
                          : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={limpiarFiltros}
                className="text-xs font-semibold text-emerald-900 underline underline-offset-4 hover:text-emerald-700"
              >
                Limpiar filtros
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Grilla de variedades */}
      {productosFiltrados.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-stone-200 bg-white p-12 text-center">
          <p className="text-base font-medium text-stone-700">
            No encontramos variedades con esa combinación de filtros.
          </p>
          <button
            type="button"
            onClick={limpiarFiltros}
            className="mt-4 rounded-xl bg-emerald-950 px-5 py-2.5 text-xs font-semibold text-amber-50"
          >
            Restablecer catálogo
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {productosFiltrados.map((producto) => {
            const cat = mapaCategorias.get(producto.categoria_id);

            return (
              <Link
                key={producto.id}
                href={`/catalogo/${producto.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-emerald-800/40 hover:shadow-md"
              >
                <div>
                  <div className="flex h-44 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-stone-800 p-5 text-center text-amber-50">
                    <div>
                      <p className="text-[11px] uppercase tracking-widest text-emerald-200">
                        {cat?.nombre ?? 'Catálogo'}
                      </p>
                      <p className="mt-2 text-2xl font-semibold">
                        {producto.nombre}
                      </p>
                      <p className="mt-1 text-xs text-stone-300">
                        {producto.color ?? 'Consultar'}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2">
                    <h2 className="text-lg font-semibold text-stone-900 group-hover:text-emerald-900">
                      {producto.nombre}
                    </h2>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-900">
                      {formatearLargoTallo(producto)}
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-3 text-xs text-stone-500">
                  <span>{producto.medida_caja}</span>
                  <span className="font-semibold text-emerald-900">
                    Ver ficha →
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </section>
  );
}
