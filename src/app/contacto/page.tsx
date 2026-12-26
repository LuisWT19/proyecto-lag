import { Suspense } from 'react';
import { ContactoFormulario } from '@/components/ContactoFormulario';
import { obtenerConfiguracionNegocio } from '@/lib/catalogo';

async function ContactoContenido() {
  const config = await obtenerConfiguracionNegocio();

  const ciudadPais = config?.ciudad_pais ?? 'Quito, Ecuador';
  const emailContacto = config?.email_contacto ?? 'luisguagrilla011076gmail.com';
  const whatsappVentas = config?.whatsapp_ventas ?? '593984761229';

  return (
    <ContactoFormulario
      ciudadPais={ciudadPais}
      emailContacto={emailContacto}
      whatsappVentas={whatsappVentas}
    />
  );
}

export default function ContactoPage() {
  return (
    <main className="overflow-x-clip">
      <section className="flex min-h-[46vh] flex-col justify-end bg-gradient-to-br from-emerald-950 via-emerald-900 to-stone-900 px-6 pb-16 pt-28 text-amber-50">
        <div className="mx-auto w-full max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-300">
            Atención Directa · Finca LAG
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Contacto y Cotizaciones
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-emerald-100/90 sm:text-base">
            Escríbenos para abastecimiento mayorista, eventos o consultas sobre nuestras variedades.
          </p>
        </div>
      </section>

      <Suspense
        fallback={
          <section className="mx-auto max-w-6xl px-4 py-14 text-center text-sm text-stone-600 sm:px-6">
            Cargando datos de contacto de Finca LAG...
          </section>
        }
      >
        <ContactoContenido />
      </Suspense>
    </main>
  );
}
