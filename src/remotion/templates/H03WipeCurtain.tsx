import React from 'react';
import { AbsoluteFill } from 'remotion';
import { BackgroundLayer, BgId } from '../backgrounds/BackgroundLayer';
import { StyleId } from '../styles/tokens';
import { mix, q, useScene } from './motionKit';

export interface H03WipeCurtainProps {
  sceneA?: string;
  sceneB?: string;
  styleId?: StyleId;
  bgId?: BgId;
  orientation?: '16:9' | '9:16';
  customAccent?: string;
}

/** H03: 无剪辑交接 · 主题色/黑幕帘横扫擦过画面，幕帘后直接揭示全新场景 */
export const H03WipeCurtainTemplate: React.FC<H03WipeCurtainProps> = ({
  sceneA = '场景 A · 提出问题',
  sceneB = '场景 B · 给出实操方案',
  styleId = 'id1_yang',
  bgId = 'solid',
  orientation = '16:9',
  customAccent,
}) => {
  const { t, st, accent, isPortrait } = useScene(styleId, customAccent, orientation);
  const wipe = q(t, 0.75, 1.55);
  const curtainX = mix(-110, 110, wipe);
  const ink = st.isWireframe ? '#18181B' : '#0F0E12';

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <BackgroundLayer bgId={bgId} styleId={styleId} />
      {/* 场景 A */}
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ fontSize: isPortrait ? 52 : 76, fontWeight: 900, color: ink, fontFamily: st.displayFont }}>{sceneA}</div>
      </AbsoluteFill>

      {/* 场景 B（随擦除进度揭开） */}
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', background: st.surfaceBg, clipPath: `inset(0 ${100 - wipe * 100}% 0 0)` }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
          <div style={{ fontSize: isPortrait ? 52 : 76, fontWeight: 900, color: st.surfaceText, fontFamily: st.displayFont }}>{sceneB}</div>
          <div style={{ width: 120, height: 8, borderRadius: 999, background: st.isWireframe ? '#FFFFFF' : accent }} />
        </div>
      </AbsoluteFill>

      {/* 扫屏亮条幕帘 */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: `${curtainX}%`,
          width: 48,
          background: st.isWireframe ? '#FFFFFF' : accent,
          boxShadow: `0 0 40px ${accent}`,
          transform: 'skewX(-8deg)',
        }}
      />
    </AbsoluteFill>
  );
};
