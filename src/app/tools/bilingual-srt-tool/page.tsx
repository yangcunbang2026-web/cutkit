import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/catalog';
import { BilingualSrtClient } from '@/components/BilingualSrtClient';

export const metadata: Metadata = {
  title: 'Free Bilingual SRT Merger & EN/ZH Subtitle Alignment Tool',
  description:
    'Merge English and Chinese SRT files side-by-side in your browser. Auto-align by timestamp or index, swap top/bottom order, and export bilingual SRT, VTT, Markdown, or Remotion JSON.',
  alternates: {
    canonical: `${SITE_URL}/tools/bilingual-srt-tool/`,
    languages: {
      en: `${SITE_URL}/tools/bilingual-srt-tool/`,
      'zh-Hans': `${SITE_URL}/zh/tools/bilingual-srt-tool/`,
      'x-default': `${SITE_URL}/tools/bilingual-srt-tool/`,
    },
  },
};

export default function BilingualSrtPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-violet-400">
          Zero-Upload EN / 中文 Utility
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
          Bilingual SRT Alignment & Merger Tool
        </h1>
        <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed">
          Combine English and Chinese subtitle tracks locally in your browser—preview side-by-side, switch top/bottom
          display order, and export stacked <code className="font-mono text-zinc-200">.srt</code>,{' '}
          <code className="font-mono text-zinc-200">.vtt</code>, Markdown tables, or Remotion dual-language JSON.
        </p>
      </div>
      <div className="mt-8">
        <BilingualSrtClient lang="en" />
      </div>
    </div>
  );
}
