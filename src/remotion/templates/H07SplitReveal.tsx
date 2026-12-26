import React from 'react';
import { AbsoluteFill } from 'remotion';
import { BackgroundLayer, BgId } from '../backgrounds/BackgroundLayer';
import { StyleId } from '../styles/tokens';
import { mix, p, q, useScene } from './motionKit';

export interface H07SplitRevealProps {
  prevTitle?: string;
  nextTitle?: string;
  styleId?: StyleId;
  bgId?: BgId;
  orientation?: '16:9' | '9:16';
  customAccent?: string;
}

/** H07: 无剪辑交接 · 旧画面从中线左右拉开，新画面从中心景深浮现接管 */
export const H07SplitRevealTemplate: React.FC<H07SplitRevealProps> = ({
  prevTitle = '旧观点 · 表层现象',
  nextTitle = '新结论 · 底层逻辑揭晓',
  styleId = 'id1_yang',
  bgId = 'solid',
  orientation = '16:9',
  customAccent,
}) => {
  const { t, st, accent, isPortrait, W } = useScene(styleId, customAccent, orientation);
  const split = q(t, 0.7, 1.5);
  const nextIn = p(t, 0.9, 1.65);
  const ink = st.isWireframe ? '#18181B' : st.surfaceBg;

  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
      <BackgroundLayer bgId={bgId} styleId={styleId} />

      {/* 中心浮现的新画面 */}
      <div
        style={{
          width: isPortrait ? 860 : 1240,
          height: isPortrait ? 600 : 540,
          borderRadius: 32,
          background: st.surfaceBg,
          color: st.surfaceText,
          border: `3px solid ${accent}`,
          boxShadow: st.shadow,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: st.displayFont,
          fontSize: isPortrait ? 44 : 64,
          fontWeight: 900,
          transform: `scale(${mix(0.8, 1, nextIn)})`,
          opacity: nextIn,
        }}
      >
        {nextTitle}
      </div>

      {/* 左右对开的旧画面门板 */}
      {split < 0.99 && (
        <>
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              left: 0,
              width: W / 2,
              background: st.isWireframe ? '#E4E4E7' : '#FFFFFF',
              borderRight: `3px solid ${accent}`,
              transform: `translateX(${mix(0, -W / 2 - 40, split)}px)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
              paddingRight: 28,
              overflow: 'hidden',
            }}
          >
            <div style={{ fontSize: isPortrait ? 34 : 48, fontWeight: 900, color: ink, whiteSpace: 'nowrap' }}>
              {prevTitle.slice(0, Math.ceil(prevTitle.length / 2))}
            </div>
          </div>
          <div
            style={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              right: 0,
              width: W / 2,
              background: st.isWireframe ? '#E4E4E7' : '#FFFFFF',
              borderLeft: `3px solid ${accent}`,
              transform: `translateX(${mix(0, W / 2 + 40, split)}px)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-start',
              paddingLeft: 28,
              overflow: 'hidden',
            }}
          >
            <div style={{ fontSize: isPortrait ? 34 : 48, fontWeight: 900, color: ink, whiteSpace: 'nowrap' }}>
              {prevTitle.slice(Math.ceil(prevTitle.length / 2))}
            </div>
          </div>
        </>
      )}
    </AbsoluteFill>
  );
};
