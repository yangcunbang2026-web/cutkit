'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Search, ArrowUpRight } from 'lucide-react';
import type { TemplateEntry } from '@/lib/catalog';
import { TemplateCardPreview } from './TemplateCardPreview';

export function TemplateCatalogClient({ templates }: { templates: TemplateEntry[] }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const categories = useMemo(() => {
    const set = new Set(templates.map((t) => t.category));
    return ['All', ...Array.from(set)];
  }, [templates]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return templates.filter((t) => {
      const catOk = category === 'All' || t.category === category;
      if (!catOk) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.summary.toLowerCase().includes(q) ||
        t.actionType.toLowerCase().includes(q) ||
        t.targetKeyword.toLowerCase().includes(q) ||
        t.sourceId.toLowerCase().includes(q)
      );
    });
  }, [templates, query, category]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search zoom, split, karaoke, caption..."
            className="w-full rounded-xl border border-white/10 bg-zinc-900/70 py-2.5 pl-9 pr-4 text-sm text-zinc-100 placeholder-zinc-500 outline-none focus:border-violet-500"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition border ${
                category === cat
                  ? 'border-violet-400 bg-violet-600/25 text-violet-100'
                  : 'border-white/10 bg-white/5 text-zinc-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((tpl) => (
          <Link
            key={tpl.slug}
            href={`/templates/${tpl.slug}`}
            className="group card-surface rounded-2xl p-3.5 transition hover:border-violet-500/50 hover:bg-zinc-900/90"
          >
            <TemplateCardPreview template={tpl} />
            <div className="mt-3.5 px-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-medium uppercase tracking-wider text-violet-300">
                  {tpl.actionType}
                </span>
                <span className="font-mono text-[11px] text-zinc-500">
                  {(tpl.durationInFrames / tpl.fps).toFixed(1)}s · {tpl.fps}fps
                </span>
              </div>
              <h3 className="mt-1.5 flex items-center justify-between font-display text-base font-semibold text-zinc-100 group-hover:text-white">
                <span>{tpl.title}</span>
                <ArrowUpRight className="h-4 w-4 text-zinc-500 transition group-hover:text-violet-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </h3>
              <p className="mt-1.5 line-clamp-2 text-xs text-zinc-400 leading-relaxed">{tpl.summary}</p>
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-2xl border border-white/10 bg-zinc-900/40 p-12 text-center text-sm text-zinc-400">
          No templates matched “{query}”. Try searching for “zoom”, “flip”, or “caption”.
        </div>
      )}
    </div>
  );
}
