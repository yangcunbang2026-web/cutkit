import type { Metadata } from 'next';
import Link from 'next/link';
import { publishedPrompts } from '@/lib/catalog';
import { ArrowUpRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'AI Motion Graphics Prompt Directory (MIT Licensed)',
  description:
    'Copy-paste motion graphics prompts with frame-level timing specifications for Remotion, AI coding agents, and programmatic video tools.',
};

export default function PromptsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-violet-400">
          MIT-Licensed Specs
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
          Motion Graphics Prompt Directory
        </h1>
        <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed">
          {publishedPrompts.length} curated motion prompts paired with explicit spring curves, timing windows, and
          enter/exit specs—ready to paste into Claude Code, Codex, or Remotion workflows.
        </p>
        <p className="mt-2 text-xs text-zinc-500">
          Attributed under MIT License (Copyright © 2026 Shohei Ohtaki, motion-prompt).
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {publishedPrompts.map((p) => (
          <Link
            key={p.slug}
            href={`/prompts/${p.slug}`}
            className="group card-surface rounded-2xl p-5 flex flex-col justify-between transition hover:border-violet-500/50"
          >
            <div>
              <div className="flex items-center justify-between text-[11px] uppercase tracking-wider">
                <span className="text-violet-300 font-medium">{p.pack}</span>
                <span className="font-mono text-zinc-500">#{p.id}</span>
              </div>
              <h2 className="mt-2 flex items-center justify-between font-display text-base font-semibold text-white">
                <span>{p.name}</span>
                <ArrowUpRight className="h-4 w-4 text-zinc-500 group-hover:text-violet-300 transition" />
              </h2>
              <p className="mt-2 line-clamp-2 text-xs text-zinc-400 leading-relaxed">{p.prompt}</p>
            </div>
            <p className="mt-4 text-[11px] text-zinc-500">{p.spec.length} timing spec lines</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
