import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/catalog';
import { SrtPaceToolClient } from '@/components/SrtPaceToolClient';

export const metadata: Metadata = {
  title: '免费 SRT 语速检测、转 WebVTT 与 Remotion JSON 工具',
  description:
    '纯前端零上传检查 SRT 字幕 CPS/WPM 阅读速度，支持时间轴平移、导出 WebVTT (.vtt)、纯文本口播稿及 Remotion 帧索引 JSON。',
  alternates: {
    canonical: `${SITE_URL}/zh/tools/srt-pace-checker/`,
    languages: {
      en: `${SITE_URL}/tools/srt-pace-checker/`,
      'zh-Hans': `${SITE_URL}/zh/tools/srt-pace-checker/`,
      'x-default': `${SITE_URL}/tools/srt-pace-checker/`,
    },
  },
};

export default function ZhSrtPacePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">纯前端零上传</p>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">SRT 语速检测与转换工具</h1>
        <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed">
          渲染前检查过快字幕（CPS / WPM），支持整体时间轴平移（ms）、一键导出 WebVTT、纯文本脚本和 Remotion 帧索引 JSON。所有数据仅在本地浏览器处理。
        </p>
      </div>
      <div className="mt-8">
        <SrtPaceToolClient />
      </div>
    </div>
  );
}
