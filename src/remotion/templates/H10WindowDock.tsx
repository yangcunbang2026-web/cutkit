import React from 'react';
import { AbsoluteFill } from 'remotion';
import { BackgroundLayer, BgId } from '../backgrounds/BackgroundLayer';
import { StyleId } from '../styles/tokens';
import { mix, p, q, useScene } from './motionKit';

export interface H10WindowDockProps {
  speakerLabel?: string;
  deckTitle?: string;
  deckSub?: string;
  styleId?: StyleId;
  bgId?: BgId;
  orientation?: '16:9' | '9:16';
  customAccent?: string;
}

/** H10: 无剪辑交接 · ID4 专属“全屏口播收拢成左下角小窗 + 背后全幅图卡滑入” */
export const H10WindowDockTemplate: React.FC<H10WindowDockProps> = ({
  speakerLabel = 'Presenter Camera',
  deckTitle = 'Why Most Automated Edits Feel Stiff',
  deckSub = 'Slide takes focus while speaker docks cleanly',
  styleId = 'id4_ip_gold',
  bgId = 'grid',
  orientation = '16:9',
  customAccent,
}) => {
  const { t, st, accent, isPortrait, W, H } = useScene(styleId, customAccent, orientation);
  const dock = q(t, 0.7, 1.55);
  const deckIn = p(t, 0.95, 1.65);

  const fullW = isPortrait ? 920 : 1520;
  const fullH = isPortrait ? 1320 : 820;
  const miniW = isPortrait ? 240 : 320;
  const miniH = isPortrait ? 310 : 230;
  const targetX = isPortrait ? -W / 2 + miniW / 2 + 52 : -W / 2 + miniW / 2 + 76;
  const targetY = isPortrait ? H / 2 - miniH / 2 - 220 : H / 2 - miniH / 2 - 72;

  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
      <BackgroundLayer bgId={bgId} styleId={styleId} />

      {/* 背后接管的全幅图卡 */}
      <div
        style={{
          width: isPortrait ? 920 : 1480,
          height: isPortrait ? 940 : 760,
          borderRadius: 32,
          background: st.isWireframe ? '#E4E4E7' : '#FFFFFF',
          border: `3px solid ${st.borderColor}`,
          boxShadow: st.shadow,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 20,
          padding: 48,
          textAlign: 'center',
          opacity: deckIn,
          transform: `scale(${mix(0.92, 1, deckIn)})`,
        }}
      >
        <div style={{ fontFamily: st.displayFont, fontSize: isPortrait ? 46 : 64, fontWeight: 900, color: st.surfaceBg }}>
          {deckTitle}
        </div>
        <div style={{ fontSize: isPortrait ? 26 : 32, color: accent, fontWeight: 800 }}>
          {deckSub}
        </div>
      </div>

      {/* 从全屏顺滑收拢到左下角的口播小窗 */}
      <div
        style={{
          position: 'absolute',
          width: mix(fullW, miniW, dock),
          height: mix(fullH, miniH, dock),
          borderRadius: mix(24, 22, dock),
          background: st.surfaceBg,
          color: st.surfaceText,
          border: `4px solid ${accent}`,
          boxShadow: st.shadow,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 12,
          transform: `translate(${mix(0, targetX, dock)}px, ${mix(0, targetY, dock)}px)`,
        }}
      >
        <div style={{ fontSize: mix(44, 22, dock), fontWeight: 900 }}>{speakerLabel}</div>
        <div style={{ fontSize: mix(24, 16, dock), color: accent, fontWeight: 700 }}>
          {dock < 0.5 ? 'Full-Frame Hook' : 'PiP Speaker Dock'}
        </div>
      </div>
    </AbsoluteFill>
  );
};
