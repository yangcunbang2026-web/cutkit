import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/catalog';
import { SrtSplitterClient } from '@/components/SrtSplitterClient';

export const metadata: Metadata = {
  title: '免费 SRT 长字幕自动拆条与 LRC 转换工具',
  description:
    '纯前端零上传的长字幕自动拆分工具：按每条最大字符数自动切分中英字幕并等比分配时间码，一键导出短字幕 SRT、LRC 歌词或纯文本。',
  alternates: {
    canonical: `${SITE_URL}/zh/tools/srt-line-splitter/`,
    languages: {
      en: `${SITE_URL}/tools/srt-line-splitter/`,
      'zh-Hans': `${SITE_URL}/zh/tools/srt-line-splitter/`,
      'x-default': `${SITE_URL}/tools/srt-line-splitter/`,
    },
  },
};

export default function ZhSrtSplitterPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">纯前端零上传工具</p>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">SRT 长字幕自动拆条与 LRC 转换</h1>
        <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed">
          把横屏长字幕按最大字符数自动拆成适合 9:16 竖屏阅读的短字幕，并支持一键转成{' '}
          <code className="font-mono text-zinc-200">.lrc</code> 或纯文本。
        </p>
      </div>
      <div className="mt-8">
        <SrtSplitterClient lang="zh" />
      </div>
    </div>
  );
}
