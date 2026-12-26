import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { STYLES, StyleId, StyleToken } from '../styles/tokens';

export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const mix = (a: number, b: number, t: number) => a + (b - a) * clamp(t);

/** Quintic ease-out (fast enter, gentle settle) */
export const p = (t: number, a: number, b: number) => {
  const u = clamp((t - a) / Math.max(0.001, b - a));
  return 1 - Math.pow(1 - u, 5);
};

/** Smoothstep curve */
export const q = (t: number, a: number, b: number) => {
  const u = clamp((t - a) / Math.max(0.001, b - a));
  return u * u * (3 - 2 * u);
};

/** Slight overshoot spring */
export const springAt = (t: number, a: number, b: number) => {
  const u = clamp((t - a) / Math.max(0.001, b - a));
  const c4 = (2 * Math.PI) / 3;
  if (u === 0) return 0;
  if (u === 1) return 1;
  return 1 + Math.pow(2, -10 * u) * Math.sin((u * 10 - 0.75) * c4) * 0.45;
};

export const cueAt = (cues: number[] | undefined, i: number, fallback: number) =>
  cues && Number.isFinite(cues[i]) ? cues[i] : fallback;

export function splitHighlight(text: string, hl?: string): [string, string, string] {
  if (!hl) return [text, '', ''];
  const idx = text.indexOf(hl);
  if (idx < 0) return [text, '', ''];
  return [text.slice(0, idx), hl, text.slice(idx + hl.length)];
}

export interface SceneCtx {
  t: number;
  st: StyleToken;
  accent: string;
  isPortrait: boolean;
  W: number;
  H: number;
}

export function useScene(
  styleId: StyleId = 'id1_yang',
  customAccent?: string,
  orientation: '16:9' | '9:16' = '16:9'
): SceneCtx {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const st = STYLES[styleId] || STYLES.id1_yang;
  const accent = !st.isWireframe && customAccent ? customAccent : st.accent;
  const isPortrait = orientation === '9:16';
  return { t, st, accent, isPortrait, W: isPortrait ? 1080 : 1920, H: isPortrait ? 1920 : 1080 };
}

export function CapsulePill({
  text,
  highlight,
  st,
  accent,
  fontSize,
  progress,
  style,
}: {
  text: string;
  highlight?: string;
  st: StyleToken;
  accent: string;
  fontSize: number;
  progress: number;
  style?: React.CSSProperties;
}) {
  if (progress <= 0.005) return null;
  const [pre, hl, post] = splitHighlight(text, highlight);
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: `${Math.round(fontSize * 0.34)}px ${Math.round(fontSize * 0.8)}px`,
        borderRadius: 999,
        background: st.surfaceBg,
        color: st.surfaceText,
        border: st.isWireframe ? `2px solid ${st.borderColor}` : 'none',
        boxShadow: st.shadow,
        fontFamily: st.displayFont,
        fontWeight: 800,
        fontSize,
        lineHeight: 1.15,
        whiteSpace: 'nowrap',
        opacity: clamp(progress * 3.5),
        transform: `translateY(${(1 - progress) * 42}px) scale(${mix(1.08, 1, progress)})`,
        ...style,
      }}
    >
      <span>
        {pre}
        {hl && <span style={{ color: st.isWireframe ? '#FFFFFF' : accent, textDecoration: st.isWireframe ? 'underline' : 'none' }}>{hl}</span>}
        {post}
      </span>
    </div>
  );
}

/** Shared layout primitives for the library's fixed 1920/1080 stages. */
export const tint = (a: string, percent: number, b = 'transparent') =>
  `color-mix(in srgb, ${a} ${percent}%, ${b})`;

export const oneLine: React.CSSProperties = {
  minWidth: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
};

export function fitLabel(text: string, max: number, width: number) {
  const units = Array.from(text).reduce((sum, c) => sum + (/[a-z0-9 .:/]/i.test(c) ? .65 : 1.04), 0);
  return Math.min(max, Math.floor(width / Math.max(1, units)));
}

/** Single end-stop overshoot, with exact stationary endpoints. */
export function settle(t: number, start: number, end: number, overshoot = .035) {
  const hit = start + (end - start) * .73;
  return (1 + overshoot) * q(t, start, hit) - overshoot * q(t, hit, end);
}

