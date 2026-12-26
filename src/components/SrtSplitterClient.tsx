'use client';

import { useMemo, useState } from 'react';
import { CopyButton } from './CopyButton';
import { Download, Scissors, Upload } from 'lucide-react';

interface Cue {
  startSec: number;
  endSec: number;
  text: string;
}

const SAMPLE_SRT = `1
00:00:00,200 --> 00:00:04,500
When you publish long horizontal subtitle lines onto a vertical 9:16 mobile clip viewers struggle to finish reading them in time.

2
00:00:04,700 --> 00:00:08,800
Split long captions automatically by character count or convert them straight into LRC and plain text.`;

function toSec(ts: string): number {
  const m = ts.trim().match(/(\d{2}):(\d{2}):(\d{2})[,.](\d{3})/);
  if (!m) return 0;
  return Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]) + Number(m[4]) / 1000;
}

function fmtSrt(sec: number): string {
  const safe = Math.max(0, sec);
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = Math.floor(safe % 60);
  const ms = Math.round((safe - Math.floor(safe)) * 1000);
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')},${String(ms).padStart(3, '0')}`;
}

function fmtLrc(sec: number): string {
  const safe = Math.max(0, sec);
  const m = Math.floor(safe / 60);
  const s = Math.floor(safe % 60);
  const cs = Math.floor((safe - Math.floor(safe)) * 100);
  return `[${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(cs).padStart(2, '0')}]`;
}

function parseCues(raw: string): Cue[] {
  const out: Cue[] = [];
  for (const block of raw.trim().replace(/\r\n/g, '\n').split(/\n{2,}/)) {
    const lines = block.split('\n').filter(Boolean);
    const idx = lines.findIndex((l) => l.includes('-->'));
    if (idx < 0) continue;
    const [a, b] = lines[idx].split('-->');
    const text = lines.slice(idx + 1).join(' ').replace(/\s+/g, ' ').trim();
    if (!text) continue;
    out.push({ startSec: toSec(a), endSec: Math.max(toSec(a) + 0.1, toSec(b)), text });
  }
  return out;
}

function splitText(text: string, maxChars: number): string[] {
  const hasCjk = /[\u4e00-\u9fff]/.test(text);
  if (!hasCjk && text.includes(' ')) {
    const words = text.split(' ');
    const chunks: string[] = [];
    let cur = '';
    for (const w of words) {
      if ((cur + ' ' + w).trim().length <= maxChars || !cur) {
        cur = (cur + ' ' + w).trim();
      } else {
        chunks.push(cur);
        cur = w;
      }
    }
    if (cur) chunks.push(cur);
    return chunks;
  }
  const chunks: string[] = [];
  for (let i = 0; i < text.length; i += maxChars) {
    chunks.push(text.slice(i, i + maxChars));
  }
  return chunks;
}

export function SrtSplitterClient({ lang = 'en' }: { lang?: 'en' | 'zh' }) {
  const isZh = lang === 'zh';
  const [raw, setRaw] = useState(SAMPLE_SRT);
  const [maxChars, setMaxChars] = useState(32);
  const [format, setFormat] = useState<'srt' | 'lrc' | 'txt'>('srt');

  const splitCues = useMemo(() => {
    const source = parseCues(raw);
    const out: Cue[] = [];
    for (const cue of source) {
      const parts = splitText(cue.text, Math.max(10, maxChars));
      const totalLen = parts.reduce((s, p) => s + p.length, 0) || 1;
      let cursor = cue.startSec;
      const dur = cue.endSec - cue.startSec;
      for (const p of parts) {
        const pieceDur = dur * (p.length / totalLen);
        out.push({ startSec: cursor, endSec: cursor + pieceDur, text: p });
        cursor += pieceDur;
      }
    }
    return out;
  }, [raw, maxChars]);

  const output = useMemo(() => {
    if (format === 'lrc') {
      return splitCues.map((c) => `${fmtLrc(c.startSec)}${c.text}`).join('\n');
    }
    if (format === 'txt') {
      return splitCues.map((c) => c.text).join('\n');
    }
    return splitCues
      .map((c, i) => `${i + 1}\n${fmtSrt(c.startSec)} --> ${fmtSrt(c.endSec)}\n${c.text}\n`)
      .join('\n');
  }, [splitCues, format]);

  const download = () => {
    const blob = new Blob([output], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `split-subtitles.${format}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const loadFile = async (f: File | undefined) => {
    if (f) setRaw(await f.text());
  };

  return (
    <div className="space-y-6">
      <div className="card-surface rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-3 text-zinc-300">
          <Scissors className="h-4 w-4 text-emerald-400" />
          <label className="flex items-center gap-2">
            {isZh ? '每条最大字符数：' : 'Max chars per cue:'}
            <input
              type="number"
              min={10}
              max={100}
              value={maxChars}
              onChange={(e) => setMaxChars(Number(e.target.value) || 32)}
              className="w-16 rounded border border-white/15 bg-zinc-950 px-2 py-1 text-zinc-100"
            />
          </label>
          <span className="text-zinc-500">
            {isZh ? `拆出 ${splitCues.length} 条短字幕` : `${splitCues.length} short cues generated`}
          </span>
        </div>

        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3 py-1.5 text-zinc-200 hover:bg-white/10">
          <Upload className="h-3.5 w-3.5" /> {isZh ? '导入 .srt' : 'Load .srt'}
          <input type="file" accept=".srt,.txt" className="hidden" onChange={(e) => loadFile(e.target.files?.[0])} />
        </label>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <div className="card-surface rounded-2xl p-4 sm:p-5 space-y-2">
          <p className="text-sm font-semibold text-zinc-100">{isZh ? '原始长字幕 (.srt)' : 'Input Long SRT'}</p>
          <textarea
            value={raw}
            onChange={(e) => setRaw(e.target.value)}
            rows={12}
            className="w-full rounded-xl border border-white/10 bg-zinc-950 p-3 font-mono text-xs text-zinc-200 outline-none focus:border-violet-500"
          />
        </div>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-zinc-900/70 px-4 py-2.5">
            <div className="flex items-center gap-1.5">
              {([
                ['srt', 'Split SRT'],
                ['lrc', 'LRC Lyrics'],
                ['txt', 'Lines (.txt)'],
              ] as const).map(([k, lbl]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setFormat(k)}
                  className={`rounded-md px-3 py-1 text-xs font-medium transition ${
                    format === k ? 'bg-violet-600 text-white' : 'bg-white/5 text-zinc-400 hover:text-white'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <CopyButton text={output} label={isZh ? '复制' : 'Copy'} />
              <button
                type="button"
                onClick={download}
                className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300 hover:bg-emerald-500/20"
              >
                <Download className="h-3.5 w-3.5" /> {isZh ? '下载' : 'Download'}
              </button>
            </div>
          </div>
          <pre className="flex-1 max-h-[300px] overflow-auto p-4 font-mono text-xs leading-relaxed text-zinc-200">
            <code>{output}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
