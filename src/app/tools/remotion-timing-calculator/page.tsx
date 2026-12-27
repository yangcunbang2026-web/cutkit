import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/catalog';
import { TimingCalcClient } from '@/components/TimingCalcClient';

export const metadata: Metadata = {
  title: 'Remotion Frame, Timecode & Spring Easing Calculator',
  description:
    'Convert seconds and milliseconds to exact video frames at 24/25/30/60fps. Preview easing curves and generate copy-paste Remotion interpolate() and spring() snippets.',
  alternates: { canonical: `${SITE_URL}/tools/remotion-timing-calculator/` },
};

export default function TimingCalcPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Remotion Frame & Easing Calculator',
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Any (Browser-based)',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    url: `${SITE_URL}/tools/remotion-timing-calculator/`,
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-violet-400">
          Free Developer Utility
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
          Remotion Frame & Easing Calculator
        </h1>
        <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed">
          Calculate exact start/end frame numbers across 24, 25, 30, and 60fps, preview motion curves, and copy
          typed Remotion <code className="font-mono text-zinc-200">interpolate()</code> or{' '}
          <code className="font-mono text-zinc-200">spring()</code> code.
        </p>
      </div>

      <div className="mt-8">
        <TimingCalcClient />
      </div>
    </div>
  );
}
