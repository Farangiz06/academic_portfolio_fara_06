
import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { jsonLdOrg } from '@/lib/seo';
import { getDict } from '@/lib/i18n';
import { cookies } from 'next/headers';

export const metadata: Metadata = {
  title: 'Farangiz — Akademik Portfolio',
  description: "Akademik ishlar, maqolalar, yutuqlar va bog'lanish sahifasi.",
  icons: [{ rel:'icon', url:'/favicon.ico' }],
  openGraph: {
    title: 'Farangiz — Akademik Portfolio',
    description: "Akademik ishlar, maqolalar, yutuqlar va bog'lanish sahifasi.",
    url: 'https://your-domain.example',
    siteName: 'Farangiz Portfolio',
    images: [{ url: '/placeholder.jpg', width: 1200, height: 630 }],
    locale: 'uz_UZ',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Farangiz — Akademik Portfolio',
    description: "Akademik ishlar, maqolalar, yutuqlar va bog'lanish sahifasi.",
    images: ['/placeholder.jpg']
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = (cookies().get('lang')?.value as any) || 'uz';
  const labels = getDict(lang);
  const script = JSON.stringify(jsonLdOrg());
  const inject = `window.__t=${JSON.stringify(labels)};`;

  return (
    <html lang={lang}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: script }} />
        <meta name="theme-color" content="#C5A217" />
        <meta name="robots" content="index, follow" />
        <link rel="preload" href="/placeholder.jpg" as="image" />
      </head>
      <body>
        <script dangerouslySetInnerHTML={{ __html: inject }} />
        <Navbar />
        <main className="container">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
