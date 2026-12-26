import React from 'react';
import { AbsoluteFill } from 'remotion';
import { BackgroundLayer, BgId } from '../backgrounds/BackgroundLayer';
import { StyleId } from '../styles/tokens';
import { clamp, mix, springAt, splitHighlight, useScene } from './motionKit';

export interface Sub01PopHighlightProps {
  lines?: { text: string; hl?: string }[];
  styleId?: StyleId;
  bgId?: BgId;
  orientation?: '16:9' | '9:16';
  customAccent?: string;
  captionOverlay?: boolean;
}

/** Sub01: 口播底栏弹入高亮词字幕（黑底胶囊/白字描边切换，关键词自动点紫放大） */
export const Sub01PopHighlightTemplate: React.FC<Sub01PopHighlightProps> = ({
  lines = [
    { text: 'Automate your video editing pipeline', hl: 'Automate' },
    { text: 'Ship React motion graphics fast', hl: 'React motion' },
  ],
  styleId = 'id1_yang',
  bgId = 'grid',
  orientation = '16:9',
  customAccent,
  captionOverlay = false,
}) => {
  const { t, st, accent, isPortrait } = useScene(styleId, customAccent, orientation);
  const activeIdx = t < 2.2 ? 0 : 1;
  const cur = lines[activeIdx] || lines[0];
  const localT = activeIdx === 0 ? t : t - 2.2;
  const pop = springAt(localT, 0, 0.35);
  const [pre, hl, post] = splitHighlight(cur.text, cur.hl);

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      {!captionOverlay && <BackgroundLayer bgId={bgId} styleId={styleId} />}
      {/* 模拟上方画面占位 */}
      {!captionOverlay && <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', opacity: 0.35 }}>
        <div style={{ width: isPortrait ? 840 : 1280, height: isPortrait ? 900 : 620, borderRadius: 28, border: `3px dashed ${st.borderColor}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 34, fontWeight: 800, color: st.mutedText }}>
          Main Stage / Speaker Safe Zone
        </div>
      </AbsoluteFill>}

      {/* 底部字幕条 */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: captionOverlay ? (isPortrait ? 272 : 90) : (isPortrait ? 280 : 88),
          display: 'flex',
          justifyContent: 'center',
          padding: captionOverlay ? '0 8%' : '0 40px',
          boxSizing: 'border-box',
        }}
      >
        <div data-pipeline-caption={captionOverlay || undefined}
          style={{
            overflowWrap: 'anywhere', width: captionOverlay ? 'fit-content' : undefined, maxWidth: captionOverlay ? '84%' : '100%', boxSizing: 'border-box',
            padding: captionOverlay ? '10px 26px' : isPortrait ? '16px 34px' : '18px 46px',
            borderRadius: 999,
            background: st.surfaceBg,
            color: st.surfaceText,
            border: `2px solid ${st.borderColor}`,
            boxShadow: st.shadow,
            fontFamily: captionOverlay ? st.bodyFont : st.displayFont,
            fontSize: isPortrait ? 42 : 56,
            fontWeight: captionOverlay ? 500 : 900,
            textAlign: 'center',
            opacity: clamp(pop * 3),
            transform: `translateY(${mix(24, 0, clamp(pop))}px) scale(${clamp(pop, 0.85, 1.05)})`,
          }}
        >
          {pre}
          {hl && (
            <span style={{ fontWeight: captionOverlay ? 600 : undefined, color: st.isWireframe ? '#FFFFFF' : accent, textDecoration: st.isWireframe ? 'underline' : 'none', fontSize: '1.08em' }}>
              {hl}
            </span>
          )}
          {post}
        </div>
      </div>
    </AbsoluteFill>
  );
};
