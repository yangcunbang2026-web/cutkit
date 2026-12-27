import type { Metadata } from 'next';
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { SITE_NAME, SITE_URL } from '@/lib/catalog';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space' });
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — AI Video Automation Motion Library & Remotion Workflows`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    'Interactive Remotion motion graphics templates, MIT-licensed AI video motion prompts, browser-side SRT utilities, and audio-first automated editing workflows.',
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    title: `${SITE_NAME} — AI Video Automation Motion Library`,
    description:
      'Preview live React/Remotion transitions and kinetic captions in your browser, copy agent-ready prompts, and automate editing with free SRT tools.',
    url: `${SITE_URL}/`,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'CutKit — Playable Remotion Templates & Zero-Upload SRT Tools',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} — AI Video Automation Motion Library`,
    description:
      'Live playable Remotion components, automated editing workflows, and free SRT pacing tools.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const siteJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      description:
        'Open-source interactive Remotion motion graphics library, MIT motion prompts, and zero-upload bilingual SRT browser tools.',
    },
    {
      '@type': 'SoftwareApplication',
      name: SITE_NAME,
      applicationCategory: 'MultimediaApplication',
      operatingSystem: 'Any (Browser-based)',
      url: `${SITE_URL}/`,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      license: 'https://opensource.org/licenses/MIT',
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen flex flex-col font-sans bg-[#09090B] text-zinc-100">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
