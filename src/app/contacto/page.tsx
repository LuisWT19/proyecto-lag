'use client';

import { FormEvent, useState } from 'react';
import { CONFIG_NEGOCIO_MOCK } from '@/data/catalogoMock';

export default function ContactoPage() {
  const [enviado, setEnviado] = useState(false);

  const manejarEnvio = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setEnviado(true);
  };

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

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid overflow-hidden rounded-3xl border border-stone-200 shadow-lg lg:grid-cols-12">
          {/* Panel oscuro izquierdo */}
          <div className="flex flex-col justify-between bg-emerald-950 p-8 text-amber-50 sm:p-10 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-emerald-300">
                ¿Buscas información?
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-white">
                Contáctanos
              </h2>
              <p className="mt-4 text-sm text-emerald-100/80">
                {CONFIG_NEGOCIO_MOCK.ciudad_pais}
              </p>

              <ul className="mt-6 space-y-3 text-sm text-amber-50/90">
                <li>📱 +593 98 476 1229</li>
                <li>✉️ {CONFIG_NEGOCIO_MOCK.email_contacto}</li>
              </ul>
            </div>

            <p className="mt-10 rounded-xl border border-emerald-800 bg-emerald-900/50 p-4 text-xs leading-relaxed text-emerald-100/80">
              Nota: en esta Fase 2 el formulario muestra confirmación local; en la siguiente etapa conectaremos el envío automático hacia el correo de LAG.
            </p>
          </div>

          {/* Formulario cálido derecho */}
          <div className="bg-[#f3ede2] p-8 sm:p-10 lg:col-span-7">
            {enviado ? (
              <div className="flex h-full flex-col items-center justify-center rounded-2xl bg-white p-8 text-center">
                <p className="text-xl font-semibold text-emerald-950">
                  Solicitud registrada
                </p>
                <p className="mt-2 max-w-md text-sm text-stone-600">
                  Tu mensaje quedó listo para enviarse a{' '}
                  <strong>{CONFIG_NEGOCIO_MOCK.email_contacto}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => setEnviado(false)}
                  className="mt-6 rounded-xl bg-emerald-950 px-5 py-2.5 text-xs font-semibold text-amber-50"
                >
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <form onSubmit={manejarEnvio} className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-stone-700">
                    Nombre*
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Tu nombre"
                    className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm focus:border-emerald-800 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700">
                    Empresa*
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="Nombre de empresa o proyecto"
                    className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm focus:border-emerald-800 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700">
                    Teléfono
                  </label>
                  <input
                    type="tel"
                    placeholder="+593 ..."
                    className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm focus:border-emerald-800 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700">
                    Correo electrónico*
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="correo@empresa.com"
                    className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm focus:border-emerald-800 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700">
                    País*
                  </label>
                  <input
                    required
                    type="text"
                    defaultValue="Ecuador"
                    className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm focus:border-emerald-800 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700">
                    Tipo de negocio*
                  </label>
                  <select
                    required
                    defaultValue="Mayorista / Exportación"
                    className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm focus:border-emerald-800 focus:outline-none"
                  >
                    <option value="Mayorista / Exportación">
                      Mayorista / Exportación
                    </option>
                    <option value="Mercado nacional">Mercado nacional</option>
                    <option value="Eventos y arreglos">Eventos y arreglos</option>
                    <option value="Obsequio individual">Obsequio individual</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-stone-700">
                    ¿Has importado flores desde Ecuador antes?*
                  </label>
                  <select
                    required
                    defaultValue="No aplica / Nacional"
                    className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm focus:border-emerald-800 focus:outline-none"
                  >
                    <option value="Sí">Sí</option>
                    <option value="No">No</option>
                    <option value="No aplica / Nacional">No aplica / Nacional</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-stone-700">
                    Tu mensaje
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Indica variedades, largos de tallo o fecha del evento..."
                    className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm focus:border-emerald-800 focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="rounded-xl bg-emerald-950 px-7 py-3 text-xs font-semibold uppercase tracking-widest text-amber-50 transition hover:bg-emerald-900"
                  >
                    Enviar
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
