export type TipoCatalogo = 'exportacion_nacional' | 'eventos';

export interface Categoria {
  id: string;
  nombre: string;
  slug: string;
  tipo: TipoCatalogo;
  descripcion: string | null;
  orden: number;
  activa: boolean;
}

export interface Producto {
  id: string;
  categoria_id: string;
  nombre: string;
  slug: string;
  variedad: string | null;
  color: string | null;
  tipo: TipoCatalogo;
  largos_tallo_cm: number[];
  tallo_minimo_es_desde: boolean;
  grados: string[];
  tallos_por_ramo: number;
  ramos_por_caja: number;
  medida_caja: string;
  descripcion_evento: string | null;
  imagen_url: string | null;
  imagen_public_id: string | null;
  ficha_tecnica_url: string | null;
  disponible: boolean;
  destacado: boolean;
  orden: number;
}

export interface ConfiguracionNegocio {
  id: string;
  nombre_empresa: string;
  whatsapp_ventas: string;
  mensaje_prefijo: string;
  unidad_empaque_label: string;
  email_contacto: string | null;
  ciudad_pais: string;
  activo: boolean;
}
