import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'public', 'downloads');
const STAGE_DIR = path.join(ROOT, '.tmp-starter-pack');

const templates = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'data', 'templates.generated.json'), 'utf8'));
const published = templates.filter((t) => t.publishStatus === 'published');

fs.rmSync(STAGE_DIR, { recursive: true, force: true });
fs.mkdirSync(path.join(STAGE_DIR, 'src', 'templates'), { recursive: true });
fs.mkdirSync(path.join(STAGE_DIR, 'src', 'styles'), { recursive: true });
fs.mkdirSync(path.join(STAGE_DIR, 'src', 'backgrounds'), { recursive: true });
fs.mkdirSync(OUT_DIR, { recursive: true });

// Copy ONLY clean, original support files + published Cohort 1 template TSX files
fs.copyFileSync(
  path.join(ROOT, 'src', 'remotion', 'styles', 'tokens.ts'),
  path.join(STAGE_DIR, 'src', 'styles', 'tokens.ts')
);
fs.copyFileSync(
  path.join(ROOT, 'src', 'remotion', 'backgrounds', 'BackgroundLayer.tsx'),
  path.join(STAGE_DIR, 'src', 'backgrounds', 'BackgroundLayer.tsx')
);
fs.copyFileSync(
  path.join(ROOT, 'src', 'remotion', 'templates', 'motionKit.tsx'),
  path.join(STAGE_DIR, 'src', 'templates', 'motionKit.tsx')
);

const copied = [];
for (const tpl of published) {
  const fileName = `${tpl.componentKey.replace(/Template$/, '')}.tsx`;
  const srcPath = path.join(ROOT, 'src', 'remotion', 'templates', fileName);
  if (fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, path.join(STAGE_DIR, 'src', 'templates', fileName));
    copied.push({ id: tpl.sourceId, title: tpl.title, file: `src/templates/${fileName}`, url: `https://cutkit-motion.pages.dev/templates/${tpl.slug}/` });
  }
}

const readme = `# CutKit Remotion Starter Pack (${copied.length} Original Templates)

Live interactive previews & bilingual tools: https://cutkit-motion.pages.dev/

## Included Components
${copied.map((c) => `- **${c.id}** — ${c.title} (\`${c.file}\`) · [Preview](${c.url})`).join('\n')}

## Quick Usage
1. Copy \`src/styles/tokens.ts\`, \`src/backgrounds/BackgroundLayer.tsx\`, \`src/templates/motionKit.tsx\`, and any component from \`src/templates/\` into your Remotion project.
2. Zero external images, audio, or proprietary fonts required—works out of the box with Remotion 4 + React 19.
3. Visit https://cutkit-motion.pages.dev/tools/bilingual-srt-tool/ to generate dual-language EN/ZH Remotion JSON straight from SRT files.

## License
Original CutKit templates in this starter pack are free to use and adapt in personal and commercial video projects. Attribution to CutKit (https://cutkit-motion.pages.dev/) is appreciated.
`;

fs.writeFileSync(path.join(STAGE_DIR, 'README.md'), readme);
fs.writeFileSync(path.join(STAGE_DIR, 'manifest.json'), JSON.stringify({ generatedAt: new Date().toISOString(), count: copied.length, templates: copied }, null, 2));

const zipPath = path.join(OUT_DIR, 'cutkit-starter-templates.zip');
fs.rmSync(zipPath, { force: true });
execFileSync('zip', ['-rq', zipPath, '.'], { cwd: STAGE_DIR });
fs.rmSync(STAGE_DIR, { recursive: true, force: true });

const stats = fs.statSync(zipPath);
console.log(`Built starter pack: ${zipPath} (${copied.length} templates, ${(stats.size / 1024).toFixed(1)} KB)`);
