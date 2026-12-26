import React from 'react';
import { AbsoluteFill } from 'remotion';
import { BackgroundLayer, BgId } from '../backgrounds/BackgroundLayer';
import { StyleId } from '../styles/tokens';
import { q, mix, useScene } from './motionKit';

export interface H18SplitScreenDockProps {
  prevTitle?: string;
  nextTitle?: string;
  styleId?: StyleId;
  bgId?: BgId;
  orientation?: '16:9' | '9:16';
  customAccent?: string;
}

export const H18SplitScreenDockTemplate: React.FC<H18SplitScreenDockProps> = ({
  prevTitle = '通用提示词的回答',
  nextTitle = '补上目标和约束后的回答',
  styleId = 'id1_yang',
  bgId = 'solid',
  orientation = '16:9',
  customAccent,
}) => {
  const { t, st, accent, isPortrait, W } = useScene(styleId, customAccent, orientation);
  const dock = q(t, 0.65, 1.65);
  const panelWidth = mix(W, W / 2, dock);
  const padding = isPortrait ? 34 : 70;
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

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <AbsoluteFill style={{ transform: `translateX(${-50 * dock}%)` }}>
        <BackgroundLayer bgId={bgId} styleId={styleId} />
      </AbsoluteFill>
      <AbsoluteFill style={{
        ...titleStyle, width: panelWidth, color: st.isWireframe ? '#18181B' : st.surfaceBg, padding,
        fontSize: mix(isPortrait ? 64 : 84, isPortrait ? 44 : 62, dock),
      }}>
        {prevTitle}
      </AbsoluteFill>
      <AbsoluteFill style={{
        ...titleStyle, left: W - W / 2 * dock, width: W / 2,
        background: st.surfaceBg, color: st.surfaceText, padding,
        borderLeft: `5px solid ${accent}`, fontSize: isPortrait ? 44 : 62,
      }}>
        {nextTitle}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
