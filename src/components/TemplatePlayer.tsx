'use client';

import { useMemo, useState } from 'react';
import { Player } from '@remotion/player';
import { TEMPLATE_REGISTRY } from '@/remotion/registry';
import { STYLES, type StyleId } from '@/remotion/styles/tokens';
import type { TemplateEntry } from '@/lib/catalog';
import { CopyButton } from './CopyButton';
import { Code2, Sparkles, Monitor, Smartphone } from 'lucide-react';

const STYLE_OPTIONS = Object.values(STYLES);

export function TemplatePlayer({ template }: { template: TemplateEntry }) {
  const Comp = TEMPLATE_REGISTRY[template.componentKey];
  const [styleId, setStyleId] = useState<StyleId>(template.defaultStyle);
  const [orientation, setOrientation] = useState<'16:9' | '9:16'>('16:9');
  const [customAccent, setCustomAccent] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'code' | 'prompt'>('code');
  const [copyValues, setCopyValues] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    for (const field of template.editableFields) {
      const val = template.defaultProps[field.key];
      initial[field.key] = typeof val === 'string' ? val : '';
    }
    return initial;
  });

  const inputProps = useMemo(
    () => ({
      ...template.defaultProps,
      ...copyValues,
      styleId,
      bgId: template.defaultBg,
      orientation,
      customAccent: customAccent || undefined,
    }),
    [template, copyValues, styleId, orientation, customAccent]
  );

  const dims = orientation === '16:9' ? { width: 1920, height: 1080 } : { width: 1080, height: 1920 };

  if (!Comp) {
    return (
      <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-6 text-sm text-amber-200">
        Component preview unavailable for {template.componentKey}.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Live Player Frame */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-950 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-zinc-900/70 px-4 py-2.5">
          <div className="flex items-center gap-2 text-xs text-zinc-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span>Live @remotion/player Preview</span>
            <span className="text-zinc-600">·</span>
            <span>
              {dims.width}×{dims.height} @ {template.fps}fps
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setOrientation('16:9')}
              className={`inline-flex items-center gap-1 rounded px-2.5 py-1 text-xs font-medium transition ${
                orientation === '16:9' ? 'bg-violet-600 text-white' : 'bg-white/5 text-zinc-400 hover:text-white'
              }`}
            >
              <Monitor className="h-3.5 w-3.5" /> 16:9
            </button>
            <button
              type="button"
              onClick={() => setOrientation('9:16')}
              className={`inline-flex items-center gap-1 rounded px-2.5 py-1 text-xs font-medium transition ${
                orientation === '9:16' ? 'bg-violet-600 text-white' : 'bg-white/5 text-zinc-400 hover:text-white'
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" /> 9:16
            </button>
          </div>
        </div>

        <div className="flex items-center justify-center bg-[#0D0D10] p-4 sm:p-6">
          <div
            className={`overflow-hidden rounded-xl border border-white/10 shadow-xl ${
              orientation === '16:9' ? 'w-full max-w-4xl aspect-video' : 'w-full max-w-[300px] aspect-[9/16]'
            }`}
          >
            <Player
              component={Comp}
              inputProps={inputProps}
              durationInFrames={template.durationInFrames}
              fps={template.fps}
              compositionWidth={dims.width}
              compositionHeight={dims.height}
              controls
              loop
              autoPlay
              style={{ width: '100%', height: '100%' }}
            />
          </div>
        </div>

        {/* Live Customization Bar */}
        <div className="border-t border-white/10 bg-zinc-900/40 p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-zinc-400 mr-1">Theme:</span>
            {STYLE_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setStyleId(opt.id);
                  setCustomAccent('');
                }}
                className={`rounded-full px-3 py-1 text-xs font-medium transition border ${
                  styleId === opt.id
                    ? 'border-violet-400 bg-violet-600/25 text-violet-100'
                    : 'border-white/10 bg-white/5 text-zinc-400 hover:text-white'
                }`}
              >
                {opt.name}
              </button>
            ))}

            <label className="ml-auto flex items-center gap-2 text-xs text-zinc-400">
              <span>Accent</span>
              <input
                type="color"
                value={customAccent || STYLES[styleId].accent}
                onChange={(e) => setCustomAccent(e.target.value)}
                className="h-6 w-8 cursor-pointer rounded border border-white/20 bg-transparent"
              />
            </label>
          </div>

          {template.editableFields.length > 0 && (
            <div className="grid gap-3 sm:grid-cols-2">
              {template.editableFields.map((field) => (
                <label key={field.key} className="block">
                  <span className="mb-1 block text-xs font-medium text-zinc-400">{field.label}</span>
                  <input
                    type="text"
                    value={copyValues[field.key] ?? ''}
                    onChange={(e) => setCopyValues((prev) => ({ ...prev, [field.key]: e.target.value }))}
                    className="w-full rounded-lg border border-white/10 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 outline-none focus:border-violet-500"
                  />
                </label>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Code / Agent Prompt Tabs */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-950">
        <div className="flex items-center justify-between border-b border-white/10 bg-zinc-900/70 px-4 py-2.5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('code')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition ${
                activeTab === 'code' ? 'bg-white/10 text-white' : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Code2 className="h-3.5 w-3.5" /> Remotion Code
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('prompt')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition ${
                activeTab === 'prompt' ? 'bg-white/10 text-white' : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" /> AI Agent Prompt
            </button>
          </div>
          <CopyButton
            text={activeTab === 'code' ? template.codeSnippet : template.agentPrompt}
            label={activeTab === 'code' ? 'Copy TSX' : 'Copy Prompt'}
          />
        </div>

        <pre className="overflow-x-auto p-4 text-xs sm:text-sm font-mono leading-relaxed text-zinc-200">
          <code>{activeTab === 'code' ? template.codeSnippet : template.agentPrompt}</code>
        </pre>
      </div>
    </div>
  );
}
