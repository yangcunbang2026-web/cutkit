import React from 'react';
import { AbsoluteFill } from 'remotion';
import { BackgroundLayer, BgId } from '../backgrounds/BackgroundLayer';
import { StyleId } from '../styles/tokens';
import { q, mix, useScene } from './motionKit';

export interface H11ApertureIrisProps {
  prevTitle?: string;
  nextTitle?: string;
  styleId?: StyleId;
  bgId?: BgId;
  orientation?: '16:9' | '9:16';
  customAccent?: string;
}

export const H11ApertureIrisTemplate: React.FC<H11ApertureIrisProps> = ({
  prevTitle = '先用 AI 整理课堂笔记',
  nextTitle = '再用知识库复习',
  styleId = 'id1_yang',
  bgId = 'solid',
  orientation = '16:9',
  customAccent,
}) => {
  const { t, st, accent, isPortrait, W, H } = useScene(styleId, customAccent, orientation);
  const open = q(t, 0.7, 1.65);
  const radius = mix(0, Math.hypot(W, H) / 2 + 4, open);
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
      {open > 0 && (
        <AbsoluteFill style={{ clipPath: `circle(${radius}px at 50% 50%)` }}>
          {next}
        </AbsoluteFill>
      )}
      {open > 0 && open < 1 && (
        <div style={{
          position: 'absolute', left: '50%', top: '50%', width: radius * 2, height: radius * 2,
          transform: 'translate(-50%, -50%)', border: `4px solid ${accent}`,
          borderRadius: '50%', boxSizing: 'border-box',
        }} />
      )}
    </AbsoluteFill>
  );
};
