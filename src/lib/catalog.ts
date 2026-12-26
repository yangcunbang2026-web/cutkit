import templatesRaw from '@/data/templates.generated.json';
import promptsRaw from '@/data/prompts.generated.json';
import workflowsRaw from '@/data/workflows.generated.json';
import metaRaw from '@/data/meta.generated.json';

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'https://cutkit-motion.pages.dev';
export const SITE_NAME = 'CutKit';

export interface EditableField {
  key: string;
  label: string;
}

export interface TemplateEntry {
  sourceId: string;
  slug: string;
  componentKey: string;
  title: string;
  category: string;
  actionType: string;
  targetKeyword: string;
  publishStatus: 'published' | 'draft';
  license: string;
  fps: number;
  durationInFrames: number;
  defaultStyle: 'wireframe' | 'id1_yang' | 'id2_college' | 'id4_ip_gold' | 'ai_cobalt';
  defaultBg: 'solid' | 'grid' | 'warm_gradient' | 'torn_purple' | 'cream_aura' | 'dark_grid';
  summary: string;
  seoDescription: string;
  useCases: string[];
  timingNotes: string;
  defaultProps: Record<string, unknown>;
  editableFields: EditableField[];
  relatedSlugs: string[];
  verifiedInLocalLibrary: boolean;
  codeSnippet: string;
  agentPrompt: string;
}

export interface PromptEntry {
  id: string;
  slug: string;
  name: string;
  pack: string;
  category: string;
  prompt: string;
  spec: string[];
  license: string;
  targetKeyword: string;
  publishStatus: 'published' | 'draft';
}

export interface WorkflowStep {
  title: string;
  action: string;
  output: string;
}

export interface WorkflowEntry {
  slug: string;
  title: string;
  eyebrow: string;
  targetKeyword: string;
  readingTime: string;
  difficulty: string;
  summary: string;
  seoDescription: string;
  steps: WorkflowStep[];
  sampleConfig: string;
  relatedTemplates: string[];
}

export const allTemplates = templatesRaw as TemplateEntry[];
export const publishedTemplates = allTemplates.filter((t) => t.publishStatus === 'published');
export const allPrompts = promptsRaw as PromptEntry[];
export const publishedPrompts = allPrompts.filter((p) => p.publishStatus === 'published');
export const workflows = workflowsRaw as WorkflowEntry[];
export const catalogMeta = metaRaw;

export function getTemplateBySlug(slug: string): TemplateEntry | undefined {
  return publishedTemplates.find((t) => t.slug === slug);
}

export function getPromptBySlug(slug: string): PromptEntry | undefined {
  return publishedPrompts.find((p) => p.slug === slug);
}

export function getWorkflowBySlug(slug: string): WorkflowEntry | undefined {
  return workflows.find((w) => w.slug === slug);
}
