import React from 'react';
import { AbsoluteFill } from 'remotion';
import { BackgroundLayer, BgId } from '../backgrounds/BackgroundLayer';
import { StyleId } from '../styles/tokens';
import { CapsulePill, mix, p, q, useScene } from './motionKit';

export interface H06BlurRevealProps {
  bgText?: string;
  fgQuote?: string;
  highlight?: string;
  styleId?: StyleId;
  bgId?: BgId;
  orientation?: '16:9' | '9:16';
  customAccent?: string;
}

/** H06: 无剪辑交接 · 背景内容失焦压暗退后，前景黑胶囊/核心金句浮起接管注意力 */
export const H06BlurRevealTemplate: React.FC<H06BlurRevealProps> = ({
  bgText = '底层背景演示 / 上一段复杂细节',
  fgQuote = '记住这一个核心结论就够了',
  highlight = '核心结论',
  styleId = 'id1_yang',
  bgId = 'grid',
  orientation = '16:9',
  customAccent,
}) => {
  const { t, st, accent, isPortrait } = useScene(styleId, customAccent, orientation);
  const blur = q(t, 0.55, 1.25);
  const pill = p(t, 0.95, 1.55);

  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, filter: `blur(${blur * 10}px)`, opacity: mix(1, 0.45, blur), transform: `scale(${mix(1, 1.04, blur)})` }}>
        <BackgroundLayer bgId={bgId} styleId={styleId} />
        <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ width: isPortrait ? 840 : 1260, height: isPortrait ? 720 : 580, borderRadius: 28, border: `3px dashed ${st.borderColor}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 38, fontWeight: 800, color: st.mutedText }}>
            {bgText}
          </div>
        </AbsoluteFill>
      </div>

      <CapsulePill text={fgQuote} highlight={highlight} st={st} accent={accent} fontSize={isPortrait ? 46 : 72} progress={pill} />
    </AbsoluteFill>
  );
};
