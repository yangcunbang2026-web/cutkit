import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/catalog';
import { ScriptDurationClient } from '@/components/ScriptDurationClient';

export const metadata: Metadata = {
  title: '免费口播脚本时长估算器（中英混合 / Remotion 帧数）',
  description:
    '纯前端零上传口播稿时长计算工具：自动统计英文词数与中文字数，估算标准/慢速/快速时长并输出 24/25/30/60fps Remotion 帧数。',
  alternates: {
    canonical: `${SITE_URL}/zh/tools/script-duration-calculator/`,
    languages: {
      en: `${SITE_URL}/tools/script-duration-calculator/`,
      'zh-Hans': `${SITE_URL}/zh/tools/script-duration-calculator/`,
      'x-default': `${SITE_URL}/tools/script-duration-calculator/`,
    },
  },
};

export default function ZhScriptDurationPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-violet-400">纯前端零上传工具</p>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">口播脚本时长与帧数估算器</h1>
        <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed">
          支持英文、中文及中英混合稿件，一键估算预计时长、慢/快语速区间，以及 Remotion 工程所需的精确{' '}
          <code className="font-mono text-zinc-200">durationInFrames</code>。
        </p>
      </div>
      <div className="mt-8">
        <ScriptDurationClient lang="zh" />
      </div>
    </div>
  );
}
