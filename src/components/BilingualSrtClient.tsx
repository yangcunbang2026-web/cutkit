'use client';

import { useMemo, useState } from 'react';
import { CopyButton } from './CopyButton';
import { ArrowLeftRight, Download, Languages, Upload } from 'lucide-react';

interface SrtBlock {
  startSec: number;
  endSec: number;
  text: string;
}

const SAMPLE_EN = `1
00:00:00,200 --> 00:00:02,400
Stop cutting every single frame manually.

2
00:00:02,550 --> 00:00:05,100
Bind your voiceover SRT straight to React and Remotion.

3
00:00:05,300 --> 00:00:08,100
Check reading pace first, then batch render cleanly.`;

const SAMPLE_ZH = `1
00:00:00,200 --> 00:00:02,400
别再一帧一帧手动剪辑了。

2
00:00:02,550 --> 00:00:05,100
直接把口播 SRT 字幕绑定到 React 和 Remotion 组件。

3
00:00:05,300 --> 00:00:08,100
先测阅读速度，再批量稳定出片。`;

function toSeconds(ts: string): number {
  const m = ts.trim().match(/(\d{2}):(\d{2}):(\d{2})[,.](\d{3})/);
  if (!m) return 0;
  return Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]) + Number(m[4]) / 1000;
}

