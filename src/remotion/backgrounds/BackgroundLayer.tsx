import React from 'react';
import { AbsoluteFill } from 'remotion';
import { STYLES, StyleId } from '../styles/tokens';

export type BgId = 'solid' | 'grid' | 'warm_gradient' | 'torn_purple' | 'cream_aura' | 'dark_grid';

export const BackgroundLayer: React.FC<{ bgId: BgId; styleId: StyleId }> = ({ bgId, styleId }) => {
  const st = STYLES[styleId];
  if (bgId === 'cream_aura') {
    return <AbsoluteFill style={{background: st.isWireframe ? st.canvasBg : [
      'radial-gradient(ellipse 68% 78% at 10% 8%, #FDE8D7, transparent 98%)',
      'radial-gradient(ellipse 65% 74% at 94% 94%, #EAE2FB, transparent 96%)',
      '#FFF8EC',
    ].join(', ')}} />;
  }
  if (bgId === 'dark_grid' && !st.isWireframe) {
    const grid = 'rgba(255,255,255,0.06) 1px, transparent 1px';
    return <AbsoluteFill style={{
      backgroundColor: '#0E1014',
      backgroundImage: `radial-gradient(ellipse 58% 68% at 50% 0%, rgba(255,244,222,.10), transparent),
        linear-gradient(to right, ${grid}), linear-gradient(to bottom, ${grid})`,
      backgroundSize: '100% 100%, 48px 48px, 48px 48px',
    }} />;
  }
  if (bgId === 'grid' || bgId === 'dark_grid') {
    return (
      <AbsoluteFill
        style={{
          backgroundColor: st.canvasBg,
          backgroundImage: `linear-gradient(to right, ${st.borderColor}33 1px, transparent 1px), linear-gradient(to bottom, ${st.borderColor}33 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
        }}
      />
    );
  }
  if (bgId === 'warm_gradient') {
    return (
      <AbsoluteFill
        style={{
          background: 'radial-gradient(circle at 75% 25%, #5C2816 0%, #1C0D08 65%, #0E0906 100%)',
        }}
      />
    );
  }
  if (bgId === 'torn_purple') {
    return (
      <AbsoluteFill style={{ backgroundColor: '#FAF8F5', overflow: 'hidden' }}>
        <div
          style={{
            position: 'absolute',
            left: -120,
            right: -120,
            bottom: -140,
            height: '52%',
            backgroundColor: '#E5DAFA',
            transform: 'rotate(-7deg)',
          }}
        />
      </AbsoluteFill>
    );
  }
  return <AbsoluteFill style={{ backgroundColor: st.canvasBg }} />;
};
