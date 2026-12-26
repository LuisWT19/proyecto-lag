# Proyecto LAG — Contexto de Desarrollo

## Estado Actual
- Fases completadas:
  - Fase 1: Base de datos en Supabase PostgreSQL (`categorias`, `productos`, `configuracion_negocio`, RLS activo y 9 variedades reales).
  - Fase 2: Proyecto Next.js 16.5.3 + TypeScript + Tailwind CSS + Turbopack en `C:\Users\ASUS TUF A16\Documents\Luis\PROYECTOS\proyecto-lag`, multipágina (`/`, `/nosotros`, `/catalogo`, `/catalogo/[slug]`, `/contacto`), paleta verde bosque + crema, repositorio en GitHub (`LuisWT19/proyecto-lag`).
  - Fase 3: Conexión dinámica a Supabase (`@supabase/supabase-js`, `src/lib/catalogo.ts`, `src/lib/supabase/client.ts`), helper de imágenes Cloudinary (`src/lib/cloudinary.ts` con `remotePatterns` para `res.cloudinary.com` en `next.config.ts`), migración completa de `src/` eliminando dependencias de `catalogoMock` en código, fondo crema aplicado en `src/app/globals.css` y `src/app/catalogo/[slug]/page.tsx`, compatibilidad con `cacheComponents: true` / `partialPrefetching: true` mediante `<Suspense>`, y `npm run lint` + `npm run build` verificados en limpio.
- Pendientes operativos de contenido:
  - Subir las fotografías de las variedades a Cloudinary (carpeta `proyecto-lag/variedades/`) y registrar sus `imagen_public_id` / `imagen_url` en Supabase.
- Variables de entorno requeridas (`.env.local` / despliegue):
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`

## Arquitectura de Base de Datos (Supabase)
- Tablas activas: `categorias` (3 registros), `productos` (9 variedades reales), `configuracion_negocio` (1 registro).
- Enum: `tipo_catalogo` (`exportacion_nacional`, `eventos`).
- Seguridad: RLS activo; lectura pública solo para registros activos/disponibles; escritura restringida mediante `public.es_admin()`.
- Reglas de negocio: Sin precios públicos; cotización directa vía WhatsApp (`+593984761229`, correo `luisguagrilla011076gmail.com`, Quito, Ecuador); empaque de caja única; `tallo_minimo_es_desde` controla si `largos_tallo_cm` se muestra como medida fija o `Desde X cm+`.

## Próximo Paso (Fase 4)
- Desarrollar el carrito de cotización (cajas, tallos, grados o eventos) y generación dinámica del enlace `wa.me` con el resumen estructurado del pedido, probado en móvil y escritorio.
```[cite: 1, 2, 3, 5, 11, 12]

Cuando ya hayas guardado `CONTEXTO.md`, dime si quieres que te dé los comandos de `git add`, `git commit` y `git push` para PowerShell.
