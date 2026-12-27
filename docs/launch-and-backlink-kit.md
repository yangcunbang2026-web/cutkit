# CutKit — 哥飞式冷启动外链、首发文案与增长 SOP

> 目标站点：https://cutkit-motion.pages.dev/（中英双语 + 实时 Remotion 模板库 + 零上传 SRT 工具）

## 1. 首发外链与免费提交清单（按 ROI 排序）

| 渠道 | 类型 | 费用 | 推荐着陆页 | 备注 |
|---|---|---|---|---|
| **GitHub 开源仓库** | 高权重 DoFollow/品牌外链 + 自动部署 | 免费 | `/` + `/templates/` | 用已登录的 `yangcunbang2026-web` 推送本工程（已排除第三方源码与私人信息），README 直链主站 |
| **Reddit `r/remotion`** | 精准开发者社区 | 免费 | `/templates/` | 以“开源了 24 个零素材依赖的 Remotion 过渡与字幕组件 + 浏览器实时预览”发帖，**不硬广** |
| **Reddit `r/ClaudeAI` / `r/VideoEditing`** | 精准 AI 视频人群 | 免费 | `/workflows/claude-code-codex-remotion-automation/` | 重点讲“音频驱动 + 模板约束避开 AI 幻觉”的工作流 |
| **Hacker News (Show HN)** | 高质量技术外链 | 免费 | `/` | 聚焦“Zero-upload bilingual SRT tool + live @remotion/player gallery” |
| **Dev.to / Hashnode / Medium** | 长尾 SEO + 外链 | 免费 | `/workflows/audio-first-remotion-pipeline/` | 改写成 1 篇实操教程，贴代码片段与工具链接 |
| **YouTube Shorts / X** | 品牌搜索 + 引流 | 免费 | `/templates/[slug]/` | 直接用本机素材库渲 15s 动效对比短视频，简介回链对应模板页 |
| **AlternativeTo** | 软件替代词流量 | 免费 | `/tools/bilingual-srt-tool/` | 标注为 Subtitle Tools / 轻量浏览器端字幕工具补充 |

## 2. 可直接复制的英文首发文案

### A. Show HN / Reddit `r/remotion`
**Title:** `Show HN: CutKit – Live playable Remotion transition & caption templates + zero-upload bilingual SRT tools`

**Body:**
> I've been building automated explainer videos with Remotion + coding agents (Codex / Claude Code) and got tired of rewriting the same transitions and caption bars—or paying for flaky generative video when simple React motion does a cleaner job.
>
> So I packaged 24 self-contained, zero-asset Remotion components (seamless handoffs, 3D card flips, step progress rails, karaoke word captions) into a static browser gallery where you can preview them live via `@remotion/player`, tweak copy/colors, switch 16:9 / 9:16, and download the starter TSX zip free.
>
> Also included 5 zero-upload browser tools built for my own editing pipeline:
> - Bilingual EN/ZH SRT merger & Remotion JSON exporter
> - SRT pace checker (CPS/WPM) + WebVTT converter + time shift
> - SRT line splitter & LRC converter
> - Voiceover script duration calculator (WPM / CJK)
> - Remotion frame / timecode / easing calculator
>
> Live site: https://cutkit-motion.pages.dev/
> Feedback welcome—especially on what motion templates or SRT utilities would save you the most time.

### B. X (Twitter) 首发短帖（Thread 首条）
> Stopped hand-cutting every frame of my AI explainer videos.
>
> I put 24 zero-asset Remotion transitions & animated captions into a free live playground:
> - Play & edit text in browser (16:9 / 9:16)
> - Copy TSX or AI agent prompt
> - Free starter pack zip
> - 5 zero-upload EN/ZH SRT & Remotion timing tools
>
> https://cutkit-motion.pages.dev/

## 3. 周度 GSC 复盘 SOP（哥飞打法核心）

1. **第 3–7 天**：打开 GSC → 站点地图，确认 `/sitemap.xml` 状态转为 `成功（89 个已发现网页）`。若仍提示 `无法抓取`，用「网址检查」抓取 `https://cutkit-motion.pages.dev/sitemap.xml` 并排查。
2. **第 2–4 周**：进入 GSC → 效果，导出**曝光 > 0 的查询词**：
   - **高曝光低排名（第 8–20 名）**：给对应页面补更准的 Title/H1、FAQ、示例配置和内链；
   - **验证有需求的新词**：把 `scripts/export-content.mjs` 里预留的 Cohort 2（10 个 `draft` 模板 + 16 个 `draft` 提示词）分批改为 `published`，运行 `npm run ship` 发版。
3. **变现切换信号**：
   - 单日稳定自然点击 > 30–50：可申请 **Google AdSense**（工具页最稳）；
   - 有用户高频下载 Starter Pack 或在社媒求更多模板：立刻上线 **$19–$29 买断版 Pro 模板包**（首选 **Creem** 直提支付宝，备选 **Paddle**；勿用即将关停的 Lemon Squeezy）。详见 [china-payout-guide.md](china-payout-guide.md)。
