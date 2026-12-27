# CutKit — AI Video Automation Motion Library & Bilingual SRT Tools

Live site: **https://cutkit-motion.pages.dev/** · 中文版: **https://cutkit-motion.pages.dev/zh/**

Interactive Remotion motion template gallery, MIT-licensed motion prompts, automated video editing playbooks, and zero-upload browser utilities—deployed on Cloudflare Pages.

## Live Links
- **Playable Remotion Templates (24 original TSX)**: https://cutkit-motion.pages.dev/templates/
- **Free Starter Pack (.zip)**: https://cutkit-motion.pages.dev/downloads/cutkit-starter-templates.zip
- **Bilingual EN/ZH SRT Merger Tool**: https://cutkit-motion.pages.dev/tools/bilingual-srt-tool/
- **SRT Pace Checker & WebVTT Converter**: https://cutkit-motion.pages.dev/tools/srt-pace-checker/
- **SRT Line Splitter & LRC Converter**: https://cutkit-motion.pages.dev/tools/srt-line-splitter/
- **Script Duration Calculator (WPM / CJK)**: https://cutkit-motion.pages.dev/tools/script-duration-calculator/
- **Remotion Frame & Easing Calculator**: https://cutkit-motion.pages.dev/tools/remotion-timing-calculator/
- **Automated Editing Workflows (8 playbooks)**: https://cutkit-motion.pages.dev/workflows/
- **MIT Motion Prompt Specs (40 specs)**: https://cutkit-motion.pages.dev/prompts/

## Features
- **Live `@remotion/player` Previews**: Switch 16:9 / 9:16, change themes & accent colors, edit headline copy live, and copy Remotion TSX or AI agent prompts.
- **Bilingual SEO & GEO Architecture**: English root + `/zh/` Chinese hub with `hreflang` alternates, `sitemap.xml` (89 URLs), and `llms.txt`.
- **Zero-Upload Browser Utilities (5 tools)**: Bilingual SRT alignment, CPS/WPM pacing analysis, time shifting, WebVTT/LRC export, auto line splitting for vertical video, script duration estimation, and Remotion frame JSON generation—100% client-side.
- **Automated Deployment**: Ready for Cloudflare Pages (`npm run ship` + GitHub Actions) and GitHub Pages.

## Commands
```bash
npm run export:content   # Re-export whitelisted English JSON from local motion library
npm run pack:starter     # Rebuild public/downloads/cutkit-starter-templates.zip
npm run build            # Next.js static export into out/
npm run ship             # Full export + starter pack + build (+ wrangler deploy if configured)
```

## Licensing & Attribution
- Original CutKit code and templates (`H01`–`H18`, `Sub01`–`Sub06`) are released under the [MIT License](LICENSE) — free to use and adapt in personal and commercial video projects.
- Curated motion prompt specs are attributed under the MIT License (Copyright © 2026 Shohei Ohtaki, `motion-prompt`); see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
- See [docs/seo-research-and-rollout.md](docs/seo-research-and-rollout.md), [docs/launch-and-backlink-kit.md](docs/launch-and-backlink-kit.md), and [docs/open-source-monetization-plan.md](docs/open-source-monetization-plan.md).
