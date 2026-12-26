import React from 'react';
import { AbsoluteFill } from 'remotion';
import { BackgroundLayer, BgId } from '../backgrounds/BackgroundLayer';
import { StyleId } from '../styles/tokens';
import { clamp, mix, springAt, useScene } from './motionKit';

export interface Sub05BulletTickerProps {
  chapter?: string;
  stepNum?: string;
  keyword?: string;
  subline?: string;
  styleId?: StyleId;
  bgId?: BgId;
  orientation?: '16:9' | '9:16';
  customAccent?: string;
  captionOverlay?: boolean;
}

/** Sub05: 大学生干货角标+底栏字幕（左上持久章节胶囊 + 底部卡点关键词条，防观众看晕） */
export const Sub05BulletTickerTemplate: React.FC<Sub05BulletTickerProps> = ({
  chapter = '03 · AUTOMATION PLAYBOOK',
  stepNum = 'STEP 2',
  keyword = 'Audio-First Timing',
  subline = 'Generate scene durations directly from SRT cues.',
  styleId = 'id2_college',
  bgId = 'grid',
  orientation = '16:9',
  customAccent,
  captionOverlay = false,
}) => {
  const { t, st, accent, isPortrait } = useScene(styleId, customAccent, orientation);
  const pillIn = springAt(t, 0.05, 0.35);
  const barIn = springAt(t, 0.25, 0.4);
  const ink = st.isWireframe ? '#18181B' : st.surfaceBg;

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      {!captionOverlay && <BackgroundLayer bgId={bgId} styleId={styleId} />}

      {/* 左上角持久章节胶囊 */}
      <div
        style={{
          position: 'absolute',
          top: isPortrait ? 120 : 54,
          left: isPortrait ? 48 : 72,
          display: 'flex',
          alignItems: 'center',
          gap: 12, fontFamily: captionOverlay ? st.bodyFont : undefined,
          padding: '10px 22px',
          borderRadius: 999,
          background: st.surfaceBg,
          color: st.surfaceText,
          border: `2px solid ${accent}`,
          boxShadow: st.shadow,
          opacity: clamp(pillIn * 2),
          transform: `translateX(${mix(-40, 0, clamp(pillIn))}px)`,
        }}
      >
        <span style={{ padding: '4px 12px', borderRadius: 999, background: accent, color: st.accentText, fontSize: 18, fontWeight: captionOverlay ? 500 : 900 }}>
          {stepNum}
        </span>
        <span style={{ fontSize: isPortrait ? 24 : 26, fontWeight: captionOverlay ? 500 : 800 }}>{chapter}</span>
      </div>

      {/* 中间演示安全区 */}
      {!captionOverlay && <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}>
        <div style={{ width: isPortrait ? 860 : 1280, height: isPortrait ? 840 : 560, borderRadius: 28, border: `3px dashed ${st.borderColor}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: ink, opacity: 0.3, fontSize: 34, fontWeight: 800 }}>
          Screen Recording / Demo Stage
        </div>
      </AbsoluteFill>}

      {/* 底部卡点双层字幕条 */}
      <div data-pipeline-caption={captionOverlay || undefined}
        style={{
          overflowWrap: 'anywhere',
          position: 'absolute',
          left: captionOverlay ? '50%' : (isPortrait ? 40 : 100),
          right: captionOverlay ? undefined : (isPortrait ? 40 : 100),
          bottom: captionOverlay ? (isPortrait ? 272 : 90) : (isPortrait ? 220 : 62),
          width: captionOverlay ? 'fit-content' : undefined,
          maxWidth: captionOverlay ? '84%' : undefined,
          boxSizing: 'border-box',
          textAlign: captionOverlay ? 'center' : undefined,
          padding: captionOverlay ? '10px 26px' : isPortrait ? '22px 28px' : '22px 40px',
          borderRadius: 24,
          background: st.surfaceBg,
          color: st.surfaceText,
          borderLeft: `10px solid ${accent}`,
          boxShadow: st.shadow,
          opacity: clamp(barIn * 2),
          transform: `${captionOverlay ? 'translateX(-50%) ' : ''}translateY(${mix(30, 0, clamp(barIn))}px)`,
        }}
      >
        <div style={{ fontFamily: captionOverlay ? st.bodyFont : st.displayFont, fontSize: isPortrait ? 36 : 48, fontWeight: captionOverlay ? 500 : 900 }}>
          {keyword}
        </div>
        {subline && <div style={{ marginTop: 6, fontSize: isPortrait ? 22 : 26, color: accent, fontFamily: captionOverlay ? st.bodyFont : undefined, fontWeight: captionOverlay ? 500 : 700 }}>
          {subline}
        </div>}
      </div>
    </AbsoluteFill>
  );
};
