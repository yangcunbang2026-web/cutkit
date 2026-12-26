import type { Metadata } from 'next';
import { SITE_URL } from '@/lib/catalog';
import { BilingualSrtClient } from '@/components/BilingualSrtClient';

export const metadata: Metadata = {
  title: '免费中英双语字幕合并与对照工具（SRT / WebVTT / Remotion JSON）',
  description:
    '纯前端零上传的中英双语字幕合并工具：按时间码或序号自动对齐英文与中文 SRT，一键切换英上中下/中上英下，导出双语 SRT、VTT、Markdown 对照表和 Remotion 双语 JSON。',
  alternates: {
    canonical: `${SITE_URL}/zh/tools/bilingual-srt-tool/`,
    languages: {
      en: `${SITE_URL}/tools/bilingual-srt-tool/`,
      'zh-Hans': `${SITE_URL}/zh/tools/bilingual-srt-tool/`,
      'x-default': `${SITE_URL}/tools/bilingual-srt-tool/`,
    },
  },
};

export default function ZhBilingualSrtPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-violet-400">
          纯前端零上传 · 中英对照工具
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
          中英双语字幕合并与对齐工具
        </h1>
        <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed">
          把英文与中文 <code className="font-mono text-zinc-200">.srt</code> 字幕在浏览器内一键对齐合并，实时预览双语对照表，自由切换英上中下或中上英下，并直接导出双语 SRT、WebVTT、Markdown 表格或 Remotion 双语 JSON。
        </p>
      </div>
      <div className="mt-8">
        <BilingualSrtClient lang="zh" />
      </div>
    </div>
  );
}
