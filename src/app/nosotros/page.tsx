import Link from 'next/link';
import { Suspense } from 'react';
import { obtenerConfiguracionNegocio } from '@/lib/catalogo';

const VALORES = [
  {
    titulo: 'Calidad de Origen',
    detalle: 'Cuidado minucioso del corte, hidratación y presentación en cada variedad.',
  },
  {
    titulo: 'Transparencia B2B',
    detalle: 'Especificaciones claras de tallo, color y empaque antes de cerrar cotización.',
  },
  {
    titulo: 'Versatilidad Floral',
    detalle: 'Respaldo tanto para pedidos por caja como para arreglos de eventos y obsequios.',
  },
  {
    titulo: 'Mejora Continua',
    detalle: 'Procesos digitales y logísticos pensados para crecer de forma sostenible.',
  },
];

async function HeroNosotros() {
  const config = await obtenerConfiguracionNegocio();
  const ciudadPais = config?.ciudad_pais ?? 'Quito, Ecuador';

  return (
    <section className="flex min-h-[62vh] flex-col justify-end bg-gradient-to-br from-emerald-950 via-emerald-900 to-stone-900 px-6 pb-16 pt-28 text-amber-50">
      <div className="mx-auto w-full max-w-6xl">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-300">
          Quiénes Somos · {ciudadPais}
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Finca LAG: tradición y frescura en cada tallo
        </h1>
        <p className="mt-4 max-w-2xl text-base text-emerald-100/90">
          Flores que conectan: abastecimiento por tallos y diseño floral a un clic.
        </p>
      </div>
    </section>
  );
}

export default function NosotrosPage() {
  return (
    <main className="overflow-x-clip">
      <Suspense
        fallback={
          <section className="flex min-h-[62vh] flex-col justify-end bg-gradient-to-br from-emerald-950 via-emerald-900 to-stone-900 px-6 pb-16 pt-28 text-amber-50">
            <div className="mx-auto w-full max-w-6xl">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-300">
                Quiénes Somos · Quito, Ecuador
              </p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Finca LAG: tradición y frescura en cada tallo
              </h1>
            </div>
          </section>
        }
      >
        <HeroNosotros />
      </Suspense>

      {/* Finca y oferta */}
      <section className="relative z-10 grid grid-cols-1 md:grid-cols-2">
        <div className="bg-[#e7ede8] p-10 text-emerald-950 sm:p-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-800">
            Nuestra Finca
          </p>
          <p className="mt-4 text-base leading-relaxed text-stone-700">
            En <strong>Finca LAG</strong> cultivamos y seleccionamos variedades de corte, rellenos y follajes enfocadas en mantener tallos firmes, coloración fiel y durabilidad en florero.
          </p>
        </div>
        <div className="bg-[#f3ede2] p-10 text-stone-800 sm:p-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-900">
            Abastecimiento y Diseño
          </p>
          <p className="mt-4 text-base leading-relaxed text-stone-700">
            Atendemos tanto el abastecimiento por tallos y caja única para comercio mayorista como la elaboración de arreglos para eventos y obsequios individuales.
          </p>
        </div>
      </section>

      {/* Misión y Visión (borradores editables) */}
      <section className="bg-white px-4 py-20 sm:px-6">
        <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-2">
          <div className="rounded-3xl border border-stone-200 bg-[#faf8f5] p-8 text-center">
            <span className="inline-block rounded-full bg-emerald-950/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-900">
              Borrador editable
            </span>
            <h2 className="mt-4 text-3xl font-semibold text-emerald-950">
              Misión
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-stone-700 sm:text-base">
              Abastecer a clientes mayoristas, organizadores de eventos y hogares con flores frescas de Finca LAG mediante una cotización ágil, empaque confiable y atención cercana.
            </p>
          </div>

          <div className="rounded-3xl border border-stone-200 bg-[#faf8f5] p-8 text-center">
            <span className="inline-block rounded-full bg-emerald-950/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-900">
              Borrador editable
            </span>
            <h2 className="mt-4 text-3xl font-semibold text-emerald-950">
              Visión
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-stone-700 sm:text-base">
              Consolidar a LAG como una finca florícola referente por la consistencia de sus variedades, la trazabilidad de su catálogo digital y la confianza en cada entrega.
            </p>
          </div>
        </div>
      </section>

      {/* Nuestros Valores */}
      <section className="bg-emerald-950 px-4 py-20 text-amber-50 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-semibold text-white">
            Nuestros Valores
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALORES.map((val) => (
              <div
                key={val.titulo}
                className="rounded-2xl border border-emerald-800/70 bg-emerald-900/40 p-6"
              >
                <h3 className="text-lg font-semibold text-amber-200">
                  {val.titulo}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-emerald-100/85">
                  {val.detalle}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/catalogo"
              className="inline-flex rounded-xl bg-amber-50 px-7 py-3 text-sm font-semibold text-emerald-950 transition hover:bg-amber-100"
            >
              Ir al catálogo
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
