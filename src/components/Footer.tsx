import Link from 'next/link';
import { CONFIG_NEGOCIO_MOCK } from '@/data/catalogoMock';

export function Footer() {
  const whatsappUrl = `https://wa.me/${CONFIG_NEGOCIO_MOCK.whatsapp_ventas}?text=${encodeURIComponent(
    CONFIG_NEGOCIO_MOCK.mensaje_prefijo
  )}`;

  return (
    <>
      <footer className="relative z-20 bg-emerald-950 text-amber-50/90">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-sm font-bold text-emerald-950">
                LAG
              </div>
              <div>
                <p className="text-lg font-bold tracking-widest uppercase text-white">
                  {CONFIG_NEGOCIO_MOCK.nombre_empresa}
                </p>
                <p className="text-xs text-emerald-300">
                  {CONFIG_NEGOCIO_MOCK.ciudad_pais}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-emerald-100/75">
              Flores que conectan: abastecimiento por tallos, empaque de caja única y diseño floral para eventos y obsequios individuales.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-amber-200">
              Navegación
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-white">
                  Inicio
                </Link>
              </li>
              <li>
                <Link href="/nosotros" className="hover:text-white">
                  Nosotros
                </Link>
              </li>
              <li>
                <Link href="/catalogo" className="hover:text-white">
                  Catálogo
                </Link>
              </li>
              <li>
                <Link href="/contacto" className="hover:text-white">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-amber-200">
              Contacto Directo
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-emerald-100/85">
              <li>📍 {CONFIG_NEGOCIO_MOCK.ciudad_pais}</li>
              <li>
                📱{' '}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-emerald-500/50 underline-offset-4 hover:text-white"
                >
                  +593 98 476 1229
                </a>
              </li>
              <li>
                ✉️{' '}
                <a
                  href={`mailto:${CONFIG_NEGOCIO_MOCK.email_contacto}`}
                  className="hover:text-white"
                >
                  {CONFIG_NEGOCIO_MOCK.email_contacto}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-emerald-900/80 px-4 py-5 text-center text-xs text-emerald-300/70">
          © {new Date().getFullYear()} Finca Florícola LAG · Todos los derechos reservados.
        </div>
      </footer>

      {/* Botón flotante de WhatsApp */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        className="fixed right-5 bottom-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-700 text-white shadow-lg ring-4 ring-white/80 transition hover:scale-105 hover:bg-emerald-600"
      >
        <svg className="h-7 w-7 fill-current" viewBox="0 0 24 24">
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z" />
        </svg>
      </a>
    </>
  );
}
