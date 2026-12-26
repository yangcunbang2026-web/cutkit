import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/catalog';
import { ScriptDurationClient } from '@/components/ScriptDurationClient';

export const metadata: Metadata = {
  title: 'Free Voiceover Script Duration & Word Count Calculator (EN / ZH)',
  description:
    'Estimate video speaking duration from any English, Chinese, or mixed script. Get exact Remotion frame counts (24/25/30/60fps) and slow/fast pacing ranges.',
  alternates: {
    canonical: `${SITE_URL}/tools/script-duration-calculator/`,
    languages: {
      en: `${SITE_URL}/tools/script-duration-calculator/`,
      'zh-Hans': `${SITE_URL}/zh/tools/script-duration-calculator/`,
      'x-default': `${SITE_URL}/tools/script-duration-calculator/`,
    },
  },
};

export default function ScriptDurationPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-violet-400">Free Client-Side Tool</p>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
          Voiceover Script Duration Calculator
        </h1>
        <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed">
          Paste any English, Chinese, or bilingual script to calculate speaking duration, slow/fast pacing ranges, and
          exact <code className="font-mono text-zinc-200">durationInFrames</code> for Remotion projects.
        </p>
      </div>
      <div className="mt-8">
        <ScriptDurationClient lang="en" />
      </div>
    </div>
  );
}
