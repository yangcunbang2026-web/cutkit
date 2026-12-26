import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/catalog';
import { SrtSplitterClient } from '@/components/SrtSplitterClient';

export const metadata: Metadata = {
  title: 'Free SRT Subtitle Line Splitter & LRC Converter',
  description:
    'Split long SRT subtitle lines automatically by max characters for crisp 9:16 mobile captions. Export clean split SRT, LRC lyrics, or plain text lines locally in your browser.',
  alternates: {
    canonical: `${SITE_URL}/tools/srt-line-splitter/`,
    languages: {
      en: `${SITE_URL}/tools/srt-line-splitter/`,
      'zh-Hans': `${SITE_URL}/zh/tools/srt-line-splitter/`,
      'x-default': `${SITE_URL}/tools/srt-line-splitter/`,
    },
  },
};

export default function SrtSplitterPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">Free Client-Side Tool</p>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
          SRT Line Splitter & LRC Converter
        </h1>
        <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed">
          Automatically split wide captions into readable mobile-friendly cues while keeping proportional timestamps,
          or convert <code className="font-mono text-zinc-200">.srt</code> straight to{' '}
          <code className="font-mono text-zinc-200">.lrc</code> and <code className="font-mono text-zinc-200">.txt</code>.
        </p>
      </div>
      <div className="mt-8">
        <SrtSplitterClient lang="en" />
      </div>
    </div>
  );
}
