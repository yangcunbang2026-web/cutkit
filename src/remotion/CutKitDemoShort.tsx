import React from 'react';
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from 'remotion';
import { H01ZoomPushTemplate } from './templates/H01ZoomPush';
import { H08CardFlip3DTemplate } from './templates/H08CardFlip3D';
import { Sub06KaraokeWordTemplate } from './templates/Sub06KaraokeWord';
import { FONT_ROLES } from './styles/tokens';

const OverlayBadge: React.FC<{ step: string; label: string }> = ({ step, label }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 8], [0, 1], { extrapolateRight: 'clamp' });
  const y = interpolate(frame, [0, 10], [-20, 0], { extrapolateRight: 'clamp' });
  return (
    <div
      style={{
        position: 'absolute',
        top: 110,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        opacity,
        transform: `translateY(${y}px)`,
        zIndex: 20,
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 14,
          padding: '14px 28px',
          borderRadius: 999,
          background: 'rgba(17, 16, 21, 0.92)',
          border: '2px solid rgba(139, 92, 246, 0.65)',
          color: '#FFFFFF',
          fontFamily: FONT_ROLES.display,
          fontSize: 28,
          fontWeight: 700,
          boxShadow: '0 16px 40px rgba(0,0,0,0.35)',
        }}
      >
        <span style={{ color: '#A78BFA' }}>{step}</span>
        <span>{label}</span>
      </div>
    </div>
  );
};

const OutroCard: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 12], [0.92, 1], { extrapolateRight: 'clamp' });
  const opacity = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 50% 25%, #2E1065 0%, #09090B 68%)',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 72,
        textAlign: 'center',
        fontFamily: FONT_ROLES.display,
      }}
    >
      <div style={{ transform: `scale(${scale})`, opacity, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28 }}>
        <div
          style={{
            padding: '12px 26px',
            borderRadius: 999,
            border: '2px solid rgba(16, 185, 129, 0.5)',
            background: 'rgba(16, 185, 129, 0.14)',
            color: '#6EE7B7',
            fontSize: 26,
            fontWeight: 700,
            letterSpacing: 2,
          }}
        >
          100% FREE & OPEN SOURCE
        </div>
        <div style={{ fontSize: 96, fontWeight: 900, color: '#FFFFFF', letterSpacing: -2 }}>CutKit</div>
        <div style={{ fontSize: 42, fontWeight: 600, color: '#E4E4E7', lineHeight: 1.35, maxWidth: 860 }}>
          24 Playable Remotion Templates
          <br />+ 3 Zero-Upload SRT Tools
        </div>
        <div
          style={{
            marginTop: 24,
            padding: '22px 44px',
            borderRadius: 20,
            background: '#7C3AED',
            color: '#FFFFFF',
            fontSize: 38,
            fontWeight: 800,
            boxShadow: '0 24px 60px rgba(124, 58, 237, 0.45)',
          }}
        >
          cutkit-motion.pages.dev
        </div>
        <div style={{ fontSize: 26, color: '#A1A1AA', fontFamily: FONT_ROLES.code }}>
          github.com/yangcunbang2026-web/cutkit
        </div>
      </div>
    </AbsoluteFill>
  );
};

// 1080x1920 @ 30fps, 360 frames = 12.0s vertical showcase Short
export const CutKitDemoShort: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: '#09090B' }}>
    <Sequence from={0} durationInFrames={90}>
      <H01ZoomPushTemplate
        prevTitle="Stop Hand-Cutting"
        nextTitle="Automate with React"
        styleId="id1_yang"
        bgId="solid"
        orientation="9:16"
      />
      <OverlayBadge step="01 / 24" label="Zoom Push Handoff" />
    </Sequence>

    <Sequence from={90} durationInFrames={90}>
      <H08CardFlip3DTemplate
        frontTag="MYTH"
        frontTitle="AI edits need heavy cloud GPUs"
        backTag="REALITY"
        backTitle="Code-driven Remotion runs fast & free"
        styleId="id4_ip_gold"
        bgId="dark_grid"
        orientation="9:16"
      />
      <OverlayBadge step="02 / 24" label="3D Card Flip Verdict" />
    </Sequence>

    <Sequence from={180} durationInFrames={90}>
      <Sub06KaraokeWordTemplate
        words={['Open', 'source', 'templates', 'for', 'automated', 'videos.']}
        cues={[0.15, 0.48, 0.85, 1.32, 1.62, 2.1]}
        endTime={2.75}
        styleId="ai_cobalt"
        bgId="grid"
        orientation="9:16"
      />
      <OverlayBadge step="03 / 24" label="Karaoke Word Sync" />
    </Sequence>

    <Sequence from={270} durationInFrames={90}>
      <OutroCard />
    </Sequence>
  </AbsoluteFill>
);
