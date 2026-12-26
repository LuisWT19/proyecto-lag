'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const ENLACES = [
  { href: '/', etiqueta: 'Inicio' },
  { href: '/nosotros', etiqueta: 'Nosotros' },
  { href: '/catalogo', etiqueta: 'Catálogo' },
  { href: '/contacto', etiqueta: 'Contacto' },
];

export function Header() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(true);
  const [enTope, setEnTope] = useState(true);
  const [menuMovilAbierto, setMenuMovilAbierto] = useState(false);

  useEffect(() => {
    let ultimoScroll = window.scrollY;

    const manejarScroll = () => {
      const actual = window.scrollY;
      setEnTope(actual < 30);

      if (actual <= 30) {
        setVisible(true);
      } else if (actual > ultimoScroll && actual > 100) {
        // Bajando: ocultar hacia arriba
        setVisible(false);
        setMenuMovilAbierto(false);
      } else if (actual < ultimoScroll) {
        // Subiendo: mostrar desde arriba
        setVisible(true);
      }

      ultimoScroll = actual;
    };

    window.addEventListener('scroll', manejarScroll, { passive: true });
    return () => window.removeEventListener('scroll', manejarScroll);
  }, []);

  const esTransparente = enTope && (pathname === '/' || pathname === '/nosotros' || pathname === '/catalogo' || pathname === '/contacto');

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        visible ? 'translate-y-0' : '-translate-y-full'
      } ${
        esTransparente
          ? 'bg-emerald-950/40 text-amber-50 backdrop-blur-sm'
          : 'border-b border-emerald-950/10 bg-[#faf8f5]/95 text-emerald-950 shadow-sm backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3 group">
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold tracking-wider transition ${
              esTransparente
                ? 'bg-amber-50 text-emerald-950'
                : 'bg-emerald-950 text-amber-50'
            }`}
          >
            LAG
          </div>
          <div>
            <span className="block text-lg font-bold tracking-widest uppercase">
              LAG
            </span>
            <span
              className={`block text-[10px] tracking-wider uppercase ${
                esTransparente ? 'text-emerald-200' : 'text-stone-500'
              }`}
            >
              Finca Florícola
            </span>
          </div>
        </Link>

        {/* Navegación Escritorio */}
        <nav className="hidden items-center gap-8 md:flex">
          {ENLACES.map((item) => {
            const activo =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 text-xs font-semibold tracking-widest uppercase transition ${
                  activo
                    ? esTransparente
                      ? 'text-amber-200'
                      : 'text-emerald-900'
                    : esTransparente
                    ? 'text-amber-50/85 hover:text-white'
                    : 'text-stone-600 hover:text-emerald-950'
                }`}
              >
                {item.etiqueta}
                {activo && (
                  <span
                    className={`absolute bottom-0 left-0 h-0.5 w-full rounded-full ${
                      esTransparente ? 'bg-amber-200' : 'bg-emerald-900'
                    }`}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Acceso directo a cotización / contacto */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/catalogo"
            className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition ${
              esTransparente
                ? 'border border-amber-50/40 bg-white/10 text-amber-50 hover:bg-amber-50 hover:text-emerald-950'
                : 'bg-emerald-950 text-amber-50 hover:bg-emerald-900'
            }`}
          >
            Cotizar Pedido
          </Link>
        </div>

        {/* Botón menú móvil */}
        <button
          type="button"
          onClick={() => setMenuMovilAbierto(!menuMovilAbierto)}
          aria-label="Abrir menú"
          className="rounded-lg p-2 md:hidden"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {menuMovilAbierto ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Desplegable móvil */}
      {menuMovilAbierto && (
        <div className="border-t border-emerald-950/10 bg-[#faf8f5] px-6 py-4 text-emerald-950 md:hidden">
          <nav className="flex flex-col gap-3">
            {ENLACES.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuMovilAbierto(false)}
                className="py-1.5 text-sm font-semibold uppercase tracking-wider text-emerald-950"
              >
                {item.etiqueta}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
