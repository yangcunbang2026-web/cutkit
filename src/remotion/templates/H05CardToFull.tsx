import React from 'react';
import { AbsoluteFill } from 'remotion';
import { BackgroundLayer, BgId } from '../backgrounds/BackgroundLayer';
import { StyleId } from '../styles/tokens';
import { mix, q, useScene } from './motionKit';

export interface H05CardToFullProps {
  cardTitle?: string;
  fullDetail?: string;
  styleId?: StyleId;
  bgId?: BgId;
  orientation?: '16:9' | '9:16';
  customAccent?: string;
}

/** H05: 无剪辑交接 · 列表里的重点小卡片直接向四周撑开成全屏舞台，进入细讲 */
export const H05CardToFullTemplate: React.FC<H05CardToFullProps> = ({
  cardTitle = '重点模块 02 · 细讲',
  fullDetail = '同一对象直接撑满全屏，保持视觉连贯性',
  styleId = 'id1_yang',
  bgId = 'solid',
  orientation = '16:9',
  customAccent,
}) => {
  const { t, st, accent, isPortrait, W, H } = useScene(styleId, customAccent, orientation);
  const expand = q(t, 0.8, 1.55);
  const w = mix(isPortrait ? 520 : 560, W, expand);
  const h = mix(isPortrait ? 260 : 320, H, expand);

  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
      <BackgroundLayer bgId={bgId} styleId={styleId} />
      <div
        style={{
          position: 'relative',
          width: w,
          height: h,
          borderRadius: mix(28, 0, expand),
          background: st.surfaceBg,
          color: st.surfaceText,
          border: expand < 0.9 ? `3px solid ${accent}` : 'none',
          boxShadow: st.shadow,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 48,
          textAlign: 'center',
        }}
      >
        <div style={{ fontSize: isPortrait ? 44 : 68, fontWeight: 900, fontFamily: st.displayFont, color: st.isWireframe ? '#fff' : accent }}>
          {cardTitle}
        </div>
        {expand > 0.35 && (
          <div style={{ marginTop: 24, fontSize: isPortrait ? 32 : 42, fontWeight: 700, opacity: (expand - 0.35) * 1.5 }}>
            {fullDetail}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};
