import React from 'react';
import { AbsoluteFill } from 'remotion';
import { BackgroundLayer, BgId } from '../backgrounds/BackgroundLayer';
import { StyleId } from '../styles/tokens';
import { mix, q, useScene } from './motionKit';

export interface H09TimelineStepProps {
  steps?: string[];
  prevCard?: string;
  nextCard?: string;
  styleId?: StyleId;
  bgId?: BgId;
  orientation?: '16:9' | '9:16';
  customAccent?: string;
}

/** H09: 无剪辑交接 · 顶部进度条顺滑推进，旧卡上推退出、新卡从下顶入（大学生教程连贯节奏） */
export const H09TimelineStepTemplate: React.FC<H09TimelineStepProps> = ({
  steps = ['01 拆结构', '02 写白膜', '03 配音效', '04 出成片'],
  prevCard = '第 1 步完成 · 已建立组件规范',
  nextCard = '第 2 步开始 · 批量生成高频白膜',
  styleId = 'id2_college',
  bgId = 'grid',
  orientation = '16:9',
  customAccent,
}) => {
  const { t, st, accent, isPortrait } = useScene(styleId, customAccent, orientation);
  const move = q(t, 0.8, 1.55);
  const ink = st.isWireframe ? '#18181B' : st.surfaceBg;

  return (
    <AbsoluteFill style={{ overflow: 'hidden', alignItems: 'center' }}>
      <BackgroundLayer bgId={bgId} styleId={styleId} />

      {/* 顶部步骤条 */}
      <div
        style={{
          position: 'absolute',
          top: isPortrait ? 130 : 64,
          width: isPortrait ? 880 : 1200,
          display: 'flex',
          gap: 12,
        }}
      >
        {steps.map((s, idx) => {
          const isActive = idx === 0 ? move < 0.5 : idx === 1 ? move >= 0.5 : false;
          const isDone = idx === 0 && move >= 0.5;
          return (
            <div
              key={idx}
              style={{
                flex: 1,
                padding: '12px 14px',
                borderRadius: 14,
                background: isActive ? accent : isDone ? st.surfaceBg : (st.isWireframe ? '#E4E4E7' : '#FFFFFF'),
                color: isActive ? st.accentText : isDone ? st.surfaceText : ink,
                border: `2px solid ${isActive ? accent : st.borderColor}`,
                fontSize: isPortrait ? 20 : 24,
                fontWeight: 800,
                textAlign: 'center',
              }}
            >
              {isDone ? `✓ ${s}` : s}
            </div>
          );
        })}
      </div>

      {/* 中央上下顶替卡片 */}
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', paddingTop: 70 }}>
        {move < 0.99 && (
          <div
            style={{
              position: 'absolute',
              width: isPortrait ? 860 : 1180,
              height: isPortrait ? 520 : 460,
              borderRadius: 30,
              background: st.isWireframe ? '#E4E4E7' : '#FFFFFF',
              border: `3px solid ${st.borderColor}`,
              boxShadow: st.shadow,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: isPortrait ? 38 : 52,
              fontWeight: 900,
              color: ink,
              transform: `translateY(${mix(0, -680, move)}px)`,
              opacity: 1 - move,
            }}
          >
            {prevCard}
          </div>
        )}
        {move > 0.01 && (
          <div
            style={{
              position: 'absolute',
              width: isPortrait ? 860 : 1180,
              height: isPortrait ? 520 : 460,
              borderRadius: 30,
              background: st.surfaceBg,
              color: st.surfaceText,
              border: `3px solid ${accent}`,
              boxShadow: st.shadow,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: st.displayFont,
              fontSize: isPortrait ? 40 : 54,
              fontWeight: 900,
              transform: `translateY(${mix(680, 0, move)}px)`,
              opacity: move,
            }}
          >
            {nextCard}
          </div>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
