import React from 'react';
import { AbsoluteFill } from 'remotion';
import { BackgroundLayer, BgId } from '../backgrounds/BackgroundLayer';
import { StyleId } from '../styles/tokens';
import { q, mix, useScene } from './motionKit';

export interface H16CrossFadeZoomProps {
  prevTitle?: string;
  nextTitle?: string;
  styleId?: StyleId;
  bgId?: BgId;
  orientation?: '16:9' | '9:16';
  customAccent?: string;
}

export const H16CrossFadeZoomTemplate: React.FC<H16CrossFadeZoomProps> = ({
  prevTitle = '用 AI 找论文线索',
  nextTitle = '回到原文核对论据',
  styleId = 'id1_yang',
  bgId = 'solid',
  orientation = '16:9',
  customAccent,
}) => {
  const { t, st, accent, isPortrait } = useScene(styleId, customAccent, orientation);
  const blend = q(t, 0.72, 1.76);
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
      <AbsoluteFill style={{
        transform: `scale(${mix(1, 1.1, blend)})`,
        filter: `blur(${mix(0, 13, blend)}px)`,
      }}>
        {previous}
      </AbsoluteFill>
      {blend > 0 && (
        <AbsoluteFill style={{
          opacity: blend, transform: `scale(${mix(1.07, 1, blend)})`,
          filter: `blur(${mix(10, 0, blend)}px)`,
        }}>
          {next}
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
