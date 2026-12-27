import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/catalog';
import { SrtPaceToolClient } from '@/components/SrtPaceToolClient';

export const metadata: Metadata = {
  title: 'Free SRT Pace Checker, Script Extractor & Remotion JSON Tool',
  description:
    'Analyze SRT subtitle CPS/WPM reading speed, spot rushed cues, convert SRT to clean plain-text script, or export frame-indexed JSON for Remotion pipelines. Runs 100% in browser.',
  alternates: { canonical: `${SITE_URL}/tools/srt-pace-checker/` },
};

export default function SrtPaceCheckerPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'SRT Pace Checker & Remotion JSON Converter',
    applicationCategory: 'MultimediaApplication',
    operatingSystem: 'Any (Browser-based)',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    url: `${SITE_URL}/tools/srt-pace-checker/`,
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
          Free Client-Side Tool
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
          SRT Pace Checker & Script Converter
        </h1>
        <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed">
          Check subtitle reading speed (CPS & WPM), flag fast captions before rendering, extract a clean script, or
          generate frame-indexed JSON ready for Remotion compositions. Nothing is uploaded to any server.
        </p>
      </div>

      <div className="mt-8">
        <SrtPaceToolClient />
      </div>
    </div>
  );
}
