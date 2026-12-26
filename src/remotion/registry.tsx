'use client';

import type React from 'react';
import { H01ZoomPushTemplate } from './templates/H01ZoomPush';
import { H02ShrinkToCornerTemplate } from './templates/H02ShrinkToCorner';
import { H03WipeCurtainTemplate } from './templates/H03WipeCurtain';
import { H04SlideSwapTemplate } from './templates/H04SlideSwap';
import { H05CardToFullTemplate } from './templates/H05CardToFull';
import { H06BlurRevealTemplate } from './templates/H06BlurReveal';
import { H07SplitRevealTemplate } from './templates/H07SplitReveal';
import { H08CardFlip3DTemplate } from './templates/H08CardFlip3D';
import { H09TimelineStepTemplate } from './templates/H09TimelineStep';
import { H10WindowDockTemplate } from './templates/H10WindowDock';
import { H11ApertureIrisTemplate } from './templates/H11ApertureIris';
import { H12FolderOpenTemplate } from './templates/H12FolderOpen';
import { H13GlitchSnapTemplate } from './templates/H13GlitchSnap';
import { H14DiagonalSlashTemplate } from './templates/H14DiagonalSlash';
import { H15StackPeelTemplate } from './templates/H15StackPeel';
import { H16CrossFadeZoomTemplate } from './templates/H16CrossFadeZoom';
import { H17HighlightExpandTemplate } from './templates/H17HighlightExpand';
import { H18SplitScreenDockTemplate } from './templates/H18SplitScreenDock';
import { Sub01PopHighlightTemplate } from './templates/Sub01PopHighlight';
import { Sub02KineticCaptionTemplate } from './templates/Sub02KineticCaption';
import { Sub03SplitSpeakerTemplate } from './templates/Sub03SplitSpeaker';
import { Sub04QuoteGoldTemplate } from './templates/Sub04QuoteGold';
import { Sub05BulletTickerTemplate } from './templates/Sub05BulletTicker';
import { Sub06KaraokeWordTemplate } from './templates/Sub06KaraokeWord';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const TEMPLATE_REGISTRY: Record<string, React.ComponentType<any>> = {
  H01ZoomPushTemplate,
  H02ShrinkToCornerTemplate,
  H03WipeCurtainTemplate,
  H04SlideSwapTemplate,
  H05CardToFullTemplate,
  H06BlurRevealTemplate,
  H07SplitRevealTemplate,
  H08CardFlip3DTemplate,
  H09TimelineStepTemplate,
  H10WindowDockTemplate,
  H11ApertureIrisTemplate,
  H12FolderOpenTemplate,
  H13GlitchSnapTemplate,
  H14DiagonalSlashTemplate,
  H15StackPeelTemplate,
  H16CrossFadeZoomTemplate,
  H17HighlightExpandTemplate,
  H18SplitScreenDockTemplate,
  Sub01PopHighlightTemplate,
  Sub02KineticCaptionTemplate,
  Sub03SplitSpeakerTemplate,
  Sub04QuoteGoldTemplate,
  Sub05BulletTickerTemplate,
  Sub06KaraokeWordTemplate,
};
