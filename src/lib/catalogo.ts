import { supabase } from './supabase/client';
import type {
  Categoria,
  ConfiguracionNegocio,
  Producto,
  TipoCatalogo,
} from '@/types/catalogo';

export type { Categoria, ConfiguracionNegocio, Producto, TipoCatalogo };

export interface ProductoConCategoria extends Producto {
  categorias?: Categoria | Categoria[] | null;
}

export function formatearLargoTallo(producto: Producto): string {
  const largos = producto.largos_tallo_cm;
  if (!largos || largos.length === 0) return 'Consultar largo';

  const ordenados = [...largos].sort((a, b) => a - b);
  if (producto.tallo_minimo_es_desde) {
    return `Desde ${ordenados[0]} cm+`;
  }
  return ordenados.map((cm) => `${cm} cm`).join(' / ');
}

export async function obtenerCategorias(): Promise<Categoria[]> {
  try {
    const { data, error } = await supabase
      .from('categorias')
      .select('*')
      .eq('activa', true)
      .order('orden', { ascending: true });

    if (error) {
      console.error('Error cargando categorías:', error.message);
      return [];
    }
    return (data ?? []) as Categoria[];
  } catch (err) {
    console.error('Excepción cargando categorías:', err);
    return [];
  }
}

export async function obtenerProductos(filtros?: {
  categoriaSlug?: string;
  busqueda?: string;
}): Promise<ProductoConCategoria[]> {
  try {
    let query = supabase
      .from('productos')
      .select('*, categorias(*)')
      .eq('disponible', true)
      .order('orden', { ascending: true });

    if (filtros?.busqueda?.trim()) {
      query = query.ilike('nombre', `%${filtros.busqueda.trim()}%`);
    }

    const { data, error } = await query;

    if (error) {
      console.error('Error cargando productos:', error.message);
      return [];
    }

    let lista = (data ?? []) as ProductoConCategoria[];

    if (filtros?.categoriaSlug && filtros.categoriaSlug !== 'todas') {
      lista = lista.filter((p) => {
        const cat = Array.isArray(p.categorias) ? p.categorias[0] : p.categorias;
        return cat?.slug === filtros.categoriaSlug;
      });
    }

    return lista;
  } catch (err) {
    console.error('Excepción cargando productos:', err);
    return [];
  }
}

export async function obtenerProductoPorSlug(
  slug: string
): Promise<ProductoConCategoria | null> {
  try {
    const { data, error } = await supabase
      .from('productos')
      .select('*, categorias(*)')
      .eq('slug', slug)
      .maybeSingle();

    if (error) {
      console.error('Error cargando producto:', error.message);
      return null;
    }
    return (data as ProductoConCategoria) ?? null;
  } catch (err) {
    console.error('Excepción cargando producto:', err);
    return null;
  }
}

export async function obtenerConfiguracionNegocio(): Promise<ConfiguracionNegocio | null> {
  try {
    const { data, error } = await supabase
      .from('configuracion_negocio')
      .select('*')
      .eq('activo', true)
      .limit(1)
      .maybeSingle();

    if (error) {
      console.error('Error cargando configuración del negocio:', error.message);
      return null;
    }
    return (data as ConfiguracionNegocio) ?? null;
  } catch (err) {
    console.error('Excepción cargando configuración del negocio:', err);
    return null;
  }
}
