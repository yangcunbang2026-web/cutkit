import React from 'react';
import { AbsoluteFill } from 'remotion';
import { BackgroundLayer, BgId } from '../backgrounds/BackgroundLayer';
import { StyleId } from '../styles/tokens';
import { q, mix, useScene } from './motionKit';

export interface H15StackPeelProps {
  prevTitle?: string;
  nextTitle?: string;
  styleId?: StyleId;
  bgId?: BgId;
  orientation?: '16:9' | '9:16';
  customAccent?: string;
}

export const H15StackPeelTemplate: React.FC<H15StackPeelProps> = ({
  prevTitle = '先拆热门选题',
  nextTitle = '再提炼可复用的表达结构',
  styleId = 'id1_yang',
  bgId = 'solid',
  orientation = '16:9',
  customAccent,
}) => {
  const { t, st, accent, isPortrait } = useScene(styleId, customAccent, orientation);
  const lift = q(t, 0.62, 1.03);
  const peel = q(t, 0.86, 1.72);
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
      {next}
      {peel < 1 && (
        <AbsoluteFill style={{
          borderRadius: mix(0, 34, lift), overflow: 'hidden', boxShadow: st.shadow,
          border: lift > 0 ? `3px solid ${accent}` : undefined,
          boxSizing: 'border-box', transformOrigin: '0 0',
          transform: `translate(${mix(0, -118, peel)}%, ${mix(0, -95, peel)}%) rotate(${mix(0, -16, peel)}deg) scale(${mix(1, 0.96, lift)})`,
        }}>
          {previous}
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
