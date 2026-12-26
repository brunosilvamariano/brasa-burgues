import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import '@/styles/globals.css';

const productionUrl = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL || 'brasaburgues.vercel.app'}`;
const configuredUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.NODE_ENV === 'production' ? productionUrl : 'http://localhost:4180'),
);
// Local .env values must never leak into a published social preview.
const publicUrl =
  process.env.NODE_ENV === 'production' &&
  ['localhost', '127.0.0.1', '[::1]'].includes(configuredUrl.hostname)
    ? new URL(productionUrl)
    : configuredUrl;
const shareImage = {
  url: '/images/social/brasa47-share.png',
  width: 3840,
  height: 1778,
  type: 'image/png',
  alt: 'Brasa 47 — Seu burger. Suas regras. Hambúrguer artesanal com cheddar e picles.',
};
export const metadata: Metadata = {
  metadataBase: publicUrl,
  title: 'Brasa 47 — Smash do seu jeito',
  description:
    'Conheça os burgers da Brasa 47 e monte sua combinação. Escolha seus ingredientes e faça seu pedido pelo WhatsApp.',
  robots: { index: false, follow: false },
  icons: { icon: '/brand/favicon.svg', apple: '/brand/icon-180.png' },
  openGraph: {
    title: 'Brasa 47 — Smash do seu jeito',
    description: 'Seu burger. Suas regras. Monte sua combinação e peça pelo WhatsApp.',
    url: '/',
    siteName: 'Brasa 47',
    images: [shareImage],
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Brasa 47 — Smash do seu jeito',
    description: 'Seu burger. Suas regras. Monte sua combinação e peça pelo WhatsApp.',
    images: [shareImage],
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
