import React from 'react';
import { AbsoluteFill } from 'remotion';
import { BackgroundLayer, BgId } from '../backgrounds/BackgroundLayer';
import { StyleId } from '../styles/tokens';
import { mix, p, q, useScene } from './motionKit';

export interface H01ZoomPushProps {
  prevTitle?: string;
  nextTitle?: string;
  styleId?: StyleId;
  bgId?: BgId;
  orientation?: '16:9' | '9:16';
  customAccent?: string;
}

/** H01: 无剪辑交接 · 上一页局部推近放大撑满并溶解，无缝接管到下一段主画面 */
export const H01ZoomPushTemplate: React.FC<H01ZoomPushProps> = ({
  prevTitle = '上一段 · 核心概念卡',
  nextTitle = '下一段 · 深度拆解开始',
  styleId = 'id1_yang',
  bgId = 'solid',
  orientation = '16:9',
  customAccent,
}) => {
  const { t, st, accent, isPortrait } = useScene(styleId, customAccent, orientation);
  const push = q(t, 0.75, 1.45);
  const nextIn = p(t, 1.25, 1.85);
  const ink = st.isWireframe ? '#18181B' : '#0F0E12';

  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
      <BackgroundLayer bgId={bgId} styleId={styleId} />
      {/* 上一段推近撑满消失 */}
      {push < 0.99 && (
        <div
          style={{
            width: isPortrait ? 760 : 960,
            height: isPortrait ? 520 : 480,
            borderRadius: 28,
            background: st.isWireframe ? '#E4E4E7' : '#FFFFFF',
            border: `3px solid ${st.borderColor}`,
            boxShadow: st.shadow,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: isPortrait ? 40 : 54,
            fontWeight: 900,
            color: ink,
            transform: `scale(${mix(1, 2.8, push)})`,
            opacity: 1 - push,
          }}
        >
          {prevTitle}
        </div>
      )}

      {/* 下一段无缝接管 */}
      {nextIn > 0.01 && (
        <div
          style={{
            position: 'absolute',
            width: isPortrait ? 880 : 1280,
            height: isPortrait ? 640 : 580,
            borderRadius: 32,
            background: st.surfaceBg,
            color: st.surfaceText,
            border: `3px solid ${accent}`,
            boxShadow: st.shadow,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: isPortrait ? 46 : 68,
            fontWeight: 900,
            fontFamily: st.displayFont,
            transform: `scale(${mix(0.84, 1, nextIn)})`,
            opacity: nextIn,
          }}
        >
          {nextTitle}
        </div>
      )}
    </AbsoluteFill>
  );
};
