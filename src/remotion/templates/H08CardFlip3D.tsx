import React from 'react';
import { AbsoluteFill } from 'remotion';
import { BackgroundLayer, BgId } from '../backgrounds/BackgroundLayer';
import { StyleId } from '../styles/tokens';
import { mix, q, useScene } from './motionKit';

export interface H08CardFlip3DProps {
  frontTag?: string;
  frontTitle?: string;
  backTag?: string;
  backTitle?: string;
  styleId?: StyleId;
  bgId?: BgId;
  orientation?: '16:9' | '9:16';
  customAccent?: string;
}

/** H08: 无剪辑交接 · 3D 卡片 180° 翻转（正面痛点/误区直接翻转为背面解法/真相） */
export const H08CardFlip3DTemplate: React.FC<H08CardFlip3DProps> = ({
  frontTag = '多数人的误区',
  frontTitle = '以为流量越高，变现就一定越好',
  backTag = '商业IP真相',
  backTitle = '精准 1000 个高意向，胜过泛流量 10 万',
  styleId = 'id4_ip_gold',
  bgId = 'grid',
  orientation = '16:9',
  customAccent,
}) => {
  const { t, st, accent, isPortrait } = useScene(styleId, customAccent, orientation);
  const flip = q(t, 0.85, 1.75);
  const deg = mix(0, 180, flip);
  const showBack = deg > 90;
  const ink = st.isWireframe ? '#18181B' : st.surfaceBg;

  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', overflow: 'hidden', perspective: 1400 }}>
      <BackgroundLayer bgId={bgId} styleId={styleId} />
      <div
        style={{
          width: isPortrait ? 860 : 1200,
          height: isPortrait ? 580 : 520,
          borderRadius: 34,
          background: showBack ? st.surfaceBg : (st.isWireframe ? '#E4E4E7' : '#FFFFFF'),
          color: showBack ? st.surfaceText : ink,
          border: `4px solid ${showBack ? accent : st.borderColor}`,
          boxShadow: st.shadow,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 24,
          padding: 48,
          textAlign: 'center',
          transform: `rotateY(${deg}deg) scale(${1 - Math.sin(flip * Math.PI) * 0.08})`,
        }}
      >
        <div
          style={{
            transform: showBack ? 'scaleX(-1)' : 'none',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 22,
          }}
        >
          <div
            style={{
              padding: '8px 24px',
              borderRadius: 999,
              background: showBack ? accent : st.mutedText,
              color: '#FFFFFF',
              fontSize: isPortrait ? 26 : 28,
              fontWeight: 800,
            }}
          >
            {showBack ? backTag : frontTag}
          </div>
          <div style={{ fontFamily: st.displayFont, fontSize: isPortrait ? 44 : 58, fontWeight: 900, lineHeight: 1.35 }}>
            {showBack ? backTitle : frontTitle}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
