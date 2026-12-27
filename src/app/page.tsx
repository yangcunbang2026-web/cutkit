import Link from 'next/link';
import { ArrowRight, Calculator, FileText, Layers, Sparkles, Workflow } from 'lucide-react';
import { publishedTemplates, publishedPrompts, workflows, catalogMeta } from '@/lib/catalog';
import { TemplateCardPreview } from '@/components/TemplateCardPreview';

export default function HomePage() {
  const featuredTemplates = publishedTemplates.slice(0, 6);
  const featuredWorkflows = workflows.slice(0, 3);

  return (
    <div className="bg-grid-subtle">
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-16 sm:px-6 sm:pt-24">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-200">
            <Sparkles className="h-3.5 w-3.5" />
            Built for Remotion, Claude Code & Codex Video Pipelines
          </div>
          <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-white sm:text-6xl leading-[1.08]">
            Ship AI-Automated Videos with Live React Motion Templates
          </h1>
          <p className="mt-5 max-w-2xl text-base text-zinc-400 sm:text-lg leading-relaxed">
            Preview playable Remotion transitions and kinetic captions right in your browser.
            Copy typed TSX components, agent-ready prompts, audio-first workflows, and free SRT utilities.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/templates/"
              className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:bg-violet-500"
            >
              Browse {catalogMeta.publishedTemplateCount} Live Templates
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/workflows/"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-zinc-100 transition hover:bg-white/10"
            >
              Explore Editing Workflows
            </Link>
          </div>
        </div>

        {/* Verified Asset Stats */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Layers, label: 'Playable Templates (Cohort 1)', value: `${catalogMeta.publishedTemplateCount} TSX` },
            { icon: Sparkles, label: 'MIT Motion Prompts', value: `${catalogMeta.publishedPromptCount} Specs` },
            { icon: Workflow, label: 'Automation Playbooks', value: `${catalogMeta.workflowCount} Guides` },
            { icon: Calculator, label: 'Free Browser Tools', value: '5 Tools' },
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

      {/* Featured Templates */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-violet-400">Motion Library</p>
            <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
              Featured Remotion Templates
            </h2>
          </div>
          <Link href="/templates/" className="text-sm font-medium text-violet-300 hover:text-violet-200 transition">
            View all {publishedTemplates.length} →
          </Link>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featuredTemplates.map((tpl) => (
            <Link
              key={tpl.slug}
              href={`/templates/${tpl.slug}`}
              className="group card-surface rounded-2xl p-3.5 transition hover:border-violet-500/50"
            >
              <TemplateCardPreview template={tpl} />
              <div className="mt-3 px-1">
                <span className="text-[11px] font-medium uppercase tracking-wider text-violet-300">
                  {tpl.actionType}
                </span>
                <h3 className="mt-1 font-display text-base font-semibold text-white group-hover:text-violet-200 transition">
                  {tpl.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs text-zinc-400">{tpl.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Free Micro-Tools */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">Zero-Upload Utilities</p>
        <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
          Free Browser Tools for Automated Editors
        </h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <Link
            href="/tools/srt-pace-checker/"
            className="card-surface rounded-2xl p-6 transition hover:border-emerald-500/50"
          >
            <FileText className="h-6 w-6 text-emerald-400" />
            <h3 className="mt-3 font-display text-xl font-semibold text-white">
              SRT Pace Checker & Remotion JSON Converter
            </h3>
            <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
              Check CPS & WPM reading speed, flag rushed captions, strip timestamps to a clean script, or export
              frame-indexed JSON for Remotion pipelines—100% locally in your browser.
            </p>
          </Link>

          <Link
            href="/tools/remotion-timing-calculator"
            className="card-surface rounded-2xl p-6 transition hover:border-violet-500/50"
          >
            <Calculator className="h-6 w-6 text-violet-400" />
            <h3 className="mt-3 font-display text-xl font-semibold text-white">
              Remotion Frame, Timecode & Easing Calculator
            </h3>
            <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
              Convert seconds, milliseconds, and timecodes into exact frames across 24/25/30/60fps. Preview easing
              curves and copy typed `interpolate()` or `spring()` snippets immediately.
            </p>
          </Link>

          <Link
            href="/tools/bilingual-srt-tool/"
            className="card-surface rounded-2xl p-6 transition hover:border-violet-500/50"
          >
            <Sparkles className="h-6 w-6 text-violet-400" />
            <h3 className="mt-3 font-display text-xl font-semibold text-white">
              Bilingual EN/ZH SRT Merger & Alignment
            </h3>
            <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
              Align English and Chinese subtitle tracks side-by-side locally, swap top/bottom order, and export
              stacked SRT, WebVTT, Markdown tables, or Remotion JSON.
            </p>
          </Link>

          <Link
            href="/tools/srt-line-splitter/"
            className="card-surface rounded-2xl p-6 transition hover:border-emerald-500/50"
          >
            <FileText className="h-6 w-6 text-emerald-400" />
            <h3 className="mt-3 font-display text-xl font-semibold text-white">
              SRT Line Splitter & LRC Converter
            </h3>
            <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
              Auto-split wide horizontal captions into readable 9:16 mobile cues with proportional timestamps, or
              export straight to LRC and plain text.
            </p>
          </Link>

          <Link
            href="/tools/script-duration-calculator/"
            className="card-surface rounded-2xl p-6 transition hover:border-violet-500/50"
          >
            <Calculator className="h-6 w-6 text-violet-400" />
            <h3 className="mt-3 font-display text-xl font-semibold text-white">
              Voiceover Script Duration Calculator
            </h3>
            <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
              Paste English, Chinese, or mixed scripts to estimate speaking duration, slow/fast pacing ranges, and
              exact Remotion frame counts.
            </p>
          </Link>
        </div>
      </section>

      {/* Workflows */}
      <section className="mx-auto max-w-6xl px-4 pb-20 pt-12 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-violet-400">Playbooks</p>
            <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
              How to Build Automated Video Pipelines
            </h2>
          </div>
          <Link href="/workflows/" className="text-sm font-medium text-violet-300 hover:text-violet-200 transition">
            All workflows →
          </Link>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {featuredWorkflows.map((wf) => (
            <Link
              key={wf.slug}
              href={`/workflows/${wf.slug}`}
              className="card-surface rounded-2xl p-5 flex flex-col justify-between transition hover:border-violet-500/50"
            >
              <div>
                <span className="text-[11px] font-medium uppercase tracking-wider text-emerald-300">
                  {wf.eyebrow}
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-white">{wf.title}</h3>
                <p className="mt-2 text-xs text-zinc-400 leading-relaxed">{wf.summary}</p>
              </div>
              <p className="mt-4 text-xs font-medium text-zinc-500">
                {wf.difficulty} · {wf.readingTime}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
