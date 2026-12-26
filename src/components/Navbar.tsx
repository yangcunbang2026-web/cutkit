'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Clapperboard, Globe } from 'lucide-react';

function getSwitchHref(pathname: string): { label: string; href: string } {
  const isZh = pathname === '/zh' || pathname.startsWith('/zh/');
  if (isZh) {
    const enPath = pathname.replace(/^\/zh/, '') || '/';
    return { label: 'EN', href: enPath };
  }
  const zhSupported = [
    '/',
    '/templates/',
    '/workflows/',
    '/tools/bilingual-srt-tool/',
    '/tools/srt-pace-checker/',
    '/tools/srt-line-splitter/',
    '/tools/script-duration-calculator/',
    '/tools/remotion-timing-calculator/',
  ];
  const normalized = pathname.endsWith('/') ? pathname : `${pathname}/`;
  const target = zhSupported.includes(normalized) ? `/zh${normalized}` : '/zh/';
  return { label: '中文', href: target };
}

export function Navbar() {
  const pathname = usePathname() || '/';
  const isZh = pathname === '/zh' || pathname.startsWith('/zh/');
  const switchLink = getSwitchHref(pathname);

  const navLinks = isZh
    ? [
        { href: '/zh/templates/', label: '模板库' },
        { href: '/zh/workflows/', label: '剪辑流程' },
        { href: '/zh/tools/bilingual-srt-tool/', label: '双语字幕' },
        { href: '/zh/tools/srt-pace-checker/', label: 'SRT 工具' },
        { href: '/zh/tools/remotion-timing-calculator/', label: '帧率计算' },
      ]
    : [
        { href: '/templates/', label: 'Templates' },
        { href: '/workflows/', label: 'Workflows' },
        { href: '/prompts/', label: 'Prompts' },
        { href: '/tools/bilingual-srt-tool/', label: 'Bilingual SRT' },
        { href: '/tools/srt-pace-checker/', label: 'SRT Tool' },
        { href: '/tools/remotion-timing-calculator/', label: 'Timing' },
      ];

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#09090B]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:px-6">
        <Link href={isZh ? '/zh/' : '/'} className="flex shrink-0 items-center gap-2.5 text-zinc-100 hover:text-white transition">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-600/90 text-white shadow-lg shadow-violet-600/20">
            <Clapperboard className="h-4 w-4" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight">CutKit</span>
          <span className="hidden rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-emerald-300 sm:inline-block">
            Beta
          </span>
        </Link>

        <nav className="flex items-center gap-0.5 overflow-x-auto sm:gap-1.5">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-md px-2 py-1.5 text-xs font-medium text-zinc-300 transition hover:bg-white/5 hover:text-white sm:px-2.5 sm:text-sm"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href={switchLink.href}
            className="ml-1 inline-flex shrink-0 items-center gap-1 rounded-full border border-violet-500/30 bg-violet-500/10 px-2.5 py-1 text-xs font-semibold text-violet-200 transition hover:bg-violet-500/20"
            title="Switch Language / 切换语言"
          >
            <Globe className="h-3 w-3" />
            {switchLink.label}
          </Link>
        </nav>
      </div>
    </header>
  );
}
