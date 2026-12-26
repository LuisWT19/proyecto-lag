import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'LAG | Finca Florícola — Catálogo y Diseño Floral',
  description:
    'Flores que conectan: abastecimiento por tallos, empaque de caja única y diseño floral a un clic.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className="bg-[#faf8f5] text-stone-900 antialiased selection:bg-emerald-900 selection:text-amber-50">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
