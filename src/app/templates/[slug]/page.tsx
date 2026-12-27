import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CheckCircle2, ShieldCheck } from 'lucide-react';
import { SITE_URL, getTemplateBySlug, publishedTemplates } from '@/lib/catalog';
import { TemplatePlayer } from '@/components/TemplatePlayer';

export function generateStaticParams() {
  return publishedTemplates.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const tpl = getTemplateBySlug(slug);
  if (!tpl) return {};
  return {
    title: `${tpl.title} — Remotion Template`,
    description: tpl.seoDescription,
    keywords: [tpl.targetKeyword, tpl.category, tpl.actionType, 'remotion', 'react video'],
    alternates: { canonical: `${SITE_URL}/templates/${tpl.slug}/` },
    openGraph: {
      title: `${tpl.title} | CutKit Remotion Library`,
      description: tpl.seoDescription,
      url: `${SITE_URL}/templates/${tpl.slug}/`,
      images: ['/og-image.png'],
    },
  };
}

export default async function TemplateDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tpl = getTemplateBySlug(slug);
  if (!tpl) notFound();

  const related = tpl.relatedSlugs
    .map((s) => getTemplateBySlug(s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareSourceCode',
    name: tpl.title,
    description: tpl.seoDescription,
    programmingLanguage: 'TypeScript',
    runtimePlatform: 'Remotion / React',
    url: `${SITE_URL}/templates/${tpl.slug}/`,
    codeSampleType: 'code snippet',
    keywords: tpl.targetKeyword,
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Link
        href="/templates/"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-white transition"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to templates
      </Link>

      <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full bg-violet-500/15 px-2.5 py-0.5 font-medium text-violet-300">
              {tpl.category}
            </span>
            <span className="rounded-full bg-white/5 px-2.5 py-0.5 text-zinc-300">
              {tpl.actionType}
            </span>
            <span className="inline-flex items-center gap-1 text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" /> {tpl.license}
            </span>
          </div>
          <h1 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">{tpl.title}</h1>
          <p className="mt-2 text-sm sm:text-base text-zinc-400 leading-relaxed">{tpl.summary}</p>
        </div>

        <div className="flex gap-3 text-xs font-mono text-zinc-300">
          <div className="rounded-lg border border-white/10 bg-zinc-900/70 px-3 py-2">
            <span className="block text-[10px] text-zinc-500 uppercase">Duration</span>
            {(tpl.durationInFrames / tpl.fps).toFixed(1)}s ({tpl.durationInFrames}f)
          </div>
          <div className="rounded-lg border border-white/10 bg-zinc-900/70 px-3 py-2">
            <span className="block text-[10px] text-zinc-500 uppercase">FPS</span>
            {tpl.fps} fps
          </div>
        </div>
      </div>

      <div className="mt-8">
        <TemplatePlayer template={tpl} />
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="card-surface rounded-2xl p-6">
          <h2 className="font-display text-lg font-semibold text-white">Best Use Cases</h2>
          <ul className="mt-3 space-y-2.5 text-sm text-zinc-300">
            {tpl.useCases.map((u) => (
              <li key={u} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>{u}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="card-surface rounded-2xl p-6">
          <h2 className="font-display text-lg font-semibold text-white">Timing & Motion Notes</h2>
          <p className="mt-3 text-sm text-zinc-300 leading-relaxed">{tpl.timingNotes}</p>
          <p className="mt-4 text-xs text-zinc-500">
            Component ID: <code className="font-mono text-zinc-300">{tpl.sourceId}</code> · Zero external images,
            fonts, or audio required.
          </p>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-12">
          <h2 className="font-display text-xl font-semibold text-white">Related Templates</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/templates/${r.slug}`}
                className="card-surface rounded-xl p-4 transition hover:border-violet-500/50"
              >
                <p className="text-[11px] font-medium uppercase tracking-wider text-violet-300">
                  {r.actionType}
                </p>
                <p className="mt-1 font-display text-base font-semibold text-white">{r.title}</p>
                <p className="mt-1 text-xs text-zinc-400 line-clamp-2">{r.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
