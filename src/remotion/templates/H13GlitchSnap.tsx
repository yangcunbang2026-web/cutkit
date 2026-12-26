import React from 'react';
import { AbsoluteFill } from 'remotion';
import { BackgroundLayer, BgId } from '../backgrounds/BackgroundLayer';
import { StyleId } from '../styles/tokens';
import { clamp, mix, useScene } from './motionKit';

export interface H13GlitchSnapProps {
  prevTitle?: string;
  nextTitle?: string;
  styleId?: StyleId;
  bgId?: BgId;
  orientation?: '16:9' | '9:16';
  customAccent?: string;
}

export const H13GlitchSnapTemplate: React.FC<H13GlitchSnapProps> = ({
  prevTitle = '让 AI 生成初稿',
  nextTitle = '用原始资料核对事实',
  styleId = 'id1_yang',
  bgId = 'solid',
  orientation = '16:9',
  customAccent,
}) => {
  const { t, st, accent, isPortrait } = useScene(styleId, customAccent, orientation);
  const cut = 1.02;
  const strength = clamp(1 - Math.abs(t - cut) / 0.18);
  const phase = Math.floor(t * 42);
  const jitter = mix(0, isPortrait ? 34 : 58, strength);
  const titleStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxSizing: 'border-box',
    padding: isPortrait ? 64 : 96,
    textAlign: 'center',
    overflowWrap: 'anywhere',
    fontFamily: st.displayFont,
    fontSize: isPortrait ? 64 : 84,
    fontWeight: 900,
  };
  const previous = (
    <AbsoluteFill style={{ ...titleStyle, color: st.isWireframe ? '#18181B' : st.surfaceBg }}>
      <BackgroundLayer bgId={bgId} styleId={styleId} />
      <span style={{ position: 'relative' }}>{prevTitle}</span>
    </AbsoluteFill>
  );
  const next = (
    <AbsoluteFill style={{ ...titleStyle, background: st.surfaceBg, color: st.surfaceText }}>
      <span style={{ borderBottom: `5px solid ${accent}`, paddingBottom: 16 }}>{nextTitle}</span>
    </AbsoluteFill>
  );

  const scene = t < cut ? previous : next;

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      {scene}
      {strength > 0 && [14, 31, 53, 69, 81].map((top, index) => {
        const direction = (phase + index) % 2 === 0 ? 1 : -1;
        return (
          <AbsoluteFill key={top} style={{
            clipPath: `inset(${top}% 0 ${94 - top}% 0)`,
            transform: `translateX(${jitter * direction * (1 + index / 5)}px)`,
          }}>
            {scene}
            <AbsoluteFill style={{ background: accent, opacity: strength * (index % 2 ? 0.38 : 0.16) }} />
          </AbsoluteFill>
        );
      })}
    </AbsoluteFill>
  );
};
