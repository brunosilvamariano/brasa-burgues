import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '@/styles/globals.css';
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:4180'),
  title: 'Brasa 47 — Smash do seu jeito',
  description:
    'Conheça os burgers da Brasa 47 e monte sua combinação. Uma experiência interativa de hamburgueria, criada para o portfólio da Clarideias Digitais.',
  robots: { index: false, follow: false },
  icons: { icon: '/brand/favicon.svg', apple: '/brand/icon-180.png' },
  openGraph: {
    title: 'Brasa 47 — Smash do seu jeito',
    description: 'Seu burger. Suas regras. Projeto demonstrativo da Clarideias Digitais.',
    images: [
      {
        url: '/images/hero/hero-desktop.webp',
        width: 1536,
        height: 1024,
        alt: 'Hambúrguer Brasa 47 com cheddar e picles.',
      },
    ],
    locale: 'pt_BR',
    type: 'website',
  },
};
export const viewport: Viewport = { themeColor: '#171513' };
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link
          rel="preload"
          href="/fonts/bricolage-grotesque/bricolage-grotesque-latin-variable.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <a href="#conteudo" className="skip-link">
          Pular para o conteúdo
        </a>
        {children}
      </body>
    </html>
  );
}
