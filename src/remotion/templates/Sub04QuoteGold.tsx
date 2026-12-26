import React from 'react';
import { AbsoluteFill } from 'remotion';
import { BackgroundLayer, BgId } from '../backgrounds/BackgroundLayer';
import { StyleId } from '../styles/tokens';
import { clamp, mix, p, springAt, splitHighlight, useScene } from './motionKit';

export interface Sub04QuoteGoldProps {
  quote?: string;
  highlight?: string;
  speaker?: string;
  role?: string;
  styleId?: StyleId;
  bgId?: BgId;
  orientation?: '16:9' | '9:16';
  customAccent?: string;
  captionOverlay?: boolean;
}

/** Sub04: 金句定格字幕卡（大引号 + 居中金句逐词高亮 + 说话人角标，适合商业IP强判断收尾） */
export const Sub04QuoteGoldTemplate: React.FC<Sub04QuoteGoldProps> = ({
  quote = 'Great automation edits rhythm, not just pixels.',
  highlight = 'edits rhythm',
  speaker = 'CutKit Studio',
  role = 'Editorial Motion Spec',
  styleId = 'id4_ip_gold',
  bgId = 'solid',
  orientation = '16:9',
  customAccent,
  captionOverlay = false,
}) => {
  const { t, st, accent, isPortrait } = useScene(styleId, customAccent, orientation);
  const cardIn = springAt(t, 0.1, 0.45);
  const hlIn = p(t, 0.85, 1.35);
  const metaIn = p(t, 1.2, 1.7);
  const [pre, hl, post] = splitHighlight(quote, highlight);

  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: captionOverlay ? 'flex-end' : 'center', overflow: 'hidden', padding: captionOverlay ? (isPortrait ? '0 8% 272px' : '0 8% 90px') : (isPortrait ? 48 : 100), boxSizing:'border-box' }}>
      {!captionOverlay && <BackgroundLayer bgId={bgId} styleId={styleId} />}
      <div data-pipeline-caption={captionOverlay || undefined}
        style={{
          maxWidth: captionOverlay ? '84%' : '100%', boxSizing: captionOverlay ? 'border-box' : undefined, overflowWrap: 'anywhere',
          width: captionOverlay ? 'fit-content' : (isPortrait ? 920 : 1380),
          padding: captionOverlay ? '10px 26px' : (isPortrait ? '64px 48px' : '72px 84px'),
          borderRadius: 36,
          background: st.surfaceBg,
          color: st.surfaceText,
          border: `3px solid ${accent}`,
          boxShadow: st.shadow,
          position: 'relative',
          opacity: clamp(cardIn * 2),
          transform: `translateY(${mix(40, 0, clamp(cardIn))}px) scale(${clamp(cardIn, 0.92, 1)})`,
        }}
      >
        {!captionOverlay && <div
          style={{
            position: 'absolute',
            top: isPortrait ? 14 : 18,
            left: isPortrait ? 32 : 48,
            fontSize: isPortrait ? 96 : 120,
            lineHeight: 1,
            fontWeight: 900,
            color: accent,
            opacity: 0.45,
          }}
        >
          “
        </div>}

        <div
          style={{
            fontFamily: captionOverlay ? st.bodyFont : st.displayFont,
            fontSize: captionOverlay ? (isPortrait ? 40 : 48) : (isPortrait ? 46 : 60),
            fontWeight: captionOverlay ? 500 : 900,
            lineHeight: 1.45,
            marginTop: captionOverlay ? 0 : 24,
            textAlign: captionOverlay ? 'center' : undefined,
          }}
        >
          {pre}
          {hl && (
            <span
              style={{
                fontWeight: captionOverlay ? 600 : undefined, display: captionOverlay ? 'inline' : 'inline-block',
                padding: '2px 14px',
                margin: '0 4px',
                borderRadius: 12,
                background: mix(0, 1, hlIn) > 0.1 ? accent : 'transparent',
                color: mix(0, 1, hlIn) > 0.1 ? st.accentText : st.surfaceText,
                transform: `scale(${mix(0.95, 1.03, hlIn)})`,
              }}
            >
              {hl}
            </span>
          )}
          {post}
        </div>

        {(!captionOverlay || speaker || role) && <div
          style={{
            marginTop: captionOverlay ? 6 : 40, fontFamily: captionOverlay ? st.bodyFont : undefined, fontWeight: captionOverlay ? 500 : undefined,
            paddingTop: captionOverlay ? 6 : 24,
            borderTop: `2px solid ${st.borderColor}`,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            opacity: metaIn,
            transform: `translateY(${mix(16, 0, metaIn)}px)`,
          }}
        >
          <div style={{ fontSize: isPortrait ? 28 : 32, fontWeight: captionOverlay ? 500 : 800, color: accent }}>{speaker}</div>
          <div style={{ fontSize: isPortrait ? 22 : 24, color: st.surfaceText, opacity: 0.7 }}>{role}</div>
        </div>}
      </div>
    </AbsoluteFill>
  );
};
