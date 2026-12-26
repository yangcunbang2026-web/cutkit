import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { workflows } from '@/lib/catalog';

export const metadata: Metadata = {
  title: 'AI Automated Video Editing Workflows',
  description:
    'Step-by-step automated editing playbooks covering audio-first Remotion pipelines, coding-agent automation (Claude Code / Codex), focus zooms, and pre-render QA.',
};

export default function WorkflowsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
          Structured Playbooks
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
          AI Video Automation Workflows
        </h1>
        <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed">
          Distilled engineering playbooks for building deterministic, brand-safe video editing pipelines with
          Whisper SRT timings, Remotion components, FFmpeg, and coding agents.
        </p>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {workflows.map((wf) => (
          <Link
            key={wf.slug}
            href={`/workflows/${wf.slug}`}
            className="group card-surface rounded-2xl p-6 flex flex-col justify-between transition hover:border-emerald-500/50"
          >
            <div>
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium uppercase tracking-wider text-emerald-300">{wf.eyebrow}</span>
                <span className="text-zinc-500">
                  {wf.difficulty} · {wf.readingTime}
                </span>
              </div>
              <h2 className="mt-3 font-display text-xl font-semibold text-white group-hover:text-emerald-200 transition">
                {wf.title}
              </h2>
              <p className="mt-2 text-sm text-zinc-400 leading-relaxed">{wf.summary}</p>
            </div>
            <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-emerald-300">
              Read {wf.steps.length}-step playbook <ArrowRight className="h-4 w-4" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
