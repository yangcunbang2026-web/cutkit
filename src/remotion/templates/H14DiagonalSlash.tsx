import React from 'react';
import { AbsoluteFill } from 'remotion';
import { BackgroundLayer, BgId } from '../backgrounds/BackgroundLayer';
import { StyleId } from '../styles/tokens';
import { q, mix, clamp, useScene } from './motionKit';

export interface H14DiagonalSlashProps {
  prevTitle?: string;
  nextTitle?: string;
  styleId?: StyleId;
  bgId?: BgId;
  orientation?: '16:9' | '9:16';
  customAccent?: string;
}

export const H14DiagonalSlashTemplate: React.FC<H14DiagonalSlashProps> = ({
  prevTitle = '曝光量增长',
  nextTitle = '接着看线索转化率',
  styleId = 'id1_yang',
  bgId = 'solid',
  orientation = '16:9',
  customAccent,
}) => {
  const { t, st, accent, isPortrait } = useScene(styleId, customAccent, orientation);
  const sweep = q(t, 0.62, 1.65);
  const slant = isPortrait ? 18 : 12;
  const edge = mix(-slant - 12, 100 + slant, sweep);
  const mask = (offset: number) =>
    `polygon(0 0, ${clamp(edge + slant + offset, 0, 100)}% 0, ${clamp(edge - slant + offset, 0, 100)}% 100%, 0 100%)`;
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

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      {previous}
      {[12, 6].map((offset) => (
        <AbsoluteFill key={offset} style={{
          background: offset === 12 ? st.surfaceBg : accent,
          clipPath: mask(offset),
        }} />
      ))}
      <AbsoluteFill style={{ clipPath: mask(0) }}>{next}</AbsoluteFill>
    </AbsoluteFill>
  );
};
