import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { SITE_URL, getPromptBySlug, publishedPrompts } from '@/lib/catalog';
import { CopyButton } from '@/components/CopyButton';

export function generateStaticParams() {
  return publishedPrompts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = getPromptBySlug(slug);
  if (!item) return {};
  return {
    title: `${item.name} — Motion Graphics Prompt`,
    description: `${item.prompt} Includes ${item.spec.length} frame-level animation specifications for AI video coding agents.`,
    keywords: [item.targetKeyword, item.pack, 'motion graphics prompt', 'remotion prompt'],
    alternates: { canonical: `${SITE_URL}/prompts/${item.slug}/` },
  };
}

export default async function PromptDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getPromptBySlug(slug);
  if (!item) notFound();

  const fullSpecText = `${item.prompt}\n\nImplementation Specs:\n${item.spec.map((s) => `- ${s}`).join('\n')}`;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <Link
        href="/prompts/"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-white transition"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to prompts
      </Link>

      <div className="mt-4">
        <span className="text-xs font-semibold uppercase tracking-wider text-violet-300">
          {item.pack} · {item.category}
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
          {item.name} Motion Prompt
        </h1>
        <p className="mt-2 text-xs text-zinc-500">License: {item.license}</p>
      </div>

      <div className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-zinc-950">
        <div className="flex items-center justify-between border-b border-white/10 bg-zinc-900/70 px-4 py-2.5">
          <span className="text-xs font-semibold text-zinc-200">Quick Agent Prompt</span>
          <CopyButton text={fullSpecText} label="Copy Full Spec" />
        </div>
        <div className="p-5 text-sm sm:text-base text-zinc-100 leading-relaxed">{item.prompt}</div>
      </div>

      <div className="mt-6 card-surface rounded-2xl p-6">
        <h2 className="font-display text-lg font-semibold text-white">Timing & Geometry Specifications</h2>
        <ul className="mt-4 space-y-2.5 text-sm text-zinc-300 leading-relaxed list-disc pl-5">
          {item.spec.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>

      <div className="mt-8 rounded-2xl border border-violet-500/25 bg-violet-500/10 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="font-display text-base font-semibold text-white">Need live React/Remotion templates?</p>
          <p className="text-xs text-zinc-300 mt-1">
            Preview playable transitions and captions with customizable copy right in your browser.
          </p>
        </div>
        <Link
          href="/templates/"
          className="inline-flex shrink-0 items-center justify-center rounded-lg bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 transition"
        >
          Browse Templates →
        </Link>
      </div>
    </div>
  );
}
