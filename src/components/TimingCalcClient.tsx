'use client';

import { useMemo, useState } from 'react';
import { CopyButton } from './CopyButton';

const CURVES = {
  quintOut: { label: 'Quintic Ease-Out (Fast Enter)', fn: (t: number) => 1 - Math.pow(1 - t, 5), code: 'Easing.out(Easing.poly(5))' },
  smoothstep: { label: 'Smoothstep (Scene Push)', fn: (t: number) => t * t * (3 - 2 * t), code: 'Easing.inOut(Easing.ease)' },
  cubicInOut: { label: 'Cubic In-Out (Clean Shift)', fn: (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2), code: 'Easing.inOut(Easing.cubic)' },
  springSoft: {
    label: 'Overshoot Spring (Pop In)',
    fn: (t: number) => (t === 0 ? 0 : t === 1 ? 1 : 1 + Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * ((2 * Math.PI) / 3)) * 0.45),
    code: 'spring({ frame, fps, config: { damping: 14, stiffness: 140 } })',
  },
} as const;

type CurveKey = keyof typeof CURVES;

export function TimingCalcClient() {
  const [fps, setFps] = useState(30);
  const [seconds, setSeconds] = useState(1.2);
  const [startSec, setStartSec] = useState(0.5);
  const [curve, setCurve] = useState<CurveKey>('quintOut');

  const durationFrames = Math.max(1, Math.round(seconds * fps));
  const startFrame = Math.max(0, Math.round(startSec * fps));
  const endFrame = startFrame + durationFrames;
  const ms = Math.round(seconds * 1000);

  const timecode = useMemo(() => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    const remFrames = durationFrames % fps;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}:${String(remFrames).padStart(2, '0')}`;
  }, [seconds, durationFrames, fps]);

  const svgPath = useMemo(() => {
    const pts: string[] = [];
    const w = 280;
    const h = 120;
    const fn = CURVES[curve].fn;
    for (let i = 0; i <= 50; i++) {
      const t = i / 50;
      const y = fn(t);
      const px = 20 + t * w;
      const py = 140 - y * h;
      pts.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [curve]);

  const snippet = useMemo(() => {
    if (curve === 'springSoft') {
      return `import { spring, useCurrentFrame, useVideoConfig } from 'remotion';

const frame = useCurrentFrame();
const { fps } = useVideoConfig();

// Starts at ${startSec}s (frame ${startFrame})
const progress = spring({
  frame: frame - ${startFrame},
  fps,
  durationInFrames: ${durationFrames},
  config: { damping: 14, stiffness: 140 },
});`;
    }
    return `import { Easing, interpolate, useCurrentFrame } from 'remotion';

const frame = useCurrentFrame();

// ${seconds}s = ${durationFrames} frames @ ${fps}fps
const progress = interpolate(frame, [${startFrame}, ${endFrame}], [0, 1], {
  easing: ${CURVES[curve].code},
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
});`;
  }, [curve, startSec, startFrame, endFrame, durationFrames, seconds, fps]);

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="card-surface rounded-2xl p-5 space-y-5">
        <div className="grid gap-4 sm:grid-cols-3">
          <label className="block text-xs text-zinc-400">
            FPS
            <select
              value={fps}
              onChange={(e) => setFps(Number(e.target.value))}
              className="mt-1.5 w-full rounded-lg border border-white/10 bg-zinc-950 px-3 py-2 text-sm text-zinc-100"
            >
              <option value={24}>24 fps</option>
              <option value={25}>25 fps</option>
              <option value={30}>30 fps</option>
              <option value={60}>60 fps</option>
            </select>
          </label>
          <label className="block text-xs text-zinc-400">
            Start (sec)
            <input
              type="number"
              min={0}
              step={0.1}
              value={startSec}
              onChange={(e) => setStartSec(Math.max(0, Number(e.target.value) || 0))}
              className="mt-1.5 w-full rounded-lg border border-white/10 bg-zinc-950 px-3 py-2 text-sm text-zinc-100"
            />
          </label>
          <label className="block text-xs text-zinc-400">
            Duration (sec)
            <input
              type="number"
              min={0.05}
              step={0.05}
              value={seconds}
              onChange={(e) => setSeconds(Math.max(0.05, Number(e.target.value) || 0.5))}
              className="mt-1.5 w-full rounded-lg border border-white/10 bg-zinc-950 px-3 py-2 text-sm text-zinc-100"
            />
          </label>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-white/10 bg-zinc-950 p-3">
            <p className="text-[11px] text-zinc-500">Frames</p>
            <p className="mt-0.5 font-mono text-lg font-bold text-violet-300">{durationFrames}f</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-zinc-950 p-3">
            <p className="text-[11px] text-zinc-500">Range</p>
            <p className="mt-0.5 font-mono text-lg font-bold text-white">
              {startFrame}–{endFrame}
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-zinc-950 p-3">
            <p className="text-[11px] text-zinc-500">Milliseconds</p>
            <p className="mt-0.5 font-mono text-lg font-bold text-white">{ms}ms</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-zinc-950 p-3">
            <p className="text-[11px] text-zinc-500">Timecode</p>
            <p className="mt-0.5 font-mono text-lg font-bold text-emerald-300">{timecode}</p>
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs font-medium text-zinc-400">Motion Curve Preset</p>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(CURVES) as CurveKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setCurve(key)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium border transition ${
                  curve === key
                    ? 'border-violet-400 bg-violet-600/25 text-violet-100'
                    : 'border-white/10 bg-white/5 text-zinc-400 hover:text-white'
                }`}
              >
                {CURVES[key].label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-zinc-950 p-3">
          <svg viewBox="0 0 320 165" className="w-full h-40">
            <line x1="20" y1="140" x2="300" y2="140" stroke="#27272A" strokeWidth="1" />
            <line x1="20" y1="20" x2="300" y2="20" stroke="#27272A" strokeDasharray="4 4" strokeWidth="1" />
            <line x1="20" y1="20" x2="20" y2="140" stroke="#27272A" strokeWidth="1" />
            <path d={svgPath} fill="none" stroke="#8B5CF6" strokeWidth="3" strokeLinecap="round" />
            <text x="20" y="158" fill="#71717A" fontSize="10" fontFamily="monospace">
              frame {startFrame}
            </text>
            <text x="255" y="158" fill="#71717A" fontSize="10" fontFamily="monospace">
              frame {endFrame}
            </text>
          </svg>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 flex flex-col">
        <div className="flex items-center justify-between border-b border-white/10 bg-zinc-900/70 px-4 py-3">
          <span className="text-xs font-semibold text-zinc-200">Copy-Paste Remotion Snippet</span>
          <CopyButton text={snippet} label="Copy Code" />
        </div>
        <pre className="flex-1 overflow-auto p-5 font-mono text-xs sm:text-sm leading-relaxed text-zinc-200">
          <code>{snippet}</code>
        </pre>
      </div>
    </div>
  );
}
