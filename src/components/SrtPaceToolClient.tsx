'use client';

import { useMemo, useState } from 'react';
import { CopyButton } from './CopyButton';
import { AlertTriangle, CheckCircle2, FileText, Upload } from 'lucide-react';

interface SrtCue {
  index: number;
  startSec: number;
  endSec: number;
  durationSec: number;
  text: string;
  chars: number;
  words: number;
  cps: number;
  status: 'ok' | 'fast' | 'slow';
}

const SAMPLE_SRT = `1
00:00:00,200 --> 00:00:02,400
Stop cutting every single frame manually.

2
00:00:02,550 --> 00:00:05,100
Bind your voiceover SRT straight to React and Remotion components.

3
00:00:05,300 --> 00:00:08,200
Preview scene one first, check reading pace, then batch render cleanly.`;

function toSeconds(ts: string): number {
  const m = ts.trim().match(/(\d{2}):(\d{2}):(\d{2})[,.](\d{3})/);
  if (!m) return 0;
  return Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]) + Number(m[4]) / 1000;
}

function parseSrt(raw: string, maxCps: number): SrtCue[] {
  const blocks = raw.trim().replace(/\r\n/g, '\n').split(/\n{2,}/);
  const cues: SrtCue[] = [];
  for (const block of blocks) {
    const lines = block.split('\n').filter(Boolean);
    if (lines.length < 2) continue;
    const tsLineIdx = lines.findIndex((l) => l.includes('-->'));
    if (tsLineIdx < 0) continue;
    const [startRaw, endRaw] = lines[tsLineIdx].split('-->');
    const startSec = toSeconds(startRaw);
    const endSec = toSeconds(endRaw);
    const durationSec = Math.max(0.05, endSec - startSec);
    const text = lines
      .slice(tsLineIdx + 1)
      .join(' ')
      .replace(/<[^>]+>/g, '')
      .trim();
    if (!text) continue;
    const chars = text.length;
    const words = text.split(/\s+/).filter(Boolean).length;
    const cps = chars / durationSec;
    const status = cps > maxCps ? 'fast' : cps < 7 ? 'slow' : 'ok';
    cues.push({
      index: cues.length + 1,
      startSec,
      endSec,
      durationSec,
      text,
      chars,
      words,
      cps,
      status,
    });
  }
  return cues;
}

