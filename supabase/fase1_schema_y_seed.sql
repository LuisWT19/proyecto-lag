create extension if not exists "pgcrypto";

do $$
begin
  if not exists (select 1 from pg_type where typname = 'tipo_catalogo') then
    create type public.tipo_catalogo as enum ('exportacion_nacional', 'eventos');
  end if;
end $$;

create table if not exists public.categorias (
  id uuid primary key default gen_random_uuid(),
  nombre text not null,
  slug text not null unique,
  tipo public.tipo_catalogo not null default 'exportacion_nacional',
  descripcion text,
  orden integer not null default 0,
  activa boolean not null default true,
  creado_en timestamptz not null default now(),
  actualizado_en timestamptz not null default now()
);

create table if not exists public.productos (
  id uuid primary key default gen_random_uuid(),
  categoria_id uuid not null references public.categorias(id) on delete restrict,
  nombre text not null,
  slug text not null unique,
  variedad text,
  color text,
  tipo public.tipo_catalogo not null default 'exportacion_nacional',
  largos_tallo_cm integer[] not null default '{}',
  grados text[] not null default '{}',
  tallos_por_ramo integer not null default 25,
  ramos_por_caja integer not null default 1,
  medida_caja text not null default 'Caja Estándar Única',
  descripcion_evento text,
  imagen_url text,
  imagen_public_id text,
  ficha_tecnica_url text,
  disponible boolean not null default true,
  destacado boolean not null default false,
  orden integer not null default 0,
  creado_en timestamptz not null default now(),
  actualizado_en timestamptz not null default now()
);

create table if not exists public.configuracion_negocio (
  id uuid primary key default gen_random_uuid(),
  nombre_empresa text not null default 'Proyecto LAG',
  whatsapp_ventas text not null,
  mensaje_prefijo text not null default 'Hola, solicito cotización para el siguiente pedido:',
  unidad_empaque_label text not null default 'Caja única (exportación / nacional)',
  email_contacto text,
  ciudad_pais text default 'Quito, Ecuador',
  activo boolean not null default true,
  actualizado_en timestamptz not null default now()
);

create index if not exists idx_categorias_activa_orden on public.categorias(activa, orden);
create index if not exists idx_productos_categoria_disp on public.productos(categoria_id, disponible);
create index if not exists idx_productos_tipo_disp on public.productos(tipo, disponible);

create or replace function public.set_actualizado_en()
returns trigger
language plpgsql
as $$
begin
  new.actualizado_en = now();
  return new;
end;
$$;

drop trigger if exists trg_categorias_updated on public.categorias;
create trigger trg_categorias_updated
before update on public.categorias
for each row execute function public.set_actualizado_en();

drop trigger if exists trg_productos_updated on public.productos;
create trigger trg_productos_updated
before update on public.productos
for each row execute function public.set_actualizado_en();

drop trigger if exists trg_config_updated on public.configuracion_negocio;
create trigger trg_config_updated
before update on public.configuracion_negocio
for each row execute function public.set_actualizado_en();

create or replace function public.es_admin()
returns boolean
language sql
stable
as $$
  select coalesce(
    (auth.jwt() -> 'app_metadata' ->> 'role') = 'admin',
    false
  );
$$;

grant usage on schema public to anon, authenticated;
grant select on table public.categorias, public.productos, public.configuracion_negocio to anon, authenticated;
grant insert, update, delete on table public.categorias, public.productos, public.configuracion_negocio to authenticated;

alter table public.categorias enable row level security;
alter table public.productos enable row level security;
alter table public.configuracion_negocio enable row level security;

drop policy if exists "categorias_lectura_publica" on public.categorias;
create policy "categorias_lectura_publica"
on public.categorias for select
to anon, authenticated
using (activa = true or public.es_admin());

drop policy if exists "categorias_admin_insert" on public.categorias;
create policy "categorias_admin_insert"
on public.categorias for insert
to authenticated
with check (public.es_admin());

drop policy if exists "categorias_admin_update" on public.categorias;
create policy "categorias_admin_update"
on public.categorias for update
to authenticated
using (public.es_admin())
with check (public.es_admin());

drop policy if exists "categorias_admin_delete" on public.categorias;
create policy "categorias_admin_delete"
on public.categorias for delete
to authenticated
using (public.es_admin());

drop policy if exists "productos_lectura_publica" on public.productos;
create policy "productos_lectura_publica"
on public.productos for select
to anon, authenticated
using (disponible = true or public.es_admin());

drop policy if exists "productos_admin_insert" on public.productos;
create policy "productos_admin_insert"
on public.productos for insert
to authenticated
with check (public.es_admin());

drop policy if exists "productos_admin_update" on public.productos;
create policy "productos_admin_update"
on public.productos for update
to authenticated
using (public.es_admin())
with check (public.es_admin());

