'use client';

import { useEffect, useState } from 'react';

interface TypewriterVariedadProps {
  variedades: string[];
}

export function TypewriterVariedad({ variedades }: TypewriterVariedadProps) {
  const [indice, setIndice] = useState(0);
  const [texto, setTexto] = useState('');
  const [borrando, setBorrando] = useState(false);

  useEffect(() => {
    if (variedades.length === 0) return;

    const palabraActual = variedades[indice % variedades.length];
    let delay = borrando ? 55 : 95;

    if (!borrando && texto === palabraActual) {
      delay = 1500;
    } else if (borrando && texto === '') {
      delay = 260;
    }

    const timer = window.setTimeout(() => {
      if (!borrando && texto.length < palabraActual.length) {
        setTexto(palabraActual.slice(0, texto.length + 1));
      } else if (!borrando && texto === palabraActual) {
        setBorrando(true);
      } else if (borrando && texto.length > 0) {
        setTexto(texto.slice(0, -1));
      } else {
        setBorrando(false);
        setIndice((prev) => (prev + 1) % variedades.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [texto, borrando, indice, variedades]);

  return (
    <span className="inline-flex items-center border-b-2 border-emerald-800/40 pb-0.5 font-semibold text-emerald-900">
      {texto}
      <span className="ml-0.5 inline-block h-7 w-[2px] animate-pulse bg-emerald-800 align-middle" />
    </span>
  );
}
