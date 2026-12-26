import type { Metadata } from 'next';
import { SITE_URL, catalogMeta, publishedTemplates } from '@/lib/catalog';
import { TemplateCatalogClient } from '@/components/TemplateCatalogClient';

export const metadata: Metadata = {
  title: 'Remotion 动效模板库（中文导览）',
  description:
    '浏览 14 个原创零外链素材的 Remotion 转场、交接与字幕动画组件，支持浏览器内实时预览、改字换肤与复制 TSX 代码。',
  alternates: {
    canonical: `${SITE_URL}/zh/templates/`,
    languages: {
      en: `${SITE_URL}/templates/`,
      'zh-Hans': `${SITE_URL}/zh/templates/`,
      'x-default': `${SITE_URL}/templates/`,
    },
  },
};

export default function ZhTemplatesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-violet-400">第一批上线（Cohort 1）</p>
          <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">Remotion 动效模板库</h1>
          <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed">
            共 {catalogMeta.publishedTemplateCount} 个原创 React/Remotion 组件，零外部字体/音视频依赖。点击任意卡片即可进入详情页实时播放、切换 16:9 / 9:16 并复制代码或 AI Agent 提示词。
          </p>
        </div>
        <a
          href="/downloads/cutkit-starter-templates.zip"
          download
          className="inline-flex shrink-0 items-center justify-center rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-4 py-2.5 text-sm font-semibold text-emerald-200 transition hover:bg-emerald-500/25"
        >
          免费下载 14 套 TSX 源码包 (.zip)
        </a>
      </div>
      <div className="mt-8">
        <TemplateCatalogClient templates={publishedTemplates} />
      </div>
    </div>
  );
}
