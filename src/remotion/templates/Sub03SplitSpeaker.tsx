import React from 'react';
import { AbsoluteFill } from 'remotion';
import { BackgroundLayer, BgId } from '../backgrounds/BackgroundLayer';
import { StyleId } from '../styles/tokens';
import { clamp, mix, springAt, splitHighlight, useScene } from './motionKit';

export interface Sub03SplitSpeakerProps {
  badge?: string;
  lines?: { text: string; hl?: string }[];
  styleId?: StyleId;
  bgId?: BgId;
  orientation?: '16:9' | '9:16';
  customAccent?: string;
  captionOverlay?: boolean;
}

/** Sub03: ID4 商业IP小窗分屏字幕（左下角人像小窗安全区 + 全幅图卡区 + 底部高对比双行字幕） */
export const Sub03SplitSpeakerTemplate: React.FC<Sub03SplitSpeakerProps> = ({
  badge = 'HOST · AI WORKFLOW',
  lines = [
    { text: 'Bind every motion cue to', hl: 'motion cue' },
    { text: 'real Whisper word timestamps.', hl: 'Whisper word' },
  ],
  styleId = 'id4_ip_gold',
  bgId = 'grid',
  orientation = '16:9',
  customAccent,
  captionOverlay = false,
}) => {
  const { t, st, accent, isPortrait } = useScene(styleId, customAccent, orientation);
  const activeIdx = t < 2.3 ? 0 : 1;
  const cur = lines[activeIdx] || lines[0];
  const localT = activeIdx === 0 ? t : t - 2.3;
  const pop = springAt(localT, 0, 0.35);
  const [pre, hl, post] = splitHighlight(cur.text, cur.hl);
  const ink = st.isWireframe ? '#18181B' : st.surfaceBg;

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      {!captionOverlay && <BackgroundLayer bgId={bgId} styleId={styleId} />}

      {!captionOverlay && <>
      <div
        style={{
          position: 'absolute',
          top: isPortrait ? 180 : 72,
          left: isPortrait ? 64 : 110,
          right: isPortrait ? 64 : 110,
          bottom: isPortrait ? 460 : 210,
          borderRadius: 28,
          border: `3px dashed ${st.borderColor}`,
          background: st.isWireframe ? 'rgba(228,228,231,0.35)' : 'rgba(255,255,255,0.6)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 14,
        }}
      >
        <div
          style={{
            padding: '8px 22px',
            borderRadius: 999,
            background: accent,
            color: st.accentText,
            fontSize: isPortrait ? 24 : 26,
            fontWeight: 800,
          }}
        >
          {badge}
        </div>
        <div style={{ fontSize: isPortrait ? 32 : 42, fontWeight: 900, color: ink, opacity: 0.5 }}>
          Slide Deck / Evidence Stage
        </div>
      </div>

      {/* Speaker PiP占位（ID4 规范） */}
      <div
        style={{
          position: 'absolute',
          left: isPortrait ? 52 : 72,
          bottom: isPortrait ? 340 : 168,
          width: isPortrait ? 210 : 280,
          height: isPortrait ? 270 : 210,
          borderRadius: 24,
          background: st.surfaceBg,
          border: `4px solid ${accent}`,
          boxShadow: st.shadow,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          color: st.surfaceText,
          gap: 8,
        }}
      >
        <div style={{ width: 54, height: 54, borderRadius: '50%', border: `3px solid ${accent}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, fontWeight: 900 }}>
          IP
        </div>
        <div style={{ fontSize: isPortrait ? 20 : 22, fontWeight: 800 }}>Speaker PiP</div>
      </div>

      </>}
      {/* 底部高对比字幕条 */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: captionOverlay ? (isPortrait ? 272 : 90) : (isPortrait ? 190 : 54),
          display: 'flex',
          justifyContent: 'center',
          padding: captionOverlay ? '0 8%' : '0 40px',
          boxSizing: 'border-box',
        }}
      >
        <div data-pipeline-caption={captionOverlay || undefined}
          style={{
            overflowWrap: 'anywhere', width: captionOverlay ? 'fit-content' : undefined, maxWidth: captionOverlay ? '84%' : '100%', boxSizing: 'border-box',
            padding: captionOverlay ? '10px 26px' : isPortrait ? '16px 30px' : '16px 44px',
            borderRadius: 20,
            background: st.surfaceBg,
            color: st.surfaceText,
            border: `2px solid ${st.borderColor}`,
            boxShadow: st.shadow,
            fontFamily: captionOverlay ? st.bodyFont : st.displayFont,
            fontSize: isPortrait ? 38 : 52,
            fontWeight: captionOverlay ? 500 : 900,
            textAlign: 'center',
            opacity: clamp(pop * 3),
            transform: `translateY(${mix(20, 0, clamp(pop))}px)`,
          }}
        >
          {pre}
          {hl && (
            <span style={{ fontWeight: captionOverlay ? 600 : undefined, color: st.isWireframe ? '#FFFFFF' : accent, background: st.isWireframe ? 'transparent' : 'rgba(255,255,255,0.08)', padding: '2px 8px', borderRadius: 8 }}>
              {hl}
            </span>
          )}
          {post}
        </div>
      </div>
    </AbsoluteFill>
  );
};
