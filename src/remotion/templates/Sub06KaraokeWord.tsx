import React from 'react';
import { AbsoluteFill } from 'remotion';
import { BackgroundLayer, BgId } from '../backgrounds/BackgroundLayer';
import { StyleId } from '../styles/tokens';
import { clamp, cueAt, q, springAt, useScene } from './motionKit';

export interface Sub06KaraokeWordProps {
  words?: string[];
  /** 各个词的起始时间，单位为秒。 */
  cues?: number[];
  /** 各个词的结束时间。没有匹配时间戳的文字使用 null。 */
  cueEnds?: (number | null)[];
  /** 最后一个词的结束时间，单位为秒。 */
  endTime?: number;
  styleId?: StyleId;
  bgId?: BgId;
  orientation?: '16:9' | '9:16';
  customAccent?: string;
  captionOverlay?: boolean;
}

export const Sub06KaraokeWordTemplate: React.FC<Sub06KaraokeWordProps> = ({
  words = ['先用', 'AI', '整理笔记，', '再用', '原文', '核对结论。'],
  cues,
  cueEnds,
  endTime,
  styleId = 'id1_yang',
  bgId = 'solid',
  orientation = '16:9',
  customAccent,
  captionOverlay = false,
}) => {
  const { t, st, accent, isPortrait } = useScene(styleId, customAccent, orientation);
  const starts: number[] = [];
  for (let index = 0; index < words.length; index += 1) {
    if (cueEnds && cues && Number.isFinite(cues[index])) {
      starts.push(cues[index]);
      continue;
    }
    const earliest = index === 0 ? 0 : starts[index - 1] + 0.001;
    const fallback = index === 0 ? 0.2 : starts[index - 1] + 0.42;
    starts.push(Math.max(earliest, cueAt(cues, index, fallback)));
  }
  const lastStart = starts[starts.length - 1] ?? 0;
  const end = endTime !== undefined && Number.isFinite(endTime) && endTime > lastStart ? endTime : lastStart + 0.6;
  // Frame quantization can make adjacent word cues share one frame.
  const activeIndex = starts.reduce((active, start, index) => {
    const stop = cueEnds?.[index] ?? starts[index + 1] ?? end;
    return cueEnds?.[index] !== null && t >= start && t < stop ? index : active;
  }, -1);

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      {!captionOverlay && <BackgroundLayer bgId={bgId} styleId={styleId} />}
      {words.length > 0 && (
        <AbsoluteFill style={{
          alignItems: 'center', justifyContent: 'flex-end',
          padding: captionOverlay ? (isPortrait ? '0 8% 272px' : '0 8% 90px') : (isPortrait ? '0 76px 260px' : '0 110px 122px'),
          boxSizing: 'border-box',
        }}>
          <div data-pipeline-caption={captionOverlay || undefined} style={{
            display: 'flex', flexWrap: 'wrap', justifyContent: 'center',
            gap: captionOverlay ? (cueEnds ? '4px 1px' : '4px 6px') : (isPortrait ? '14px 10px' : '16px 14px'),
            padding: captionOverlay ? '10px 26px' : isPortrait ? '18px 24px' : '20px 32px',
            borderRadius: 28, background: st.surfaceBg, color: st.surfaceText,
            boxShadow: st.shadow, width: captionOverlay ? 'fit-content' : undefined, maxWidth: captionOverlay ? '84%' : '100%', boxSizing: 'border-box',
            fontFamily: captionOverlay ? st.bodyFont : st.displayFont, fontWeight: captionOverlay ? 500 : 900, fontSize: captionOverlay ? (isPortrait ? 40 : 52) : (isPortrait ? 52 : 66),
            lineHeight: 1.22,
          }}>
            {words.map((word, index) => {
              const start = starts[index];
              const untimed = cueEnds?.[index] === null;
              const stop = cueEnds?.[index] ?? starts[index + 1] ?? end;
              const active = index === activeIndex;
              const duration = stop - start;
              const rise = active ? clamp(springAt(t, start, start + duration * 0.38), 0, 1.2) : 0;
              const release = active ? 1 - q(t, start + duration * 0.72, stop) : 0;
              return (
                <span key={index} data-word-active={captionOverlay && active || undefined} style={{
                  display: 'inline-block', padding: captionOverlay && cueEnds ? '4px 1px' : '4px 10px',
                  borderRadius: 10, whiteSpace: cueEnds ? 'pre-wrap' : undefined,
                  fontWeight: captionOverlay && active ? 600 : undefined,
                  color: active ? st.accentText : st.surfaceText,
                  background: active ? accent : 'transparent',
                  opacity: untimed || active || t >= stop ? 1 : 0.62,
                  transform: `scale(${active ? 1 + 0.14 * rise * release : 1})`,
                  minWidth: 0, overflowWrap: 'anywhere',
                }}>
                  {word}
                </span>
              );
            })}
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
