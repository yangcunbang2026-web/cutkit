import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

// Minimal zero-dependency ZIP writer (works on Cloudflare Pages Linux, macOS, Windows without `zip` CLI)
function crc32(buf) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc ^= buf[i];
    for (let j = 0; j < 8; j++) {
      crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function writeZipFromDir(srcDir, outZipPath) {
  const entries = [];
  function walk(dir, relBase) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      const rel = relBase ? `${relBase}/${entry.name}` : entry.name;
      if (entry.isDirectory()) walk(full, rel);
      else entries.push({ full, rel: rel.replace(/\\/g, '/') });
    }
  }
  walk(srcDir, '');

  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const { full, rel } of entries) {
    const nameBuf = Buffer.from(rel, 'utf8');
    const raw = fs.readFileSync(full);
    const comp = zlib.deflateRawSync(raw);
    const crc = crc32(raw);

    const local = Buffer.alloc(30 + nameBuf.length);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0, 6);
    local.writeUInt16LE(8, 8); // deflate
    local.writeUInt16LE(0, 10);
    local.writeUInt16LE(0, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(comp.length, 18);
    local.writeUInt32LE(raw.length, 22);
    local.writeUInt16LE(nameBuf.length, 26);
    local.writeUInt16LE(0, 28);
    nameBuf.copy(local, 30);

    localParts.push(local, comp);

    const central = Buffer.alloc(46 + nameBuf.length);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(20, 4);
    central.writeUInt16LE(20, 6);
    central.writeUInt16LE(0, 8);
    central.writeUInt16LE(8, 10);
    central.writeUInt16LE(0, 12);
    central.writeUInt16LE(0, 14);
    central.writeUInt32LE(crc, 16);
    central.writeUInt32LE(comp.length, 20);
    central.writeUInt32LE(raw.length, 24);
    central.writeUInt16LE(nameBuf.length, 28);
    central.writeUInt16LE(0, 30);
    central.writeUInt16LE(0, 32);
    central.writeUInt16LE(0, 34);
    central.writeUInt16LE(0, 36);
    central.writeUInt32LE(0, 38);
    central.writeUInt32LE(offset, 42);
    nameBuf.copy(central, 46);
    centralParts.push(central);

    offset += local.length + comp.length;
  }

  const centralBuf = Buffer.concat(centralParts);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(centralBuf.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  fs.writeFileSync(outZipPath, Buffer.concat([...localParts, centralBuf, eocd]));
}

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
writeZipFromDir(STAGE_DIR, zipPath);
fs.rmSync(STAGE_DIR, { recursive: true, force: true });

const stats = fs.statSync(zipPath);
console.log(`Built starter pack: ${zipPath} (${copied.length} templates, ${(stats.size / 1024).toFixed(1)} KB)`);
