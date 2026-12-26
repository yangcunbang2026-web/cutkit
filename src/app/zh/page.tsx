import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Calculator, FileText, Languages, Layers, Sparkles, Workflow } from 'lucide-react';
import { SITE_URL, catalogMeta, publishedTemplates, workflows } from '@/lib/catalog';
import { TemplateCardPreview } from '@/components/TemplateCardPreview';

export const metadata: Metadata = {
  title: 'CutKit 中文版 — AI 自动剪辑 Remotion 动效模板库与双语字幕工具',
  description:
    '免费在线预览可交互的 Remotion 动效转场与字幕组件，一键复制 TSX 代码和 AI Agent 提示词，并提供零上传的中英双语 SRT 合并工具与帧数缓动计算器。',
  alternates: {
    canonical: `${SITE_URL}/zh/`,
    languages: {
      en: `${SITE_URL}/`,
      'zh-Hans': `${SITE_URL}/zh/`,
      'x-default': `${SITE_URL}/`,
    },
  },
};

export default function ZhHomePage() {
  const featured = publishedTemplates.slice(0, 6);

  return (
    <div className="bg-grid-subtle">
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-16 sm:px-6 sm:pt-24">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-200">
            <Sparkles className="h-3.5 w-3.5" />
            面向 Remotion / Claude Code / Codex 自动化剪辑流水线
          </div>
          <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl leading-[1.15]">
            用可交互 React 动效模板<br />加速 AI 全自动剪辑出片
          </h1>
          <p className="mt-5 max-w-2xl text-base text-zinc-400 sm:text-lg leading-relaxed">
            浏览器内直接预览与改字的 Remotion 动效模板库、MIT 授权动效提示词、音频驱动剪辑流程，以及零上传中英双语字幕工具。
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/zh/templates/"
              className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:bg-violet-500"
            >
              浏览 {catalogMeta.publishedTemplateCount} 个实时模板 <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/zh/tools/bilingual-srt-tool/"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-zinc-100 transition hover:bg-white/10"
            >
              打开中英双语字幕工具
            </Link>
          </div>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Layers, label: '原创可交互模板', value: `${catalogMeta.publishedTemplateCount} 个` },
            { icon: Sparkles, label: 'MIT 动效提示词', value: `${catalogMeta.publishedPromptCount} 条` },
            { icon: Workflow, label: '自动化剪辑流程', value: `${catalogMeta.workflowCount} 套` },
            { icon: Languages, label: '免费零上传工具', value: '3 款' },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="card-surface rounded-2xl p-4">
              <div className="flex items-center gap-2 text-xs text-zinc-400">
                <Icon className="h-4 w-4 text-violet-400" />
                <span>{label}</span>
              </div>
              <p className="mt-2 font-display text-2xl font-bold text-white">{value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-violet-400">实时组件库</p>
            <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">精选 Remotion 动效模板</h2>
          </div>
          <Link href="/zh/templates/" className="text-sm font-medium text-violet-300 hover:text-violet-200 transition">
            查看全部 →
          </Link>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((tpl) => (
            <Link key={tpl.slug} href={`/templates/${tpl.slug}/`} className="group card-surface rounded-2xl p-3.5 transition hover:border-violet-500/50">
              <TemplateCardPreview template={tpl} />
              <div className="mt-3 px-1">
                <span className="text-[11px] font-medium uppercase tracking-wider text-violet-300">{tpl.actionType}</span>
                <h3 className="mt-1 font-display text-base font-semibold text-white group-hover:text-violet-200 transition">{tpl.title}</h3>
                <p className="mt-1 line-clamp-2 text-xs text-zinc-400">{tpl.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">零上传浏览器工具</p>
        <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">中英双语剪辑实用微工具</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          <Link href="/zh/tools/bilingual-srt-tool/" className="card-surface rounded-2xl p-6 transition hover:border-violet-500/50">
            <Languages className="h-6 w-6 text-violet-400" />
            <h3 className="mt-3 font-display text-lg font-semibold text-white">中英双语字幕合并工具</h3>
            <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
              英中 SRT 自动按时间码对齐，一键切换上下顺序，导出双语 SRT / WebVTT / MD 对照表 / Remotion JSON。
            </p>
          </Link>
          <Link href="/zh/tools/srt-pace-checker/" className="card-surface rounded-2xl p-6 transition hover:border-emerald-500/50">
            <FileText className="h-6 w-6 text-emerald-400" />
            <h3 className="mt-3 font-display text-lg font-semibold text-white">SRT 语速检测与转换</h3>
            <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
              检测 CPS/WPM 过快字幕，支持时间轴整体平移（ms）、转 WebVTT 与纯文本稿件。
            </p>
          </Link>
          <Link href="/zh/tools/remotion-timing-calculator/" className="card-surface rounded-2xl p-6 transition hover:border-violet-500/50">
            <Calculator className="h-6 w-6 text-violet-400" />
            <h3 className="mt-3 font-display text-lg font-semibold text-white">Remotion 帧数与缓动计算器</h3>
            <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
              24/25/30/60fps 秒数与帧号互转，实时预览缓动曲线并复制 interpolate() / spring() 代码。
            </p>
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-20 pt-8 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-2xl font-bold text-white">自动化剪辑流程（中英互通）</h2>
          <Link href="/zh/workflows/" className="text-sm font-medium text-violet-300 hover:text-violet-200 transition">
            全部 {workflows.length} 套 →
          </Link>
        </div>
        <p className="mt-2 text-sm text-zinc-400">
          涵盖音频驱动时间轴绑定、句型到动作映射、Claude Code/Codex + Remotion 自动化、录屏推镜交接与渲染前 QA 检查单。
        </p>
      </section>
    </div>
  );
}
