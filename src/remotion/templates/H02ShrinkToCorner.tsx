import React from 'react';
import { AbsoluteFill } from 'remotion';
import { BackgroundLayer, BgId } from '../backgrounds/BackgroundLayer';
import { StyleId } from '../styles/tokens';
import { clamp, mix, p, q, useScene } from './motionKit';

export interface H02ShrinkToCornerProps {
  prevTopic?: string;
  nextContent?: string;
  styleId?: StyleId;
  bgId?: BgId;
  orientation?: '16:9' | '9:16';
  customAccent?: string;
}

/** H02: 无剪辑交接 · 上一段结论缩成左上角提示标签（保留上下文），新内容从主区展开 */
export const H02ShrinkToCornerTemplate: React.FC<H02ShrinkToCornerProps> = ({
  prevTopic = '大前提：先做白膜',
  nextContent = '具体怎么落地？看这 3 步 →',
  styleId = 'id1_yang',
  bgId = 'solid',
  orientation = '16:9',
  customAccent,
}) => {
  const { t, st, accent, isPortrait } = useScene(styleId, customAccent, orientation);
  const shrink = q(t, 0.7, 1.35);
  const nextIn = p(t, 1.15, 1.75);
  const ink = st.isWireframe ? '#18181B' : '#0F0E12';

  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
      <BackgroundLayer bgId={bgId} styleId={styleId} />
      <div style={{ width: isPortrait ? 900 : 1480, height: isPortrait ? 1200 : 720, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {/* 缩到左上角的上下文胶囊 */}
        <div
          style={{
            position: 'absolute',
            left: mix(isPortrait ? 80 : 280, 0, shrink),
            top: mix(isPortrait ? 480 : 280, 0, shrink),
            padding: `${mix(28, 12, shrink)}px ${mix(56, 28, shrink)}px`,
            borderRadius: 999,
            background: st.surfaceBg,
            color: st.surfaceText,
            border: `2px solid ${accent}`,
            boxShadow: st.shadow,
            fontSize: isPortrait ? mix(44, 26, shrink) : mix(64, 30, shrink),
            fontWeight: 900,
            fontFamily: st.displayFont,
            zIndex: 10,
          }}
        >
          {prevTopic}
        </div>

        {/* 下一段主内容卡 */}
        <div
          style={{
            width: '100%',
            height: isPortrait ? 780 : 540,
            marginTop: 70,
            borderRadius: 30,
            background: st.isWireframe ? '#E4E4E7' : '#FFFFFF',
            border: `3px solid ${st.borderColor}`,
            boxShadow: st.shadow,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: isPortrait ? 44 : 62,
            fontWeight: 900,
            color: ink,
            fontFamily: st.displayFont,
            opacity: clamp(nextIn * 2.5),
            transform: `translateY(${(1 - nextIn) * 60}px)`,
          }}
        >
          {nextContent}
        </div>
      </div>
    </AbsoluteFill>
  );
};
