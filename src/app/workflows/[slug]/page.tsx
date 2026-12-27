import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { SITE_URL, getTemplateBySlug, getWorkflowBySlug, workflows } from '@/lib/catalog';
import { CopyButton } from '@/components/CopyButton';

export function generateStaticParams() {
  return workflows.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const wf = getWorkflowBySlug(slug);
  if (!wf) return {};
  return {
    title: wf.title,
    description: wf.seoDescription,
    keywords: [wf.targetKeyword, 'ai video editing', 'remotion workflow', 'automated editing'],
    alternates: { canonical: `${SITE_URL}/workflows/${wf.slug}/` },
  };
}

export default async function WorkflowDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const wf = getWorkflowBySlug(slug);
  if (!wf) notFound();

  const related = wf.relatedTemplates
    .map((s) => getTemplateBySlug(s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: wf.title,
    description: wf.seoDescription,
    step: wf.steps.map((s, idx) => ({
      '@type': 'HowToStep',
      position: idx + 1,
      name: s.title,
      text: s.action,
    })),
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Link
        href="/workflows/"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-white transition"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to workflows
      </Link>

      <div className="mt-4">
        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
          {wf.eyebrow} · {wf.difficulty} · {wf.readingTime}
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">{wf.title}</h1>
        <p className="mt-3 text-base text-zinc-400 leading-relaxed">{wf.summary}</p>
      </div>

      <div className="mt-8 space-y-4">
        {wf.steps.map((step, i) => (
          <div key={step.title} className="card-surface rounded-2xl p-5 sm:p-6">
            <div className="flex items-start gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 font-mono text-sm font-bold text-emerald-300">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="flex-1">
                <h2 className="font-display text-lg font-semibold text-white">{step.title}</h2>
                <p className="mt-2 text-sm text-zinc-300 leading-relaxed">{step.action}</p>
                <p className="mt-3 inline-block rounded-md border border-white/10 bg-zinc-950 px-2.5 py-1 font-mono text-xs text-violet-300">
                  Output: {step.output}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-zinc-950">
        <div className="flex items-center justify-between border-b border-white/10 bg-zinc-900/70 px-4 py-2.5">
          <span className="text-xs font-semibold text-zinc-200">Reference Config / Snippet</span>
          <CopyButton text={wf.sampleConfig} label="Copy Config" />
        </div>
        <pre className="overflow-x-auto p-4 font-mono text-xs sm:text-sm leading-relaxed text-zinc-200">
          <code>{wf.sampleConfig}</code>
        </pre>
      </div>

      {related.length > 0 && (
        <div className="mt-10">
          <h2 className="font-display text-xl font-semibold text-white">Templates Used in This Workflow</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/templates/${r.slug}`}
                className="card-surface rounded-xl p-4 transition hover:border-violet-500/50"
              >
                <p className="text-[11px] font-medium uppercase tracking-wider text-violet-300">{r.actionType}</p>
                <p className="mt-1 font-display text-sm font-semibold text-white">{r.title}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
