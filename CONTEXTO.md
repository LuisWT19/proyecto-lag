# Proyecto LAG — Contexto de Desarrollo
## Estado Actual
- Fase completada: Fase 1 (Base de Datos en Supabase PostgreSQL).
- Estado del entorno local: Pendiente crear carpeta `proyecto-lag` en VS Code y
repositorio GitHub (se inicializarán al arrancar Fase 2).
## Arquitectura de Base de Datos (Supabase)
- Tablas activas: `categorias` (3 registros), `productos` (9 variedades reales),
`configuracion_negocio` (1 registro).
- Enum: `tipo_catalogo` (`exportacion_nacional`, `eventos`).
- Seguridad: Row Level Security (RLS) activo en todas las tablas; lectura pública
solo para registros activos/disponibles; escritura restringida mediante
`public.es_admin()`.
- Reglas de negocio: Sin precios públicos; cotización directa vía WhatsApp
(`wa.me`); empaque de caja única; columna `tallo_minimo_es_desde` controla si el
largo en `largos_tallo_cm` se muestra como medida fija o "desde X cm en adelante".
## Próximo Paso (Fase 2)
- Inicializar proyecto Next.js + React + TypeScript + Tailwind CSS en local
(`localhost:3000`) y diseñar la portada y tarjetas del catálogo.