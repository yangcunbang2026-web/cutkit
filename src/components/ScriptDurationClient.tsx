'use client';

import { useMemo, useState } from 'react';
import { Clock, Film, Gauge, Sparkles } from 'lucide-react';

const SAMPLE_TEXT = `Stop cutting every single frame manually. When you bind real voiceover transcripts directly to React and Remotion components, every caption, transition, and chapter card locks cleanly to your audio rhythm.

先锁死配音与 SRT 字幕时间轴，再按词级时间戳自动驱动 Remotion 动画，效率提升十倍。`;

export function ScriptDurationClient({ lang = 'en' }: { lang?: 'en' | 'zh' }) {
  const isZh = lang === 'zh';
  const [text, setText] = useState(SAMPLE_TEXT);
  const [enWpm, setEnWpm] = useState(145);
  const [zhCpm, setZhCpm] = useState(240);
  const [fps, setFps] = useState(30);

  const stats = useMemo(() => {
    const zhChars = (text.match(/[\u4e00-\u9fff]/g) || []).length;
    const withoutZh = text.replace(/[\u4e00-\u9fff]/g, ' ');
    const enWords = (withoutZh.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g) || []).length;
    const totalChars = text.replace(/\s+/g, '').length;
    const paragraphs = text.split(/\n{2,}/).filter((p) => p.trim()).length;

    const secEn = (enWords / Math.max(60, enWpm)) * 60;
    const secZh = (zhChars / Math.max(80, zhCpm)) * 60;
    const totalSec = secEn + secZh;

    const slowSec = (enWords / 120) * 60 + (zhChars / 190) * 60;
    const fastSec = (enWords / 175) * 60 + (zhChars / 290) * 60;

    return {
      zhChars,
      enWords,
      totalChars,
      paragraphs,
      totalSec,
      slowSec,
      fastSec,
      frames: Math.round(totalSec * fps),
    };
  }, [text, enWpm, zhCpm, fps]);

  const fmt = (sec: number) => {
    const s = Math.max(0, Math.round(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${String(r).padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card-surface rounded-xl p-4">
          <div className="flex items-center gap-1.5 text-xs text-zinc-400">
            <Clock className="h-3.5 w-3.5 text-violet-400" />
            {isZh ? '预计口播时长' : 'Estimated Duration'}
          </div>
          <p className="mt-1 font-display text-3xl font-bold text-white">{fmt(stats.totalSec)}</p>
          <p className="mt-0.5 text-[11px] text-zinc-500">{stats.totalSec.toFixed(1)}s</p>
        </div>

        <div className="card-surface rounded-xl p-4">
          <div className="flex items-center gap-1.5 text-xs text-zinc-400">
            <Film className="h-3.5 w-3.5 text-emerald-400" />
            {isZh ? `Remotion 帧数 (${fps}fps)` : `Remotion Frames (${fps}fps)`}
          </div>
          <p className="mt-1 font-display text-3xl font-bold text-emerald-300">{stats.frames}</p>
          <p className="mt-0.5 text-[11px] text-zinc-500">durationInFrames</p>
        </div>

        <div className="card-surface rounded-xl p-4">
          <div className="flex items-center gap-1.5 text-xs text-zinc-400">
            <Sparkles className="h-3.5 w-3.5 text-violet-400" />
            {isZh ? '英文词 / 中文字' : 'EN Words / ZH Chars'}
          </div>
          <p className="mt-1 font-display text-2xl font-bold text-white">
            {stats.enWords} <span className="text-sm font-normal text-zinc-500">/</span> {stats.zhChars}
          </p>
          <p className="mt-0.5 text-[11px] text-zinc-500">
            {isZh ? `共 ${stats.totalChars} 非空字符` : `${stats.totalChars} non-space chars`}
          </p>
        </div>

        <div className="card-surface rounded-xl p-4">
          <div className="flex items-center gap-1.5 text-xs text-zinc-400">
            <Gauge className="h-3.5 w-3.5 text-amber-400" />
            {isZh ? '慢速 ~ 快速区间' : 'Slow – Fast Range'}
          </div>
          <p className="mt-1 font-display text-2xl font-bold text-amber-300">
            {fmt(stats.fastSec)} – {fmt(stats.slowSec)}
          </p>
          <p className="mt-0.5 text-[11px] text-zinc-500">
            {stats.totalSec <= 60
              ? isZh
                ? '适合 Shorts / Reels / 抖音'
                : 'Fits Shorts / Reels / TikTok'
              : isZh
              ? '适合中长视频 YouTube / B站'
              : 'Suited for long-form YouTube'}
          </p>
        </div>
      </div>

      <div className="card-surface rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-400">
          <span className="font-semibold text-zinc-100 text-sm">
            {isZh ? '粘贴口播稿（支持中英混合自动计算）' : 'Paste Voiceover Script (EN, ZH, or Mixed)'}
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-1.5">
              EN WPM
              <input
                type="number"
                min={80}
                max={240}
                value={enWpm}
                onChange={(e) => setEnWpm(Number(e.target.value) || 145)}
                className="w-16 rounded border border-white/15 bg-zinc-950 px-2 py-1 text-zinc-100"
              />
            </label>
            <label className="flex items-center gap-1.5">
              {isZh ? '中文字/分' : 'ZH CPM'}
              <input
                type="number"
                min={120}
                max={400}
                value={zhCpm}
                onChange={(e) => setZhCpm(Number(e.target.value) || 240)}
                className="w-16 rounded border border-white/15 bg-zinc-950 px-2 py-1 text-zinc-100"
              />
            </label>
            <label className="flex items-center gap-1.5">
              FPS
              <select
                value={fps}
                onChange={(e) => setFps(Number(e.target.value))}
                className="rounded border border-white/15 bg-zinc-950 px-2 py-1 text-zinc-100"
              >
                <option value={24}>24</option>
                <option value={25}>25</option>
                <option value={30}>30</option>
                <option value={60}>60</option>
              </select>
            </label>
          </div>
        </div>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={10}
          className="w-full rounded-xl border border-white/10 bg-zinc-950 p-4 text-sm leading-relaxed text-zinc-100 outline-none focus:border-violet-500"
        />
        <p className="text-[11px] text-zinc-500">
          {isZh
            ? '100% 浏览器本地计算，不会上传任何文案。推荐语速：英文讲解 135–160 WPM，中文口播 220–260 字/分钟。'
            : '100% client-side calculation. Typical explainer pacing: 135–160 English WPM or 220–260 Chinese chars/min.'}
        </p>
      </div>
    </div>
  );
}
