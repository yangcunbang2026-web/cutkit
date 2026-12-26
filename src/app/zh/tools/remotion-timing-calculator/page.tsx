import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/catalog';
import { TimingCalcClient } from '@/components/TimingCalcClient';

export const metadata: Metadata = {
  title: 'Remotion 帧数、时间码与缓动曲线计算器',
  description:
    '在 24/25/30/60fps 下精确换算秒数、毫秒、帧号与时间码，实时预览缓动曲线并一键复制 Remotion interpolate() / spring() 代码。',
  alternates: {
    canonical: `${SITE_URL}/zh/tools/remotion-timing-calculator/`,
    languages: {
      en: `${SITE_URL}/tools/remotion-timing-calculator/`,
      'zh-Hans': `${SITE_URL}/zh/tools/remotion-timing-calculator/`,
      'x-default': `${SITE_URL}/tools/remotion-timing-calculator/`,
    },
  },
};

export default function ZhTimingCalcPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-violet-400">免费开发工具</p>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">Remotion 帧数与缓动计算器</h1>
        <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed">
          精确计算 24/25/30/60fps 起止帧号与时间码，预览缓动曲线并直接复制 Remotion 代码片段。
        </p>
      </div>
      <div className="mt-8">
        <TimingCalcClient />
      </div>
    </div>
  );
}
