import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://cutkit-motion.pages.dev';
const PROJECT_NAME = process.env.CF_PAGES_PROJECT || 'cutkit-motion';

function run(cmd, env = {}) {
  console.log(`\n> ${cmd}`);
  execSync(cmd, {
    cwd: ROOT,
    stdio: 'inherit',
    env: { ...process.env, NEXT_PUBLIC_SITE_URL: SITE_URL, ...env },
  });
}

// 1. Export clean whitelisted English JSON if local source motion library exists
run('node scripts/export-content.mjs');

// 2. Build free starter pack download zip (14 original TSX templates)
run('node scripts/build-starter-pack.mjs');

// 3. Static export build with canonical site URL
run('npm run build');

// 4. Refresh standalone zip for drag-and-drop backup
const zipOut = path.join(ROOT, 'cutkit-cloudflare-pages.zip');
fs.rmSync(zipOut, { force: true });
execSync(`cd out && zip -rq "${zipOut}" .`, { cwd: ROOT, stdio: 'inherit' });
console.log(`\nUpdated backup archive: ${zipOut}`);

// 5. Auto-deploy directly to Cloudflare Pages if API token is present
if (process.env.CLOUDFLARE_API_TOKEN && process.env.CLOUDFLARE_ACCOUNT_ID) {
  run(`npx --yes wrangler@latest pages deploy out --project-name=${PROJECT_NAME} --branch=main`);
  console.log(`\nDeployed automatically to ${SITE_URL}`);
} else {
  console.log(
    '\n[Note] CLOUDFLARE_API_TOKEN / CLOUDFLARE_ACCOUNT_ID not set — skipped wrangler push.\n' +
      'To enable 1-command auto-deploy in the future, run:\n' +
      '  CLOUDFLARE_API_TOKEN=xxx CLOUDFLARE_ACCOUNT_ID=xxx npm run ship\n' +
      'or connect your GitHub repo inside Cloudflare Pages Dashboard.'
  );
}