function formatTs(sec: number, sep: ',' | '.'): string {
  const safe = Math.max(0, sec);
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = Math.floor(safe % 60);
  const ms = Math.round((safe - Math.floor(safe)) * 1000);
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}${sep}${String(ms).padStart(3, '0')}`;
}

function parseBlocks(raw: string): SrtBlock[] {
  const blocks = raw.trim().replace(/\r\n/g, '\n').split(/\n{2,}/);
  const out: SrtBlock[] = [];
  for (const b of blocks) {
    const lines = b.split('\n').filter(Boolean);
    const tsIdx = lines.findIndex((l) => l.includes('-->'));
    if (tsIdx < 0) continue;
    const [a, c] = lines[tsIdx].split('-->');
    const text = lines.slice(tsIdx + 1).join(' ').replace(/<[^>]+>/g, '').trim();
    if (!text) continue;
    out.push({ startSec: toSeconds(a), endSec: toSeconds(c), text });
  }
  return out;
}

export function BilingualSrtClient({ lang = 'en' }: { lang?: 'en' | 'zh' }) {
  const isZh = lang === 'zh';
  const [enRaw, setEnRaw] = useState(SAMPLE_EN);
  const [zhRaw, setZhRaw] = useState(SAMPLE_ZH);
  const [alignMode, setAlignMode] = useState<'index' | 'time'>('time');
  const [topLang, setTopLang] = useState<'en' | 'zh'>('en');
  const [fps, setFps] = useState(30);
  const [format, setFormat] = useState<'srt' | 'vtt' | 'md' | 'json'>('srt');

  const merged = useMemo(() => {
    const enList = parseBlocks(enRaw);
    const zhList = parseBlocks(zhRaw);
    if (alignMode === 'index') {
      const len = Math.max(enList.length, zhList.length);
      return Array.from({ length: len }, (_, i) => {
        const e = enList[i];
        const z = zhList[i];
        const base = e || z;
        return {
          index: i + 1,
          startSec: base.startSec,
          endSec: base.endSec,
          en: e?.text || '',
          zh: z?.text || '',
        };
      });
    }
    return enList.map((e, i) => {
      let best = zhList[i];
      let bestDiff = best ? Math.abs(best.startSec - e.startSec) : Infinity;
      for (const z of zhList) {
        const diff = Math.abs(z.startSec - e.startSec);
        if (diff < bestDiff) {
          best = z;
          bestDiff = diff;
        }
      }
      return {
        index: i + 1,
        startSec: e.startSec,
        endSec: e.endSec,
        en: e.text,
        zh: best && bestDiff <= 2.5 ? best.text : '',
      };
    });
  }, [enRaw, zhRaw, alignMode]);

  const output = useMemo(() => {
    const pair = (e: string, z: string) =>
      (topLang === 'en' ? [e, z] : [z, e]).filter(Boolean).join('\n');

    if (format === 'srt') {
      return merged
        .map(
          (r) =>
            `${r.index}\n${formatTs(r.startSec, ',')} --> ${formatTs(r.endSec, ',')}\n${pair(r.en, r.zh)}\n`
        )
        .join('\n');
    }
    if (format === 'vtt') {
      return [
        'WEBVTT',
        '',
        ...merged.map(
          (r) => `${formatTs(r.startSec, '.')} --> ${formatTs(r.endSec, '.')}\n${pair(r.en, r.zh)}\n`
        ),
      ].join('\n');
    }
    if (format === 'md') {
      return [
        '| # | Time | English | 中文 |',
        '|---|---|---|---|',
        ...merged.map(
          (r) =>
            `| ${r.index} | ${r.startSec.toFixed(2)}s–${r.endSec.toFixed(2)}s | ${r.en.replace(/\|/g, '\\|')} | ${r.zh.replace(/\|/g, '\\|')} |`
        ),
      ].join('\n');
    }
    return JSON.stringify(
      {
        fps,
        cues: merged.map((r) => ({
          id: `cue-${String(r.index).padStart(2, '0')}`,
          startSec: Number(r.startSec.toFixed(3)),
          endSec: Number(r.endSec.toFixed(3)),
          fromFrame: Math.round(r.startSec * fps),
          durationInFrames: Math.max(1, Math.round((r.endSec - r.startSec) * fps)),
          en: r.en,
          zh: r.zh,
        })),
      },
      null,
      2
    );
  }, [merged, topLang, format, fps]);

  const loadFile = async (file: File | undefined, target: 'en' | 'zh') => {
    if (!file) return;
    const txt = await file.text();
    if (target === 'en') setEnRaw(txt);
    else setZhRaw(txt);
  };

  const downloadOutput = () => {
    const ext = format === 'md' ? 'md' : format;
    const blob = new Blob([output], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bilingual-subtitles.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="card-surface rounded-2xl p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-semibold text-zinc-100">
              {isZh ? '英文字幕 (English .srt)' : 'English Subtitles (.srt)'}
            </span>
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-zinc-200 hover:bg-white/10">
              <Upload className="h-3.5 w-3.5" /> {isZh ? '导入' : 'Load'}
              <input type="file" accept=".srt,.txt" className="hidden" onChange={(e) => loadFile(e.target.files?.[0], 'en')} />
            </label>
          </div>
          <textarea
            value={enRaw}
            onChange={(e) => setEnRaw(e.target.value)}
            rows={8}
            className="w-full rounded-xl border border-white/10 bg-zinc-950 p-3 font-mono text-xs text-zinc-200 outline-none focus:border-violet-500"
          />
        </div>

        <div className="card-surface rounded-2xl p-4 sm:p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-semibold text-zinc-100">
              {isZh ? '中文字幕 (Chinese .srt)' : 'Chinese Subtitles (.srt)'}
            </span>
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-zinc-200 hover:bg-white/10">
              <Upload className="h-3.5 w-3.5" /> {isZh ? '导入' : 'Load'}
              <input type="file" accept=".srt,.txt" className="hidden" onChange={(e) => loadFile(e.target.files?.[0], 'zh')} />
            </label>
          </div>
          <textarea
            value={zhRaw}
            onChange={(e) => setZhRaw(e.target.value)}
            rows={8}
            className="w-full rounded-xl border border-white/10 bg-zinc-950 p-3 font-mono text-xs text-zinc-200 outline-none focus:border-violet-500"
          />
        </div>
      </div>

      {/* Controls */}
      <div className="card-surface rounded-2xl p-4 flex flex-wrap items-center gap-3 text-xs">
        <div className="flex items-center gap-1.5 text-zinc-300">
          <Languages className="h-4 w-4 text-violet-400" />
          <span>{isZh ? '对齐方式：' : 'Align:'}</span>
          <button
            type="button"
            onClick={() => setAlignMode('time')}
            className={`rounded-md px-2.5 py-1 font-medium transition ${
              alignMode === 'time' ? 'bg-violet-600 text-white' : 'bg-white/5 text-zinc-400 hover:text-white'
            }`}
          >
            {isZh ? '按时间码自动匹配' : 'By Timestamp'}
          </button>
          <button
            type="button"
            onClick={() => setAlignMode('index')}
            className={`rounded-md px-2.5 py-1 font-medium transition ${
              alignMode === 'index' ? 'bg-violet-600 text-white' : 'bg-white/5 text-zinc-400 hover:text-white'
            }`}
          >
            {isZh ? '按序号逐条对齐' : 'By Line Index'}
          </button>
        </div>

        <button
          type="button"
          onClick={() => setTopLang((p) => (p === 'en' ? 'zh' : 'en'))}
          className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3 py-1.5 text-zinc-200 hover:bg-white/10"
        >
          <ArrowLeftRight className="h-3.5 w-3.5" />
          {topLang === 'en'
            ? isZh
              ? '当前：英上中下'
              : 'Order: EN top / ZH bottom'
            : isZh
            ? '当前：中上英下'
            : 'Order: ZH top / EN bottom'}
        </button>

        <label className="ml-auto flex items-center gap-2 text-zinc-400">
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

      {/* Export Box */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-950">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-zinc-900/70 px-4 py-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            {([
              ['srt', isZh ? '双语 SRT' : 'Bilingual SRT'],
              ['vtt', isZh ? '双语 WebVTT' : 'Bilingual VTT'],
              ['md', isZh ? '中英对照表 (MD)' : 'Markdown Table'],
              ['json', isZh ? 'Remotion 双语 JSON' : 'Remotion JSON'],
            ] as const).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFormat(key)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
                  format === key ? 'bg-violet-600 text-white' : 'bg-white/5 text-zinc-400 hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <CopyButton text={output} label={isZh ? '复制结果' : 'Copy'} />
            <button
              type="button"
              onClick={downloadOutput}
              className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300 hover:bg-emerald-500/20"
            >
              <Download className="h-3.5 w-3.5" /> {isZh ? '下载' : 'Download'}
            </button>
          </div>
        </div>
        <pre className="max-h-72 overflow-auto p-4 font-mono text-xs leading-relaxed text-zinc-200">
          <code>{output}</code>
        </pre>
      </div>

      {/* Live Preview Table */}
      <div className="card-surface overflow-hidden rounded-2xl">
        <div className="border-b border-white/10 px-4 py-3 text-sm font-semibold text-zinc-100">
          {isZh ? `中英对照预览（共 ${merged.length} 条）` : `Side-by-Side Preview (${merged.length} cues)`}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-white/10 bg-zinc-900/60 text-zinc-400">
              <tr>
                <th className="px-4 py-2.5">#</th>
                <th className="px-4 py-2.5">{isZh ? '时间码' : 'Time'}</th>
                <th className="px-4 py-2.5">English</th>
                <th className="px-4 py-2.5">中文</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-zinc-200">
              {merged.map((r) => (
                <tr key={r.index} className="hover:bg-white/[0.02]">
                  <td className="px-4 py-2.5 font-mono text-zinc-500">{r.index}</td>
                  <td className="px-4 py-2.5 font-mono whitespace-nowrap text-violet-300">
                    {r.startSec.toFixed(2)}s → {r.endSec.toFixed(2)}s
                  </td>
                  <td className="px-4 py-2.5">{r.en || <span className="text-zinc-600">—</span>}</td>
                  <td className="px-4 py-2.5">{r.zh || <span className="text-zinc-600">—</span>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
