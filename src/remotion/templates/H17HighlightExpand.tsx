import React from 'react';
import { AbsoluteFill } from 'remotion';
import { BackgroundLayer, BgId } from '../backgrounds/BackgroundLayer';
import { StyleId } from '../styles/tokens';
import { q, springAt, mix, useScene } from './motionKit';

export interface H17HighlightExpandProps {
  prevTitle?: string;
  nextTitle?: string;
  highlight?: string;
  styleId?: StyleId;
  bgId?: BgId;
  orientation?: '16:9' | '9:16';
  customAccent?: string;
}

export const H17HighlightExpandTemplate: React.FC<H17HighlightExpandProps> = ({
  prevTitle = '口播如何带来咨询',
  nextTitle = '从用户需求出发',
  highlight = '用户需求',
  styleId = 'id1_yang',
  bgId = 'solid',
  orientation = '16:9',
  customAccent,
}) => {
  const { t, st, accent, isPortrait, W, H } = useScene(styleId, customAccent, orientation);
  const stretch = q(t, 0.72, 1.24);
  const fill = q(t, 1.14, 1.69);
  const settle = springAt(t, 1.42, 1.94);
  const reveal = q(t, 1.43, 1.86);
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
      <span style={{ position: 'relative', transform: 'translateY(-120px)' }}>{prevTitle}</span>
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
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div style={{
          width: mix(isPortrait ? 470 : 580, W, stretch),
          height: mix(isPortrait ? 112 : 132, H, fill),
          borderRadius: mix(24, 0, stretch), overflow: 'hidden', position: 'relative',
          background: accent,
        }}>
          <AbsoluteFill style={{
            ...titleStyle, color: st.accentText, opacity: 1 - fill,
            fontSize: isPortrait ? 40 : 52,
          }}>
            {highlight}
          </AbsoluteFill>
          <AbsoluteFill style={{ opacity: reveal, transform: `scale(${0.96 + 0.04 * settle})` }}>
            {next}
          </AbsoluteFill>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
