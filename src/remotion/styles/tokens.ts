export type StyleId = 'wireframe' | 'id1_yang' | 'id2_college' | 'id4_ip_gold' | 'ai_cobalt';
export type FontRole = 'body' | 'display' | 'expression' | 'handwriting' | 'code';

export const FONT_FACE_SPECS: readonly [family: string, file: string, weight: number, role: FontRole][] = [] as const;

export const FONT_ROLES: Record<FontRole, string> = {
  body: 'Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  display: '"Space Grotesk", Inter, system-ui, -apple-system, sans-serif',
  expression: 'Georgia, "Times New Roman", serif',
  handwriting: '"Caveat", "Comic Sans MS", cursive',
  code: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
};

export interface StyleToken {
  id: StyleId;
  name: string;
  desc: string;
  tags: string[];
  canvasBg: string;
  canvasText?: string;
  surfaceBg: string;
  surfaceText: string;
  accent: string;
  accentText: string;
  mutedText: string;
  borderColor: string;
  shadow: string;
  displayFont: string;
  titleFont?: string;
  bodyFont: string;
  codeFont: string;
  handwritingFont: string;
  isWireframe: boolean;
}

export const STYLES: Record<StyleId, StyleToken> = {
  wireframe: {
    id: 'wireframe',
    name: 'Neutral Wireframe',
    desc: 'Monochrome geometric skeleton for verifying motion curves, layout balance, and timing cadence before applying brand colors.',
    tags: ['wireframe', 'timing', 'neutral'],
    canvasBg: '#F4F4F6',
    surfaceBg: '#27272A',
    surfaceText: '#FAFAFA',
    accent: '#A1A1AA',
    accentText: '#18181B',
    mutedText: '#71717A',
    borderColor: '#D4D4D8',
    shadow: 'none',
    displayFont: FONT_ROLES.display,
    bodyFont: FONT_ROLES.body,
    codeFont: FONT_ROLES.code,
    handwritingFont: FONT_ROLES.handwriting,
    isWireframe: true,
  },
  id1_yang: {
    id: 'id1_yang',
    name: 'Studio Violet',
    desc: 'Clean ivory-and-ink editorial theme with electric violet accents. Built for explainers, AI news breakdowns, and SaaS demos.',
    tags: ['editorial', 'violet', 'explainer'],
    canvasBg: '#FAF8F5',
    canvasText: '#0F0E12',
    surfaceBg: '#111015',
    surfaceText: '#FAF8F5',
    accent: '#7C3AED',
    accentText: '#FFFFFF',
    mutedText: '#57534E',
    borderColor: '#E4DFD7',
    shadow: '0 24px 60px rgba(17, 16, 21, 0.14)',
    displayFont: FONT_ROLES.display,
    titleFont: FONT_ROLES.display,
    bodyFont: FONT_ROLES.body,
    codeFont: FONT_ROLES.code,
    handwritingFont: FONT_ROLES.handwriting,
    isWireframe: false,
  },
  id2_college: {
    id: 'id2_college',
    name: 'Creator Mint',
    desc: 'Fresh tutorial theme pairing crisp light cards with emerald highlights. High contrast for step-by-step coding and workflow guides.',
    tags: ['tutorial', 'emerald', 'clean'],
    canvasBg: '#F5F7FA',
    canvasText: '#0F172A',
    surfaceBg: '#0F172A',
    surfaceText: '#F8FAFC',
    accent: '#10B981',
    accentText: '#052E16',
    mutedText: '#475569',
    borderColor: '#CBD5E1',
    shadow: '0 20px 50px rgba(15, 23, 42, 0.12)',
    displayFont: FONT_ROLES.display,
    titleFont: FONT_ROLES.display,
    bodyFont: FONT_ROLES.body,
    codeFont: FONT_ROLES.code,
    handwritingFont: FONT_ROLES.handwriting,
    isWireframe: false,
  },
  id4_ip_gold: {
    id: 'id4_ip_gold',
    name: 'Obsidian Gold',
    desc: 'High-contrast dark studio palette with warm amber-gold highlights for founder stories, opinions, and quote cards.',
    tags: ['dark', 'gold', 'opinion'],
    canvasBg: '#121215',
    canvasText: '#FAF8F5',
    surfaceBg: '#1C1B20',
    surfaceText: '#FAF8F5',
    accent: '#F59E0B',
    accentText: '#18181B',
    mutedText: '#A1A1AA',
    borderColor: '#3F3F46',
    shadow: '0 24px 60px rgba(0, 0, 0, 0.45)',
    displayFont: FONT_ROLES.display,
    titleFont: FONT_ROLES.display,
    bodyFont: FONT_ROLES.body,
    codeFont: FONT_ROLES.code,
    handwritingFont: FONT_ROLES.handwriting,
    isWireframe: false,
  },
  ai_cobalt: {
    id: 'ai_cobalt',
    name: 'AI Cobalt',
    desc: 'Sharp technical blueprint palette with vivid cobalt blue accents for developer docs, benchmarks, and product walkthroughs.',
    tags: ['tech', 'cobalt', 'dev'],
    canvasBg: '#F4F7FC',
    canvasText: '#0B1220',
    surfaceBg: '#0B1220',
    surfaceText: '#F1F5F9',
    accent: '#2563EB',
    accentText: '#FFFFFF',
    mutedText: '#475569',
    borderColor: '#CBD5E1',
    shadow: '0 22px 54px rgba(11, 18, 32, 0.14)',
    displayFont: FONT_ROLES.display,
    titleFont: FONT_ROLES.display,
    bodyFont: FONT_ROLES.body,
    codeFont: FONT_ROLES.code,
    handwritingFont: FONT_ROLES.handwriting,
    isWireframe: false,
  },
};
