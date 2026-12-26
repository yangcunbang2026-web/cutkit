import React from 'react';
import { AbsoluteFill } from 'remotion';
import { BackgroundLayer, BgId } from '../backgrounds/BackgroundLayer';
import { StyleId } from '../styles/tokens';
import { clamp, p, useScene } from './motionKit';

export interface Sub02KineticCaptionProps {
  words?: string[];
  highlightIdx?: number;
  styleId?: StyleId;
  bgId?: BgId;
  orientation?: '16:9' | '9:16';
  customAccent?: string;
  captionOverlay?: boolean;
}

/** Sub02: 节奏分段逐词亮起字幕（当前讲到的词亮紫放大，适合高密度口播卡点） */
export const Sub02KineticCaptionTemplate: React.FC<Sub02KineticCaptionProps> = ({
  words = ['先看', '白膜', '再套', 'ID1 皮肤', '直接出片'],
  highlightIdx = 3,
  styleId = 'id1_yang',
  bgId = 'solid',
  orientation = '16:9',
  customAccent,
  captionOverlay = false,
}) => {
  const { t, st, accent, isPortrait } = useScene(styleId, customAccent, orientation);
  const ink = st.isWireframe ? '#18181B' : '#0F0E12';

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      {!captionOverlay && <BackgroundLayer bgId={bgId} styleId={styleId} />}
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: captionOverlay ? 'flex-end' : 'center', padding: captionOverlay ? (isPortrait ? '0 8% 272px' : '0 8% 90px') : '0 60px', boxSizing: 'border-box' }}>
        <div data-pipeline-caption={captionOverlay || undefined} style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: captionOverlay ? 5 : (isPortrait ? 16 : 22), width: captionOverlay ? 'fit-content' : undefined, maxWidth: captionOverlay ? '84%' : '100%', background:captionOverlay ? st.surfaceBg : undefined, padding:captionOverlay ? '10px 26px' : undefined, borderRadius:20, boxSizing:'border-box' }}>
          {words.map((w, i) => {
            const spacing = captionOverlay ? Math.min(.45, 1.5 / words.length) : .45;
            const at = 0.2 + i * spacing;
            const on = p(t, at, at + 0.25);
            const isActive = t >= at && (i === words.length - 1 || t < at + spacing);
            const isHi = i === highlightIdx;

            return (
              <span
                key={i}
                style={{
                  padding: captionOverlay ? '4px 6px' : (isPortrait ? '10px 22px' : '12px 28px'),
                  maxWidth:'100%', overflowWrap:'anywhere',
                  borderRadius: 18,
                  background: isActive || isHi ? st.surfaceBg : 'transparent',
                  color: isActive || isHi ? (isHi && !st.isWireframe ? accent : st.surfaceText) : (captionOverlay ? st.surfaceText : ink),
                  border: isActive ? `2px solid ${accent}` : '2px solid transparent',
                  fontFamily: captionOverlay ? st.bodyFont : st.displayFont,
                  fontSize: captionOverlay ? (isPortrait ? 40 : 52) : (isPortrait ? 56 : 82),
                  fontWeight: captionOverlay ? (isHi ? 600 : 500) : 900,
                  opacity: clamp(on * 2.5 + (captionOverlay ? .65 : .2)),
                  transform: `scale(${isActive ? 1.08 : 1})`,
                }}
              >
                {w}
              </span>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
