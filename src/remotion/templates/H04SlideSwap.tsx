import React from 'react';
import { AbsoluteFill } from 'remotion';
import { BackgroundLayer, BgId } from '../backgrounds/BackgroundLayer';
import { StyleId } from '../styles/tokens';
import { mix, q, useScene } from './motionKit';

export interface H04SlideSwapProps {
  leftCard?: string;
  rightCard?: string;
  styleId?: StyleId;
  bgId?: BgId;
  orientation?: '16:9' | '9:16';
  customAccent?: string;
}

/** H04: 无剪辑交接 · 上一页向左推走的同时，下一页紧贴着从右推入，零黑屏断层 */
export const H04SlideSwapTemplate: React.FC<H04SlideSwapProps> = ({
  leftCard = '上一段 · 旧流程痛点',
  rightCard = '下一段 · 自动化新链路',
  styleId = 'id1_yang',
  bgId = 'grid',
  orientation = '16:9',
  customAccent,
}) => {
  const { t, st, accent, isPortrait } = useScene(styleId, customAccent, orientation);
  const swap = q(t, 0.8, 1.55);
  const ink = st.isWireframe ? '#18181B' : '#0F0E12';

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <BackgroundLayer bgId={bgId} styleId={styleId} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', transform: `translateX(${mix(0, -100, swap)}%)` }}>
        <div style={{ width: isPortrait ? 860 : 1320, height: isPortrait ? 780 : 620, borderRadius: 30, background: st.isWireframe ? '#E4E4E7' : '#FFFFFF', border: `3px solid ${st.borderColor}`, boxShadow: st.shadow, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: isPortrait ? 44 : 64, fontWeight: 900, color: ink }}>
          {leftCard}
        </div>
      </AbsoluteFill>

      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', transform: `translateX(${mix(100, 0, swap)}%)` }}>
        <div style={{ width: isPortrait ? 860 : 1320, height: isPortrait ? 780 : 620, borderRadius: 30, background: st.surfaceBg, color: st.surfaceText, border: `3px solid ${accent}`, boxShadow: st.shadow, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: isPortrait ? 44 : 64, fontWeight: 900 }}>
          {rightCard}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
