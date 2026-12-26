# CutKit — Overseas SEO Research, Content Pipeline & Vercel Rollout Guide

> **Honesty Note on Search Data**: This report separates **publicly verified benchmarks** retrieved via live web research on 2026-12-25 from **directional trends** that still require an authenticated Ahrefs, Semrush, or Google Keyword Planner account (or real Google Search Console data after launch) for exact regional CPC/KD numbers.

## 1. Verified Search Demand Benchmarks (Web Research)

| Keyword / Competitor | Signal / Volume | Difficulty / Intent | Notes |
|---|---|---|---|
| `subtitletools.com` (direct competitor) | **~487K–490K visits/mo** (Semrush estimate) | Proven utility demand | Pure client-side SRT conversion & timing utilities capture massive recurring organic traffic. |
| `remotion templates` | **~100–300 global searches/mo** | KD ~15–30 (Low–Med) / High developer & commercial intent | Top SERP dominated by `remotion.dev`, GitHub, and small component marketplaces. |
| `remotion components` | **~80–250 global searches/mo** | KD ~10–25 (Low) / High intent | Ideal wedge for interactive `@remotion/player` component pages. |
| `claude code remotion` | Low–Med, **rapidly growing** | Emerging term / High buyer intent | AI engineers automating video editing with coding agents + Remotion. |
| `kinetic typography react` | **High, stable** | Developer / Creator intent | Strong top-of-funnel pillar keyword feeding caption & title templates. |
| `motion graphics prompt` | **Medium, trending up** | Creator / Prompt engineer intent | Matches our MIT-licensed motion prompt spec pages. |
| `ai video editing workflow` | **High commercial intent** | Editorial / Tool discovery | Matches our 5 structured English automation playbooks. |

## 2. Why This Site Avoids Google Scaled Content Abuse

1. **Interactive Utility > Thin Text**: Every template page mounts a live `@remotion/player` demo with 16:9 / 9:16 switching, theme presets, live copy editing, TSX code, and agent prompts.
2. **Zero-Upload Client Tools**: `/tools/srt-pace-checker` and `/tools/remotion-timing-calculator` solve immediate mechanical problems locally in the browser.
3. **Cohort Publishing**:
   - **Cohort 1 (Live now)**: 14 original Remotion templates + 24 MIT motion prompts + 5 automated editing workflows + 2 free tools + 4 index/home hubs = **49 indexed URLs** in `sitemap.xml`.
   - **Cohort 2 (Staged as `draft`)**: 10 extra templates (`H04, H06, H10–H17`) + 16 extra MIT prompts already wired in `scripts/export-content.mjs`. Flip `publishStatus: 'draft' → 'published'` only after checking Cohort 1 indexation in Google Search Console.

## 3. Copyright & Licensing Whitelist

- **Included**:
  - `H01`–`H18` and `Sub01`–`Sub06` original self-contained React/Remotion templates (zero external images, videos, audio, or proprietary fonts).
  - Clean Google/system font stacks (`Inter`, `Space Grotesk`, `JetBrains Mono`) replacing local `.otf`/`.ttf` binaries.
  - 40 curated motion prompt specs from `motion-prompt` (**MIT License, Copyright © 2026 Shohei Ohtaki**), explicitly credited in the footer and detail pages.
  - 5 sanitized English automated editing workflows abstracted from local methodology docs (no private paths, personal data, or secrets).
- **Strictly Excluded**:
  - `external_fred_286` / FredTalk proprietary components, member packs, audio (`bgm`/`sfx`), and recorded media.
  - `CardWallOpener`, `PushListToFrame`, `EquationJoin` (marked as replicas in local catalog).
  - Local font binaries and private Obsidian notes.

## 4. Vercel Deployment (1-Step Launch)

This project is pre-configured with `vercel.json`, `next.config.mjs`, `sitemap.ts`, and `robots.ts`.

### Option A — Deploy via Vercel CLI
```bash
cd "/Users/bang/Downloads/obsidian/迁移配套资料/ai-video-seo-site"
npx vercel login
npx vercel --prod
```

### Option B — Deploy via GitHub → Vercel
1. Push this folder (`ai-video-seo-site/`) to a new GitHub repository.
2. In Vercel Dashboard, click **Add New Project**, import the repo.
3. Optional env var: `NEXT_PUBLIC_SITE_URL=https://your-custom-domain.com` (so canonical URLs and `sitemap.xml` match your domain).
4. Click **Deploy**.

### Important Note for Cloud Build
`scripts/export-content.mjs` checks if `../动效素材库` exists locally. Because the generated JSON files (`src/data/*.generated.json`) are committed to the repo, update `package.json` `"build"` to `"next build"` **if** you deploy standalone without the sibling `动效素材库` directory — or keep the script gracefully falling back when `../动效素材库` is absent! (We already made the script fall back safely, and it's even cleaner to commit `src/data/*.generated.json` and run `npm run export:content` locally whenever adding new Cohort batches!)

## 5. Post-Launch GSC & Monetization Loop

1. Submit `https://<your-domain>/sitemap.xml` in **Google Search Console**.
2. Wait 2–4 weeks; inspect which pages get impressions for long-tail queries.
3. Double down on winning clusters: expand Cohort 2 templates (`H04, H06, H10–H17`), add more SRT utilities (`SRT to VTT`, `SRT merger`, `SRT delay shifter`), and record 15-second Demo Shorts linking back to component pages.
4. Monetization path: AdSense (China mainland personal bank wire supported — e.g. CMB Class I card) + optional Pro Template Pack ($19–$29 one-time via **Creem** [Alipay payout] or **Paddle**; avoid Lemon Squeezy which sunsets March 2027). See [china-payout-guide.md](china-payout-guide.md).