function formatVttTime(sec: number): string {
  const safe = Math.max(0, sec);
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = Math.floor(safe % 60);
  const ms = Math.round((safe - Math.floor(safe)) * 1000);
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(ms).padStart(3, '0')}`;
}

export function SrtPaceToolClient() {
  const [raw, setRaw] = useState(SAMPLE_SRT);
  const [maxCps, setMaxCps] = useState(20);
  const [fps, setFps] = useState(30);
  const [offsetMs, setOffsetMs] = useState(0);
  const [exportMode, setExportMode] = useState<'script' | 'vtt' | 'remotion-json'>('script');

  const cues = useMemo(() => {
    const parsed = parseSrt(raw, maxCps);
    const shiftSec = offsetMs / 1000;
    if (shiftSec === 0) return parsed;
    return parsed.map((c) => {
      const startSec = Math.max(0, c.startSec + shiftSec);
      const endSec = Math.max(startSec + 0.05, c.endSec + shiftSec);
      return { ...c, startSec, endSec };
    });
  }, [raw, maxCps, offsetMs]);

  const stats = useMemo(() => {
    if (!cues.length) return { totalSec: 0, words: 0, avgCps: 0, fastCount: 0, wpm: 0 };
    const totalSec = Math.max(...cues.map((c) => c.endSec));
    const words = cues.reduce((s, c) => s + c.words, 0);
    const speakSec = cues.reduce((s, c) => s + c.durationSec, 0);
    const totalChars = cues.reduce((s, c) => s + c.chars, 0);
    const avgCps = totalChars / Math.max(0.1, speakSec);
    const wpm = (words / Math.max(0.1, speakSec)) * 60;
    const fastCount = cues.filter((c) => c.status === 'fast').length;
    return { totalSec, words, avgCps, fastCount, wpm };
  }, [cues]);

  const exportedOutput = useMemo(() => {
    if (exportMode === 'script') {
      return cues.map((c) => c.text).join('\n\n');
    }
    if (exportMode === 'vtt') {
      return [
        'WEBVTT',
        '',
        ...cues.map(
          (c) => `${formatVttTime(c.startSec)} --> ${formatVttTime(c.endSec)}\n${c.text}\n`
        ),
      ].join('\n');
    }
    return JSON.stringify(
      {
        fps,
        scenes: cues.map((c) => ({
          id: `cue-${String(c.index).padStart(2, '0')}`,
          startSec: Number(c.startSec.toFixed(3)),
          endSec: Number(c.endSec.toFixed(3)),
          fromFrame: Math.round(c.startSec * fps),
          durationInFrames: Math.max(1, Math.round(c.durationSec * fps)),
          text: c.text,
          cps: Number(c.cps.toFixed(1)),
        })),
      },
      null,
      2
    );
  }, [cues, exportMode, fps]);

  const handleUpload = async (file: File | undefined) => {
    if (!file) return;
    const txt = await file.text();
    setRaw(txt);
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card-surface rounded-xl p-4">
          <p className="text-xs text-zinc-400">Parsed Cues</p>
          <p className="mt-1 font-display text-2xl font-bold text-white">{cues.length}</p>
        </div>
        <div className="card-surface rounded-xl p-4">
          <p className="text-xs text-zinc-400">Avg Reading Speed</p>
          <p className="mt-1 font-display text-2xl font-bold text-white">
            {stats.avgCps.toFixed(1)} <span className="text-sm font-normal text-zinc-400">CPS</span>
          </p>
        </div>
        <div className="card-surface rounded-xl p-4">
          <p className="text-xs text-zinc-400">Speaking Pace</p>
          <p className="mt-1 font-display text-2xl font-bold text-white">
            {Math.round(stats.wpm)} <span className="text-sm font-normal text-zinc-400">WPM</span>
          </p>
        </div>
        <div className="card-surface rounded-xl p-4">
          <p className="text-xs text-zinc-400">Fast Cue Warnings</p>
          <p
            className={`mt-1 font-display text-2xl font-bold ${
              stats.fastCount > 0 ? 'text-amber-400' : 'text-emerald-400'
            }`}
          >
            {stats.fastCount}
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card-surface rounded-2xl p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-sm font-semibold text-zinc-100">
              <FileText className="h-4 w-4 text-violet-400" /> Paste or Upload .SRT
            </h2>
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:bg-white/10">
              <Upload className="h-3.5 w-3.5" /> Load .srt
              <input
                type="file"
                accept=".srt,.txt"
                className="hidden"
                onChange={(e) => handleUpload(e.target.files?.[0])}
              />
            </label>
          </div>
          <textarea
            value={raw}
            onChange={(e) => setRaw(e.target.value)}
            rows={11}
            className="w-full rounded-xl border border-white/10 bg-zinc-950 p-3 font-mono text-xs text-zinc-200 outline-none focus:border-violet-500"
          />
          <div className="flex flex-wrap gap-4 text-xs text-zinc-400">
            <label className="flex items-center gap-2">
              Max CPS threshold
              <input
                type="number"
                min={10}
                max={35}
                value={maxCps}
                onChange={(e) => setMaxCps(Number(e.target.value) || 20)}
                className="w-16 rounded border border-white/15 bg-zinc-950 px-2 py-1 text-zinc-100"
              />
            </label>
            <label className="flex items-center gap-2">
              Target FPS
              <select
                value={fps}
                onChange={(e) => setFps(Number(e.target.value))}
                className="rounded border border-white/15 bg-zinc-950 px-2 py-1 text-zinc-100"
              >
                <option value={24}>24 fps</option>
                <option value={25}>25 fps</option>
                <option value={30}>30 fps</option>
                <option value={60}>60 fps</option>
              </select>
            </label>
            <label className="flex items-center gap-2">
              Time shift (ms)
              <input
                type="number"
                step={100}
                value={offsetMs}
                onChange={(e) => setOffsetMs(Number(e.target.value) || 0)}
                className="w-24 rounded border border-white/15 bg-zinc-950 px-2 py-1 text-zinc-100"
              />
            </label>
          </div>
        </div>

        <div className="card-surface rounded-2xl p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setExportMode('script')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
                  exportMode === 'script' ? 'bg-violet-600 text-white' : 'bg-white/5 text-zinc-400 hover:text-white'
                }`}
              >
                Clean Script (.txt)
              </button>
              <button
                type="button"
                onClick={() => setExportMode('vtt')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
                  exportMode === 'vtt' ? 'bg-violet-600 text-white' : 'bg-white/5 text-zinc-400 hover:text-white'
                }`}
              >
                WebVTT (.vtt)
              </button>
              <button
                type="button"
                onClick={() => setExportMode('remotion-json')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
                  exportMode === 'remotion-json' ? 'bg-violet-600 text-white' : 'bg-white/5 text-zinc-400 hover:text-white'
                }`}
              >
                Remotion Timing JSON
              </button>
            </div>
            <CopyButton text={exportedOutput} label="Copy Output" />
          </div>
          <pre className="h-[250px] overflow-auto rounded-xl border border-white/10 bg-zinc-950 p-3 font-mono text-xs leading-relaxed text-zinc-200">
            <code>{exportedOutput}</code>
          </pre>
          <p className="text-[11px] text-zinc-500">
            100% client-side execution. Your subtitles never leave your browser.
          </p>
        </div>
      </div>

      {/* Per-cue diagnostic table */}
      <div className="card-surface overflow-hidden rounded-2xl">
        <div className="border-b border-white/10 px-4 py-3 text-sm font-semibold text-zinc-100">
          Cue-by-Cue Pace Breakdown
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-white/10 bg-zinc-900/60 text-zinc-400">
              <tr>
                <th className="px-4 py-2.5">#</th>
                <th className="px-4 py-2.5">Timecode</th>
                <th className="px-4 py-2.5">Frames ({fps}fps)</th>
                <th className="px-4 py-2.5">CPS</th>
                <th className="px-4 py-2.5">Status</th>
                <th className="px-4 py-2.5">Line</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-zinc-300">
              {cues.map((c) => (
                <tr key={c.index} className="hover:bg-white/[0.02]">
                  <td className="px-4 py-2.5 font-mono text-zinc-500">{c.index}</td>
                  <td className="px-4 py-2.5 font-mono whitespace-nowrap">
                    {c.startSec.toFixed(2)}s → {c.endSec.toFixed(2)}s
                  </td>
                  <td className="px-4 py-2.5 font-mono whitespace-nowrap text-violet-300">
                    {Math.round(c.startSec * fps)}–{Math.round(c.endSec * fps)}
                  </td>
                  <td className="px-4 py-2.5 font-mono">{c.cps.toFixed(1)}</td>
                  <td className="px-4 py-2.5 whitespace-nowrap">
                    {c.status === 'fast' ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2 py-0.5 text-amber-300">
                        <AlertTriangle className="h-3 w-3" /> Fast
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-emerald-300">
                        <CheckCircle2 className="h-3 w-3" /> {c.status === 'slow' ? 'Calm' : 'Good'}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-2.5 max-w-md truncate">{c.text}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