drop policy if exists "productos_admin_delete" on public.productos;
create policy "productos_admin_delete"
on public.productos for delete
to authenticated
using (public.es_admin());

drop policy if exists "config_lectura_publica" on public.configuracion_negocio;
create policy "config_lectura_publica"
on public.configuracion_negocio for select
to anon, authenticated
using (activo = true or public.es_admin());

drop policy if exists "config_admin_insert" on public.configuracion_negocio;
create policy "config_admin_insert"
on public.configuracion_negocio for insert
to authenticated
with check (public.es_admin());

drop policy if exists "config_admin_update" on public.configuracion_negocio;
create policy "config_admin_update"
on public.configuracion_negocio for update
to authenticated
using (public.es_admin())
with check (public.es_admin());

drop policy if exists "config_admin_delete" on public.configuracion_negocio;
create policy "config_admin_delete"
on public.configuracion_negocio for delete
to authenticated
using (public.es_admin());


-- ========================================== -- SEED Y NORMALIZACIÓN FASE 1

alter table public.productos
add column if not exists tallo_minimo_es_desde boolean not null default true;

delete from public.productos
where slug in (
  'ornithogalum-white',
  'eryngium-purple',
  'craspedia-yellow',
  'ornithogalum-arabicum',
  'hydrangea-blue-white',
  'miniclavel-surtido',
  'veronica-hot-pink',
  'alstroemeria-blanco-rojo',
  'ruscus-green'
);

with cats as (
  select slug, id from public.categorias
)
insert into public.productos (
  categoria_id, nombre, slug, variedad, color, tipo,
  largos_tallo_cm, tallo_minimo_es_desde, grados, tallos_por_ramo, ramos_por_caja, medida_caja,
  disponible, destacado, orden
)
select
  c.id, p.nombre, p.slug, p.variedad, p.color, p.tipo::public.tipo_catalogo,
  p.largos_tallo_cm, p.tallo_minimo_es_desde, p.grados, p.tallos_por_ramo, p.ramos_por_caja, p.medida_caja,
  p.disponible, p.destacado, p.orden
from (
  values
    ('flores-corte-focales', 'Ornithogalum', 'ornithogalum-white', 'White', 'White', 'exportacion_nacional', array[40], true, array['Estándar'], 10, 1, 'Caja Estándar Única', true, true, 1),
    ('flores-corte-focales', 'Eryngium', 'eryngium-purple', 'Purple', 'Purple', 'exportacion_nacional', array[50], false, array['Estándar'], 10, 1, 'Caja Estándar Única', true, true, 2),
    ('flores-corte-focales', 'Craspedia', 'craspedia-yellow', 'Yellow', 'Yellow', 'exportacion_nacional', array[70], false, array['Estándar'], 10, 1, 'Caja Estándar Única', true, true, 3),
    ('flores-corte-focales', 'Ornithogalum Arábico', 'ornithogalum-arabicum', 'Arabicum', 'Arábico', 'exportacion_nacional', array[50], true, array['Estándar'], 10, 1, 'Caja Estándar Única', true, false, 4),
    ('flores-corte-focales', 'Hydrangea', 'hydrangea-surtida', 'Blue / White', 'Blue, White', 'exportacion_nacional', array[50], true, array['Estándar'], 1, 1, 'Caja Estándar Única', true, true, 5),
    ('flores-corte-focales', 'Miniclavel', 'miniclavel-surtido', 'Surtido', 'Pink, Hot Pink, Bicolor, Verde, Rojo', 'exportacion_nacional', array[45], true, array['Estándar'], 1, 1, 'Caja Estándar Única', true, false, 6),
    ('rellenos-follajes', 'Verónica', 'veronica-hot-pink', 'Hot Pink', 'Hot Pink', 'exportacion_nacional', array[46], true, array['Estándar'], 1, 1, 'Caja Estándar Única', true, false, 7),
    ('rellenos-follajes', 'Alstroemeria', 'alstroemeria-bicolor', 'Blanco / Rojo', 'Blanco, Rojo', 'exportacion_nacional', array[60], false, array['Estándar'], 1, 1, 'Caja Estándar Única', true, false, 8),
    ('rellenos-follajes', 'Ruscus', 'ruscus-green', 'Green', 'Green', 'exportacion_nacional', array[40], true, array['Estándar'], 1, 1, 'Caja Estándar Única', true, true, 9)
) as p(
  cat_slug, nombre, slug, variedad, color, tipo,
  largos_tallo_cm, tallo_minimo_es_desde, grados, tallos_por_ramo, ramos_por_caja, medida_caja,
  disponible, destacado, orden
)
join cats c on c.slug = p.cat_slug;

select slug, nombre, color, largos_tallo_cm, tallo_minimo_es_desde, disponible
from public.productos
order by orden;
