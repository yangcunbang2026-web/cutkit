import type { Metadata } from 'next';
import { publishedTemplates, catalogMeta } from '@/lib/catalog';
import { TemplateCatalogClient } from '@/components/TemplateCatalogClient';

export const metadata: Metadata = {
  title: 'Remotion Motion Templates Library',
  description:
    'Browse live playable Remotion transitions, handoffs, and animated caption components. Customize copy and themes, then copy React TSX or AI agent prompts.',
};

export default function TemplatesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-violet-400">
            Cohort 1 Public Catalog
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            Remotion Motion Templates
          </h1>
          <p className="mt-3 text-sm sm:text-base text-zinc-400 leading-relaxed">
            {catalogMeta.publishedTemplateCount} original, zero-asset React/Remotion components verified for automated
            video pipelines. Click any card to play it live, tweak copy, switch 16:9/9:16 layouts, and copy code.
          </p>
        </div>
        <a
          href="/downloads/cutkit-starter-templates.zip"
          download
          className="inline-flex shrink-0 items-center justify-center rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-4 py-2.5 text-sm font-semibold text-emerald-200 transition hover:bg-emerald-500/25"
        >
          Download All {catalogMeta.publishedTemplateCount} Open-Source Templates (.zip)
        </a>
      </div>

      <div className="mt-8">
        <TemplateCatalogClient templates={publishedTemplates} />
      </div>
    </div>
  );
}
