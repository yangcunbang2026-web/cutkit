import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SITE_URL, workflows } from '@/lib/catalog';

const ZH_LABELS: Record<string, { title: string; summary: string }> = {
  'audio-first-remotion-pipeline': {
    title: '音频驱动的 AI 全自动剪辑流水线',
    summary: '先锁死配音与 SRT 字幕时间轴，再按词级时间戳绑定 Remotion 场景与动效，彻底避免音画错位。',
  },
  'sentence-to-motion-mapping': {
    title: '句型到动效的语义映射规范',
    summary: '别给每句话乱套转场：把钩子、步骤、对比、结论映射成固定动作词汇表，保持画面克制专业。',
  },
  'claude-code-codex-remotion-automation': {
    title: 'Claude Code / Codex + Remotion 自动化出片',
    summary: '用类型化模板库约束编程智能体输出，把高成本生成视频和零成本代码动效拆分处理。',
  },
  'screen-recording-focus-handoffs': {
    title: '零硬切录屏推镜与空间交接手法',
    summary: '用约 0.5 秒快推后定稳的镜头替代慢推飘移，配合角标驻留让教程步骤清晰不丢上下文。',
  },
  'pre-render-motion-qa-audit': {
    title: '渲染前动效 QA 与可读性检查单',
    summary: '在整片渲染前排查常量假运镜、字幕遮挡安全区、CPS 过快与接缝闪烁等高频问题。',
  },
  'talking-head-audio-mix-and-sfx': {
    title: '口播混音与 48kHz 音效节奏指南',
    summary: '人声压稳后给 BGM 留出 12–14 dB 呼吸空间避免鼓点被压死，关键转场前导 2–4 帧轻音效。',
  },
  'programmatic-srt-to-video-architecture': {
    title: 'SRT 到程序化视频架构（免费工具 + Remotion）',
    summary: '把浏览器端双语字幕工具直接接进类型化 Remotion 模板，告别手动拖时间轴。',
  },
  'open-source-video-seo-flywheel': {
    title: '开源视频工具站的出海 SEO 增长飞轮',
    summary: '全开源零付费墙换取外链与 Star，联动短视频 Demo、llms.txt 和广告/联盟/赞助变现。',
  },
};

export const metadata: Metadata = {
  title: 'AI 自动化剪辑工作流指南（中文导览）',
  description:
    '5 套结构化 AI 自动化视频剪辑指南：音频驱动时间轴、语义动效映射、编程智能体配合 Remotion、录屏推镜与渲染前质检。',
  alternates: {
    canonical: `${SITE_URL}/zh/workflows/`,
    languages: {
      en: `${SITE_URL}/workflows/`,
      'zh-Hans': `${SITE_URL}/zh/workflows/`,
      'x-default': `${SITE_URL}/workflows/`,
    },
  },
};

export default function ZhWorkflowsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">中英互通指南</p>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">AI 自动化剪辑工作流</h1>
        <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed">
          点击进入每套流程的英文完整步骤与参考配置代码（含 HowTo 结构化数据）。
        </p>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {workflows.map((wf) => {
          const zh = ZH_LABELS[wf.slug];
          return (
            <Link
              key={wf.slug}
              href={`/workflows/${wf.slug}/`}
              className="group card-surface rounded-2xl p-6 flex flex-col justify-between transition hover:border-emerald-500/50"
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium uppercase tracking-wider text-emerald-300">{wf.eyebrow}</span>
                  <span className="text-zinc-500">{wf.readingTime}</span>
                </div>
                <h2 className="mt-3 font-display text-xl font-semibold text-white group-hover:text-emerald-200 transition">
                  {zh?.title || wf.title}
                </h2>
                <p className="mt-1 text-xs text-zinc-500 font-mono">{wf.title}</p>
                <p className="mt-2 text-sm text-zinc-400 leading-relaxed">{zh?.summary || wf.summary}</p>
              </div>
              <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-emerald-300">
                查看英文全文与配置 <ArrowRight className="h-4 w-4" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
