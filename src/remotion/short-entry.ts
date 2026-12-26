import React from 'react';
import { Composition, registerRoot } from 'remotion';
import { CutKitDemoShort } from './CutKitDemoShort';

const RemotionRoot: React.FC = () =>
  React.createElement(Composition, {
    id: 'CutKitDemoShort',
    component: CutKitDemoShort,
    durationInFrames: 360,
    fps: 30,
    width: 1080,
    height: 1920,
  });

registerRoot(RemotionRoot);
