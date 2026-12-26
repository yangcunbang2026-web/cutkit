import React from 'react';
import { AbsoluteFill } from 'remotion';
import { BackgroundLayer, BgId } from '../backgrounds/BackgroundLayer';
import { StyleId } from '../styles/tokens';
import { q, p, mix, useScene } from './motionKit';

export interface H12FolderOpenProps {
  prevTitle?: string;
  nextTitle?: string;
  styleId?: StyleId;
  bgId?: BgId;
  orientation?: '16:9' | '9:16';
  customAccent?: string;
}

export const H12FolderOpenTemplate: React.FC<H12FolderOpenProps> = ({
  prevTitle = '商业 IP 选题资料包',
  nextTitle = '从客户问题提炼选题',
  styleId = 'id1_yang',
  bgId = 'solid',
  orientation = '16:9',
  customAccent,
}) => {
  const { t, st, accent, isPortrait, W, H } = useScene(styleId, customAccent, orientation);
  const unfold = q(t, 0.55, 1.08);
  const expand = q(t, 0.94, 1.75);
  const titleIn = p(t, 0.78, 1.38);
  const width = mix(isPortrait ? 650 : 820, W, expand);
  const height = mix(isPortrait ? 410 : 440, H, expand);
  const titleStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxSizing: 'border-box',
    padding: isPortrait ? 64 : 96,
    textAlign: 'center',
    overflowWrap: 'anywhere',
    fontFamily: st.displayFont,
    fontSize: isPortrait ? 64 : 84,
    fontWeight: 900,
  };

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <BackgroundLayer bgId={bgId} styleId={styleId} />
      <div style={{
        position: 'absolute', left: '50%', top: '50%', width, height,
        transform: 'translate(-50%, -50%)', perspective: 1400,
      }}>
        {expand < 1 && (
          <div style={{
            position: 'absolute', left: '6%', top: -36, width: '32%', height: 48,
            borderRadius: '18px 18px 0 0', background: accent, opacity: 1 - expand,
          }} />
        )}
        <AbsoluteFill style={{
          ...titleStyle, background: st.surfaceBg, color: st.surfaceText,
          borderRadius: mix(24, 0, expand), boxShadow: st.shadow,
          overflow: 'hidden', fontSize: isPortrait ? 52 : 68,
        }}>
          <span style={{ opacity: titleIn }}>{nextTitle}</span>
        </AbsoluteFill>
        {unfold < 1 && (
          <AbsoluteFill style={{
            ...titleStyle, background: accent, color: st.accentText,
            borderRadius: 24, transformOrigin: '50% 100%', backfaceVisibility: 'hidden',
            transform: `rotateX(${mix(0, -100, unfold)}deg)`, fontSize: isPortrait ? 40 : 54,
          }}>
            {prevTitle}
          </AbsoluteFill>
        )}
      </div>
    </AbsoluteFill>
  );
};
