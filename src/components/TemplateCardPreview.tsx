'use client';

import { Thumbnail } from '@remotion/player';
import { TEMPLATE_REGISTRY } from '@/remotion/registry';
import type { TemplateEntry } from '@/lib/catalog';

export function TemplateCardPreview({ template }: { template: TemplateEntry }) {
  const Comp = TEMPLATE_REGISTRY[template.componentKey];
  if (!Comp) {
    return (
      <div className="flex aspect-video items-center justify-center rounded-lg bg-zinc-900 text-xs text-zinc-500">
        {template.sourceId}
      </div>
    );
  }

  return (
    <div className="relative aspect-video overflow-hidden rounded-lg border border-white/10 bg-zinc-950">
      <Thumbnail
        component={Comp}
        inputProps={{
          ...template.defaultProps,
          styleId: template.defaultStyle,
          bgId: template.defaultBg,
          orientation: '16:9',
        }}
        compositionWidth={1920}
        compositionHeight={1080}
        frameToDisplay={Math.min(template.durationInFrames - 1, Math.round(template.durationInFrames * 0.62))}
        durationInFrames={template.durationInFrames}
        fps={template.fps}
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
}
