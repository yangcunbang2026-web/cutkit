import Link from 'next/link';
import { catalogMeta } from '@/lib/catalog';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#09090B]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <p className="font-display text-lg font-bold text-zinc-100">CutKit</p>
            <p className="mt-2 max-w-md text-sm text-zinc-400 leading-relaxed">
              Open motion graphics library, agent-ready Remotion recipes, and browser-side utilities
              for audio-first AI video editing automation.
            </p>
            <p className="mt-3 text-xs text-zinc-500">
              Open-source library live: {catalogMeta.publishedTemplateCount} original templates ·{' '}
              {catalogMeta.publishedPromptCount} MIT motion prompts · {catalogMeta.workflowCount}{' '}
              automated editing playbooks.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Library</p>
            <ul className="mt-3 space-y-2 text-sm text-zinc-400">
              <li>
                <Link href="/templates" className="hover:text-white transition">
                  Remotion Templates
                </Link>
              </li>
              <li>
                <Link href="/workflows" className="hover:text-white transition">
                  Editing Workflows
                </Link>
              </li>
              <li>
                <Link href="/prompts" className="hover:text-white transition">
                  Motion Prompts
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Free Tools</p>
            <ul className="mt-3 space-y-2 text-sm text-zinc-400">
              <li>
                <Link href="/tools/srt-pace-checker" className="hover:text-white transition">
                  SRT Pace Checker
                </Link>
              </li>
              <li>
                <Link href="/tools/remotion-timing-calculator/" className="hover:text-white transition">
                  Remotion Timing Calc
                </Link>
              </li>
              <li>
                <Link href="/tools/bilingual-srt-tool/" className="hover:text-white transition">
                  Bilingual SRT Tool
                </Link>
              </li>
              <li>
                <Link href="/tools/srt-line-splitter/" className="hover:text-white transition">
                  SRT Splitter & LRC
                </Link>
              </li>
              <li>
                <Link href="/tools/script-duration-calculator/" className="hover:text-white transition">
                  Script Duration Calc
                </Link>
              </li>
              <li>
                <a
                  href="https://github.com/yangcunbang2026-web/cutkit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition"
                >
                  GitHub Repo / Star
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/yangcunbang2026-web/cutkit/issues/new"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition"
                >
                  Request a Template
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} CutKit. Templates published under CutKit Public Release.</p>
          <p>Curated motion prompt specs attributed under MIT License (© 2026 Shohei Ohtaki).</p>
        </div>
      </div>
    </footer>
  );
}
