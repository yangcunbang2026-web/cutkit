import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, '..');
const SOURCE_LIB_ROOT = path.resolve(PROJECT_ROOT, '..', '动效素材库');
const OUT_DIR = path.join(PROJECT_ROOT, 'src', 'data');

fs.mkdirSync(OUT_DIR, { recursive: true });

// Whitelist of 100% original / clean self-contained templates (zero third-party media, zero FredTalk proprietary code).
// Cohort 1 = published immediately on launch for GSC indexation validation.
// Cohort 2 = draft, ready to flip to 'published' after Cohort 1 GSC signals arrive.
const TEMPLATE_MANIFEST = [
  {
    sourceId: 'H01-ZoomPush',
    slug: 'zoom-push-transition',
    componentKey: 'H01ZoomPushTemplate',
    title: 'Zoom Push Scene Handoff',
    category: 'Transitions & Handoffs',
    actionType: 'Scale Takeover',
    targetKeyword: 'remotion zoom transition template',
    publishStatus: 'published',
    license: 'Original / CutKit Public Release',
    fps: 30,
    durationInFrames: 90,
    defaultStyle: 'id1_yang',
    defaultBg: 'solid',
    summary: 'Pushes the active card into the camera until it dissolves, letting the next concept card take over with a crisp scale settle.',
    seoDescription: 'Free interactive Remotion zoom push transition component with live browser preview, customizable text, timing specs, React code, and AI agent prompt.',
    useCases: ['Moving from overview card to deep-dive section', 'Bridging talking-head chapters without hard cuts', 'Highlighting a winning metric or concept'],
    timingNotes: 'Push runs from 0.75s to 1.45s (smoothstep). Incoming card settles from 1.25s to 1.85s (quintic ease-out).',
    defaultProps: {
      prevTitle: 'Scene 01 · Core Concept',
      nextTitle: 'Scene 02 · Live Breakdown',
    },
    editableFields: [
      { key: 'prevTitle', label: 'Outgoing Card Title' },
      { key: 'nextTitle', label: 'Incoming Card Title' },
    ],
    relatedSlugs: ['shrink-to-corner-handoff', 'card-to-full-expand', 'split-reveal-transition'],
  },
  {
    sourceId: 'H02-ShrinkToCorner',
    slug: 'shrink-to-corner-handoff',
    componentKey: 'H02ShrinkToCornerTemplate',
    title: 'Shrink to Corner Context Handoff',
    category: 'Transitions & Handoffs',
    actionType: 'Spatial Docking',
    targetKeyword: 'remotion picture in picture corner transition',
    publishStatus: 'published',
    license: 'Original / CutKit Public Release',
    fps: 30,
    durationInFrames: 90,
    defaultStyle: 'id2_college',
    defaultBg: 'grid',
    summary: 'Docks the previous topic into a compact corner badge so viewers keep context while the next slide occupies the main stage.',
    seoDescription: 'Copy-paste Remotion shrink-to-corner handoff component. Keep previous context visible while transitioning into the next automated explainer scene.',
    useCases: ['Multi-step technical walkthroughs', 'Keeping the chapter title pinned while explaining details', 'Before/after comparison intros'],
    timingNotes: 'Context card docks to the top-left corner while the incoming content card fades and rises cleanly into center stage.',
    defaultProps: {
      prevTopic: 'Step 01 · Parse SRT',
      nextContent: 'Step 02 · Bind Words to Remotion Frames',
    },
    editableFields: [
      { key: 'prevTopic', label: 'Corner Context Label' },
      { key: 'nextContent', label: 'Main Stage Headline' },
    ],
    relatedSlugs: ['zoom-push-transition', 'split-screen-dock', 'timeline-step-transition'],
  },
  {
    sourceId: 'H03-WipeCurtain',
    slug: 'wipe-curtain-transition',
    componentKey: 'H03WipeCurtainTemplate',
    title: 'Accent Curtain Wipe Transition',
    category: 'Transitions & Handoffs',
    actionType: 'Directional Wipe',
    targetKeyword: 'remotion wipe transition react',
    publishStatus: 'published',
    license: 'Original / CutKit Public Release',
    fps: 30,
    durationInFrames: 90,
    defaultStyle: 'ai_cobalt',
    defaultBg: 'solid',
    summary: 'Sweeps a high-contrast accent curtain across the frame to swap Scene A for Scene B cleanly at frame accuracy.',
    seoDescription: 'Interactive Remotion wipe curtain transition component with customizable accent color, live preview, and React TypeScript source code.',
    useCases: ['High-energy chapter resets', 'Switching between contrasting viewpoints', 'Automated news roundup segment cuts'],
    timingNotes: 'Curtain crosses the viewport horizontally over ~0.65s so the cut point feels decisive without jarring viewers.',
    defaultProps: {
      sceneA: 'Problem · Slow Manual Cuts',
      sceneB: 'Solution · Programmatic Pipeline',
    },
    editableFields: [
      { key: 'sceneA', label: 'Scene A Label' },
      { key: 'sceneB', label: 'Scene B Label' },
    ],
    relatedSlugs: ['split-reveal-transition', 'card-flip-3d-transition', 'zoom-push-transition'],
  },
  {
    sourceId: 'H05-CardToFull',
    slug: 'card-to-full-expand',
    componentKey: 'H05CardToFullTemplate',
    title: 'Card Expand to Fullscreen',
    category: 'Transitions & Handoffs',
    actionType: 'Container Morph',
    targetKeyword: 'remotion card expand animation',
    publishStatus: 'published',
    license: 'Original / CutKit Public Release',
    fps: 30,
    durationInFrames: 90,
    defaultStyle: 'id1_yang',
    defaultBg: 'cream_aura',
    summary: 'Expands a compact preview card into a full-focus detail panel so the viewer follows one object across the cut.',
    seoDescription: 'Remotion card-to-fullscreen expansion transition with live interactive @remotion/player demo, React code, and AI agent motion prompt.',
    useCases: ['Clicking into a feature card or chart detail', 'Opening a proof quote from a summary grid', 'SaaS product tour transitions'],
    timingNotes: 'Object continuity prevents eye jumping: the card container expands smoothly before inner copy locks sharp.',
    defaultProps: {
      cardTitle: 'Click to Inspect Pipeline',
      fullDetail: 'Automated Whisper → SRT → Timing JSON → Remotion Render',
    },
    editableFields: [
      { key: 'cardTitle', label: 'Compact Card Title' },
      { key: 'fullDetail', label: 'Expanded Fullscreen Detail' },
    ],
    relatedSlugs: ['zoom-push-transition', 'split-screen-dock', 'shrink-to-corner-handoff'],
  },
  {
    sourceId: 'H07-SplitReveal',
    slug: 'split-reveal-transition',
    componentKey: 'H07SplitRevealTemplate',
    title: 'Center Split Reveal Transition',
    category: 'Transitions & Handoffs',
    actionType: 'Bilateral Reveal',
    targetKeyword: 'remotion split reveal transition',
    publishStatus: 'published',
    license: 'Original / CutKit Public Release',
    fps: 30,
    durationInFrames: 90,
    defaultStyle: 'id4_ip_gold',
    defaultBg: 'dark_grid',
    summary: 'Parts the previous scene from the vertical centerline like stage curtains, unveiling the next headline inside.',
    seoDescription: 'Free Remotion center split reveal transition with live dark/light theme preview, copyable React TSX code, and timing metadata.',
    useCases: ['Revealing the punchline or benchmark result', 'Section openers for AI explainer videos', 'Dramatic verdict cards'],
    timingNotes: 'Split panels accelerate outward with smoothstep ease so the revealed card arrives cleanly centered.',
    defaultProps: {
      prevTitle: 'Old Workflow · 4 Hours per Video',
      nextTitle: 'New Pipeline · 12 Minutes Automated',
    },
    editableFields: [
      { key: 'prevTitle', label: 'Split Layer Headline' },
      { key: 'nextTitle', label: 'Revealed Headline' },
    ],
    relatedSlugs: ['wipe-curtain-transition', 'card-flip-3d-transition', 'zoom-push-transition'],
  },
  {
    sourceId: 'H08-CardFlip3D',
    slug: 'card-flip-3d-transition',
    componentKey: 'H08CardFlip3DTemplate',
    title: '3D Card Flip Verdict Transition',
    category: 'Transitions & Handoffs',
    actionType: 'Perspective Flip',
    targetKeyword: 'remotion 3d card flip animation',
    publishStatus: 'published',
    license: 'Original / CutKit Public Release',
    fps: 30,
    durationInFrames: 90,
    defaultStyle: 'id1_yang',
    defaultBg: 'solid',
    summary: 'Rotates a double-sided card 180° in 3D space to flip cleanly from a myth, question, or "before" state into the answer.',
    seoDescription: 'Interactive 3D card flip Remotion component built with pure CSS perspective transforms. Zero WebGL dependencies, ready for Vercel and Lambda.',
    useCases: ['Myth vs Reality reversals', 'Question-to-Answer hooks', 'Pricing / feature comparison flips'],
    timingNotes: 'Single 180° Y-axis rotation with backface-visibility hidden; front and back tags swap effortlessly at 90°.',
    defaultProps: {
      frontTag: 'MYTH',
      frontTitle: 'AI editing needs heavy GPU rendering',
      backTag: 'REALITY',
      backTitle: 'Code-driven Remotion runs cleanly in CI',
    },
    editableFields: [
      { key: 'frontTag', label: 'Front Badge' },
      { key: 'frontTitle', label: 'Front Headline' },
      { key: 'backTag', label: 'Back Badge' },
      { key: 'backTitle', label: 'Back Headline' },
    ],
    relatedSlugs: ['split-reveal-transition', 'quote-gold-card', 'wipe-curtain-transition'],
  },
  {
    sourceId: 'H09-TimelineStep',
    slug: 'timeline-step-transition',
    componentKey: 'H09TimelineStepTemplate',
    title: 'Step Progress Bar Scene Handoff',
    category: 'Transitions & Handoffs',
    actionType: 'Step Progression',
    targetKeyword: 'remotion step progress bar template',
    publishStatus: 'published',
    license: 'Original / CutKit Public Release',
    fps: 30,
    durationInFrames: 90,
    defaultStyle: 'id2_college',
    defaultBg: 'grid',
    summary: 'Advances a persistent top progress rail while pushing the completed step card up and sliding the active step in from below.',
    seoDescription: 'Remotion tutorial step progress transition component. Keep viewers oriented across multi-step coding, SaaS, and AI editing tutorials.',
    useCases: ['4-step technical tutorials', 'SOP & workflow explainer videos', 'Course module transitions'],
    timingNotes: 'Progress rail highlights switch at the exact midpoint (move >= 0.5) so the eye locks onto the active stage instantly.',
    defaultProps: {
      steps: ['01 Script', '02 Voice', '03 Remotion', '04 Export'],
      prevCard: 'Step 01 Complete · Verified Script & SRT',
      nextCard: 'Step 02 Active · Bind Voice Cues to Components',
    },
    editableFields: [
      { key: 'prevCard', label: 'Outgoing Step Card' },
      { key: 'nextCard', label: 'Incoming Step Card' },
    ],
    relatedSlugs: ['shrink-to-corner-handoff', 'bullet-ticker-caption', 'split-screen-dock'],
  },
  {
    sourceId: 'H18-SplitScreenDock',
    slug: 'split-screen-dock',
    componentKey: 'H18SplitScreenDockTemplate',
    title: 'Fullscreen to Split-Screen Dock',
    category: 'Transitions & Handoffs',
    actionType: 'Layout Split',
    targetKeyword: 'remotion split screen layout animation',
    publishStatus: 'published',
    license: 'Original / CutKit Public Release',
    fps: 30,
    durationInFrames: 90,
    defaultStyle: 'ai_cobalt',
    defaultBg: 'solid',
    summary: 'Slides a full-width stage smoothly into the left column to open space for a companion takeaway or visual card on the right.',
    seoDescription: 'Copy-paste Remotion split-screen dock layout transition for comparison explainers, dual-column demos, and talking-head sidebars.',
    useCases: ['Comparing code on left with rendered output on right', 'Pairing a speaker frame with key bullet takeaways', 'Tool A vs Tool B breakdowns'],
    timingNotes: 'Full-width frame compresses to half-width cleanly while the companion column eases in to prevent overlapping text.',
    defaultProps: {
      prevTitle: 'Raw Transcript',
      nextTitle: 'Structured Scene JSON',
    },
    editableFields: [
      { key: 'prevTitle', label: 'Left Dock Title' },
      { key: 'nextTitle', label: 'Right Panel Title' },
    ],
    relatedSlugs: ['shrink-to-corner-handoff', 'card-to-full-expand', 'timeline-step-transition'],
  },
  {
    sourceId: 'Sub01-PopHighlight',
    slug: 'pop-highlight-caption',
    componentKey: 'Sub01PopHighlightTemplate',
    title: 'Pop Highlight Bottom Caption',
    category: 'Captions & Subtitles',
    actionType: 'Caption Pop',
    targetKeyword: 'remotion animated captions component',
    publishStatus: 'published',
    license: 'Original / CutKit Public Release',
    fps: 30,
    durationInFrames: 120,
    defaultStyle: 'id1_yang',
    defaultBg: 'solid',
    summary: 'Pops talking-head subtitle bars from below while lighting up the target keyword pill to guide viewer retention.',
    seoDescription: 'Free Remotion animated caption component with keyword highlight pills. Supports both 16:9 YouTube and 9:16 Reels/Shorts overlays.',
    useCases: ['Short-form talking-head reels & Shorts', 'Key-term emphasis in tutorials', 'Transparent overlay mode for FFmpeg/Remotion pipelines'],
    timingNotes: 'Spring-assisted upward entrance gives punchy rhythm while keeping line position stable for fast reading.',
    defaultProps: {
      lines: [
        { text: 'Automate your video editing pipeline', hl: 'Automate' },
        { text: 'Ship React motion graphics fast', hl: 'React motion' },
      ],
    },
    editableFields: [],
    relatedSlugs: ['karaoke-word-caption', 'kinetic-caption-bar', 'split-speaker-caption'],
  },
  {
    sourceId: 'Sub02-KineticCaption',
    slug: 'kinetic-caption-bar',
    componentKey: 'Sub02KineticCaptionTemplate',
    title: 'Kinetic Word-by-Word Caption',
    category: 'Captions & Subtitles',
    actionType: 'Kinetic Typography',
    targetKeyword: 'kinetic typography react remotion',
    publishStatus: 'published',
    license: 'Original / CutKit Public Release',
    fps: 30,
    durationInFrames: 120,
    defaultStyle: 'id4_ip_gold',
    defaultBg: 'dark_grid',
    summary: 'Staggers phrases word-by-word with high-contrast focal emphasis so punchy hooks hold attention on muted autoplay feeds.',
    seoDescription: 'Interactive kinetic typography caption bar built for Remotion & React. Ideal for muted social hooks, YouTube Shorts, and product promos.',
    useCases: ['Opening 3-second retention hooks', 'Muted autoplay LinkedIn / X clips', 'Punchy summary statements'],
    timingNotes: 'Words reveal sequentially with crisp scale settle; the emphasized index gets instant accent background contrast.',
    defaultProps: {
      words: ['Stop', 'Cutting', 'Every', 'Frame', 'Manually'],
      highlightIdx: 1,
    },
    editableFields: [],
    relatedSlugs: ['karaoke-word-caption', 'pop-highlight-caption', 'quote-gold-card'],
  },
  {
    sourceId: 'Sub03-SplitSpeaker',
    slug: 'split-speaker-caption',
    componentKey: 'Sub03SplitSpeakerTemplate',
    title: 'Speaker Badge + Lower-Third Caption',
    category: 'Captions & Subtitles',
    actionType: 'Lower Third',
    targetKeyword: 'remotion lower third caption template',
    publishStatus: 'published',
    license: 'Original / CutKit Public Release',
    fps: 30,
    durationInFrames: 120,
    defaultStyle: 'ai_cobalt',
    defaultBg: 'solid',
    summary: 'Pairs a floating speaker context badge with clean multi-line subtitles suited for picture-in-picture tutorials and podcasts.',
    seoDescription: 'Remotion lower-third speaker caption overlay with badge tag and responsive 16:9 / 9:16 safe-zone layout.',
    useCases: ['Founder interviews and podcasts', 'PiP screen-recording tutorials', 'Multi-speaker explainers'],
    timingNotes: 'Badge pins cleanly above the caption bar so both speaker identity and dialogue stay readable inside safe zones.',
    defaultProps: {
      badge: 'HOST · AI WORKFLOW',
      lines: [
        { text: 'Bind every motion cue to', hl: 'motion cue' },
        { text: 'real Whisper word timestamps.', hl: 'Whisper' },
      ],
    },
    editableFields: [{ key: 'badge', label: 'Speaker Badge' }],
    relatedSlugs: ['pop-highlight-caption', 'bullet-ticker-caption', 'quote-gold-card'],
  },
  {
    sourceId: 'Sub04-QuoteGold',
    slug: 'quote-gold-card',
    componentKey: 'Sub04QuoteGoldTemplate',
    title: 'Editorial Pull-Quote Freeze Card',
    category: 'Captions & Subtitles',
    actionType: 'Quote Hold',
    targetKeyword: 'remotion quote card animation',
    publishStatus: 'published',
    license: 'Original / CutKit Public Release',
    fps: 30,
    durationInFrames: 120,
    defaultStyle: 'id4_ip_gold',
    defaultBg: 'warm_gradient',
    summary: 'Frames a standout takeaway with an accent highlight, attribution line, and generous hold time built for screenshot shares.',
    seoDescription: 'Free Remotion quote card template with animated highlight marker and author attribution. Optimized for 16:9 essays and 9:16 clips.',
    useCases: ['Highlighting strong opinions or conclusions', 'Customer testimonials & social proof', 'Mid-video visual breathing room'],
    timingNotes: 'Hold the settled quote for 4–8 seconds depending on word count so viewers can read and share comfortably.',
    defaultProps: {
      quote: 'Great automation edits rhythm, not just pixels.',
      highlight: 'edits rhythm',
      speaker: 'CutKit Studio',
      role: 'Editorial Motion Spec',
    },
    editableFields: [
      { key: 'quote', label: 'Quote Text' },
      { key: 'highlight', label: 'Highlighted Phrase' },
      { key: 'speaker', label: 'Attribution Name' },
      { key: 'role', label: 'Role / Subtitle' },
    ],
    relatedSlugs: ['card-flip-3d-transition', 'kinetic-caption-bar', 'split-speaker-caption'],
  },
  {
    sourceId: 'Sub05-BulletTicker',
    slug: 'bullet-ticker-caption',
    componentKey: 'Sub05BulletTickerTemplate',
    title: 'Chapter Marker + Dual-Layer Caption',
    category: 'Captions & Subtitles',
    actionType: 'Structured Caption',
    targetKeyword: 'remotion chapter marker overlay',
    publishStatus: 'published',
    license: 'Original / CutKit Public Release',
    fps: 30,
    durationInFrames: 120,
    defaultStyle: 'id2_college',
    defaultBg: 'grid',
    summary: 'Combines a crisp numbered chapter pill with a dual-layer takeaway bar to keep long-form explainers easy to skim.',
    seoDescription: 'Remotion dual-layer caption and chapter ticker overlay template for YouTube tutorials, technical courses, and AI demos.',
    useCases: ['Long-form YouTube chapter navigation', 'Educational tip roundups', 'Structured screen-recording overlays'],
    timingNotes: 'Chapter tag locks in first as an orientation cue; subline follows smoothly so viewers never parse two blocks at once.',
    defaultProps: {
      chapter: 'AUTOMATION PLAYBOOK',
      stepNum: '03',
      keyword: 'Audio-First Timing',
      subline: 'Generate scene durations directly from SRT cues.',
    },
    editableFields: [
      { key: 'chapter', label: 'Chapter Label' },
      { key: 'stepNum', label: 'Step Number' },
      { key: 'keyword', label: 'Headline Keyword' },
      { key: 'subline', label: 'Subline Copy' },
    ],
    relatedSlugs: ['timeline-step-transition', 'split-speaker-caption', 'karaoke-word-caption'],
  },
  {
    sourceId: 'Sub06-KaraokeWord',
    slug: 'karaoke-word-caption',
    componentKey: 'Sub06KaraokeWordTemplate',
    title: 'Karaoke Word-Highlight Caption',
    category: 'Captions & Subtitles',
    actionType: 'Timed Karaoke',
    targetKeyword: 'remotion karaoke captions component',
    publishStatus: 'published',
    license: 'Original / CutKit Public Release',
    fps: 30,
    durationInFrames: 120,
    defaultStyle: 'id1_yang',
    defaultBg: 'solid',
    summary: 'Accepts exact per-word start/end timestamps (`cues` & `cueEnds`) to pop and highlight the active spoken word like a pro short-form editor.',
    seoDescription: 'Word-level synced Remotion karaoke caption component supporting Whisper timestamps, overlay transparency, and 9:16/16:9 safe zones.',
    useCases: ['Whisper / ElevenLabs word-timestamp captions', 'High-retention Reels, TikTok, and Shorts', 'Accessibility-friendly talking-head videos'],
    timingNotes: 'Every word interpolates a subtle spring bounce over the first 38% of its duration, then releases smoothly by frame end.',
    defaultProps: {
      words: ['Parse', 'Whisper', 'word', 'timings', 'directly', 'in', 'React.'],
      cues: [0.2, 0.55, 0.98, 1.35, 1.82, 2.35, 2.65],
      endTime: 3.3,
    },
    editableFields: [],
    relatedSlugs: ['pop-highlight-caption', 'kinetic-caption-bar', 'bullet-ticker-caption'],
  },
  // Expanded Open-Source Release (all 24 clean original templates published!)
  {
    sourceId: 'H04-SlideSwap',
    slug: 'slide-swap-transition',
    componentKey: 'H04SlideSwapTemplate',
    title: 'Horizontal Slide Swap Transition',
    category: 'Transitions & Handoffs',
    actionType: 'Directional Push',
    targetKeyword: 'remotion slide transition',
    publishStatus: 'published',
    license: 'Original / CutKit Public Release',
    fps: 30,
    durationInFrames: 90,
    defaultStyle: 'id1_yang',
    defaultBg: 'solid',
    summary: 'Pushes Scene A out left while Scene B slides into center at matched momentum so cuts feel like a single physical rail.',
    seoDescription: 'Free open-source Remotion horizontal slide swap transition component with live @remotion/player preview, editable copy, and TypeScript code.',
    useCases: ['Side-by-side topic switches', 'Moving across a horizontal storyboard or carousel', 'Before-and-after feature transitions'],
    timingNotes: 'Both cards share matched horizontal easing so outgoing motion transfers momentum directly into the incoming card.',
    defaultProps: { leftCard: 'Manual Workflow · Slow Cuts', rightCard: 'Automated Pipeline · Fast Ship' },
    editableFields: [{ key: 'leftCard', label: 'Outgoing Card' }, { key: 'rightCard', label: 'Incoming Card' }],
    relatedSlugs: ['zoom-push-transition', 'split-screen-dock', 'wipe-curtain-transition'],
  },
  {
    sourceId: 'H06-BlurReveal',
    slug: 'blur-reveal-transition',
    componentKey: 'H06BlurRevealTemplate',
    title: 'Depth Blur Focus Reveal',
    category: 'Transitions & Handoffs',
    actionType: 'Rack Focus',
    targetKeyword: 'remotion blur reveal effect',
    publishStatus: 'published',
    license: 'Original / CutKit Public Release',
    fps: 30,
    durationInFrames: 90,
    defaultStyle: 'id4_ip_gold',
    defaultBg: 'dark_grid',
    summary: 'Softly blurs background details out of focus while lifting a razor-sharp takeaway quote and highlighted keyword to the foreground.',
    seoDescription: 'Open-source Remotion rack-focus blur reveal effect with customizable background text, foreground takeaway, and live browser preview.',
    useCases: ['Distilling dense context into one conclusion', 'Editorial callout overlays in explainer essays', 'Mid-section visual pacing reset'],
    timingNotes: 'Background blur ramps cleanly while foreground text stays crisp and stationary once settled.',
    defaultProps: { bgText: 'Background Context & Supporting Details', fgQuote: 'One Clear Insight Wins Attention', highlight: 'One Clear Insight' },
    editableFields: [{ key: 'bgText', label: 'Blurred Background Copy' }, { key: 'fgQuote', label: 'Foreground Quote' }, { key: 'highlight', label: 'Highlighted Phrase' }],
    relatedSlugs: ['quote-gold-card', 'card-flip-3d-transition', 'cross-fade-zoom-transition'],
  },
  {
    sourceId: 'H10-WindowDock',
    slug: 'window-dock-handoff',
    componentKey: 'H10WindowDockTemplate',
    title: 'Presenter Window Dock Handoff',
    category: 'Transitions & Handoffs',
    actionType: 'Spatial Docking',
    targetKeyword: 'remotion pip dock animation',
    publishStatus: 'published',
    license: 'Original / CutKit Public Release',
    fps: 30,
    durationInFrames: 90,
    defaultStyle: 'id1_yang',
    defaultBg: 'solid',
    summary: 'Shrinks the full-frame speaker camera cleanly into a bottom-left picture-in-picture dock while full-width slides take center stage.',
    seoDescription: 'Free Remotion picture-in-picture presenter dock animation. Smoothly move a talking-head frame into a corner PiP slot for explainer tutorials.',
    useCases: ['Opening hook → slide deck handoffs', 'Software tutorials & technical courses', 'Switching smoothly from A-roll to visual evidence'],
    timingNotes: 'Docking transition runs from 0.7s to 1.55s using smoothstep; deck rises gently underneath starting at 0.95s.',
    defaultProps: { speakerLabel: 'Presenter Camera', deckTitle: 'Why Automated Edits Stay Consistent', deckSub: 'Slide takes focus while speaker docks cleanly' },
    editableFields: [{ key: 'speakerLabel', label: 'Speaker Label' }, { key: 'deckTitle', label: 'Deck Headline' }, { key: 'deckSub', label: 'Deck Subtitle' }],
    relatedSlugs: ['shrink-to-corner-handoff', 'split-screen-dock', 'split-speaker-caption'],
  },
  {
    sourceId: 'H11-ApertureIris',
    slug: 'aperture-iris-transition',
    componentKey: 'H11ApertureIrisTemplate',
    title: 'Circular Aperture Iris Reveal',
    category: 'Transitions & Handoffs',
    actionType: 'Mask Reveal',
    targetKeyword: 'remotion circle iris transition',
    publishStatus: 'published',
    license: 'Original / CutKit Public Release',
    fps: 30,
    durationInFrames: 90,
    defaultStyle: 'ai_cobalt',
    defaultBg: 'solid',
    summary: 'Expands a crisp circular clip-path mask from the center to pull viewers directly into the spotlight scene.',
    seoDescription: 'Copy-paste Remotion circular aperture iris reveal transition using pure CSS clip-path. Zero external media required.',
    useCases: ['Spotlight & product reveal moments', 'Chapter transitions with focal energy', 'Logo and feature intros'],
    timingNotes: 'Radial mask opens rapidly through the midpoint so there is zero dead gray frame.',
    defaultProps: { prevTitle: 'Raw Notes & Chaos', nextTitle: 'Structured Knowledge Hub' },
    editableFields: [{ key: 'prevTitle', label: 'Before Title' }, { key: 'nextTitle', label: 'Spotlight Title' }],
    relatedSlugs: ['split-reveal-transition', 'diagonal-slash-transition', 'zoom-push-transition'],
  },
  {
    sourceId: 'H12-FolderOpen',
    slug: 'folder-open-transition',
    componentKey: 'H12FolderOpenTemplate',
    title: 'Resource Folder Open Transition',
    category: 'Transitions & Handoffs',
    actionType: 'Container Open',
    targetKeyword: 'remotion folder animation',
    publishStatus: 'published',
    license: 'Original / CutKit Public Release',
    fps: 30,
    durationInFrames: 90,
    defaultStyle: 'id2_college',
    defaultBg: 'grid',
    summary: 'Unfolds a tactile resource folder metaphor into the full asset preview—ideal for toolkit launches and open-source packs.',
    seoDescription: 'Free Remotion folder-open reveal animation component for showcasing templates, codebases, asset packs, and download bundles.',
    useCases: ['Open-source repository & toolkit demos', 'Introducing downloadable packs or SOP bundles', 'Case study evidence reveals'],
    timingNotes: 'Folder flap lifts first as an anticipation cue before the inner title locks into reading position.',
    defaultProps: { prevTitle: 'Open-Source Asset Pack', nextTitle: '24 Remotion Templates Ready' },
    editableFields: [{ key: 'prevTitle', label: 'Folder Label' }, { key: 'nextTitle', label: 'Revealed Content' }],
    relatedSlugs: ['card-to-full-expand', 'stack-peel-transition', 'timeline-step-transition'],
  },
  {
    sourceId: 'H13-GlitchSnap',
    slug: 'glitch-snap-transition',
    componentKey: 'H13GlitchSnapTemplate',
    title: 'Signal Glitch Snap Transition',
    category: 'Transitions & Handoffs',
    actionType: 'Glitch Cut',
    targetKeyword: 'remotion glitch transition react',
    publishStatus: 'published',
    license: 'Original / CutKit Public Release',
    fps: 30,
    durationInFrames: 90,
    defaultStyle: 'id4_ip_gold',
    defaultBg: 'dark_grid',
    summary: 'Executes a tight, controlled slice-offset snap cut engineered for AI coding updates, benchmarks, and high-energy news hooks.',
    seoDescription: 'Free open-source Remotion glitch snap transition component built in pure React/CSS. Ideal for AI news and developer videos.',
    useCases: ['AI model launch & benchmark comparisons', 'Version upgrades (v1.0 → v2.0)', 'Fast-paced short-form tech hooks'],
    timingNotes: 'Glitch jitter stays tight inside a brief transition window so headlines stay crisp and readable afterward.',
    defaultProps: { prevTitle: 'v1.0 · Manual Timeline', nextTitle: 'v2.0 · Agentic Pipeline' },
    editableFields: [{ key: 'prevTitle', label: 'Before Label' }, { key: 'nextTitle', label: 'After Label' }],
    relatedSlugs: ['wipe-curtain-transition', 'diagonal-slash-transition', 'kinetic-caption-bar'],
  },
  {
    sourceId: 'H14-DiagonalSlash',
    slug: 'diagonal-slash-transition',
    componentKey: 'H14DiagonalSlashTemplate',
    title: 'Diagonal Blade Slash Transition',
    category: 'Transitions & Handoffs',
    actionType: 'Directional Wipe',
    targetKeyword: 'remotion diagonal wipe transition',
    publishStatus: 'published',
    license: 'Original / CutKit Public Release',
    fps: 30,
    durationInFrames: 90,
    defaultStyle: 'id1_yang',
    defaultBg: 'solid',
    summary: 'Sweeps an angled two-tone blade across the frame to split Hook from Proof with sharp editorial energy.',
    seoDescription: 'Interactive Remotion diagonal wipe slash transition component with customizable copy, colors, and copy-paste React code.',
    useCases: ['Fast-paced promo reels & Shorts', 'Pivot points from problem to metric proof', 'Contrasting chapter dividers'],
    timingNotes: 'Skewed wipe crosses the screen decisively in ~0.6s with crisp foreground settling.',
    defaultProps: { prevTitle: 'Traffic Spike · +300%', nextTitle: 'Check Organic Retention' },
    editableFields: [{ key: 'prevTitle', label: 'Outgoing Headline' }, { key: 'nextTitle', label: 'Incoming Headline' }],
    relatedSlugs: ['wipe-curtain-transition', 'glitch-snap-transition', 'aperture-iris-transition'],
  },
  {
    sourceId: 'H15-StackPeel',
    slug: 'stack-peel-transition',
    componentKey: 'H15StackPeelTemplate',
    title: 'Card Stack Peel Transition',
    category: 'Transitions & Handoffs',
    actionType: 'Stack Peel',
    targetKeyword: 'remotion card peel animation',
    publishStatus: 'published',
    license: 'Original / CutKit Public Release',
    fps: 30,
    durationInFrames: 90,
    defaultStyle: 'id1_yang',
    defaultBg: 'cream_aura',
    summary: 'Peels the top card cleanly away to uncover the next card waiting directly underneath—perfect for ranked lists and tips.',
    seoDescription: 'Free Remotion card stack peel animation component for listicles, top-3 breakdowns, and step-by-step explainer decks.',
    useCases: ['Countdown & Top-3 tip videos', 'Flashcard educational decks', 'Sequential takeaway recaps'],
    timingNotes: 'Outgoing card lifts with subtle rotation while the underlying card scales up smoothly from 0.96 to 1.0.',
    defaultProps: { prevTitle: 'Rule 01 · Hook in 2 Seconds', nextTitle: 'Rule 02 · Hold Conclusions Still' },
    editableFields: [{ key: 'prevTitle', label: 'Top Card Title' }, { key: 'nextTitle', label: 'Next Card Title' }],
    relatedSlugs: ['card-flip-3d-transition', 'folder-open-transition', 'slide-swap-transition'],
  },
  {
    sourceId: 'H16-CrossFadeZoom',
    slug: 'cross-fade-zoom-transition',
    componentKey: 'H16CrossFadeZoomTemplate',
    title: 'Subtle Cross-Fade Depth Zoom',
    category: 'Transitions & Handoffs',
    actionType: 'Cross-Dissolve',
    targetKeyword: 'remotion crossfade zoom',
    publishStatus: 'published',
    license: 'Original / CutKit Public Release',
    fps: 30,
    durationInFrames: 90,
    defaultStyle: 'id2_college',
    defaultBg: 'solid',
    summary: 'Pairs a restrained depth scale drift with an opacity crossfade for calm documentary essays and reflective voiceovers.',
    seoDescription: 'Minimalist Remotion cross-fade depth zoom transition component for calm video essays, lectures, and storytelling.',
    useCases: ['Documentary & essay chapter breaks', 'Quiet pacing moments between dense slides', 'Podcast video segments'],
    timingNotes: 'Restrained scale drift avoids dizziness while keeping frame energy alive through the dissolve.',
    defaultProps: { prevTitle: 'Part I · What Didn’t Work', nextTitle: 'Part II · The Clean System' },
    editableFields: [{ key: 'prevTitle', label: 'Outgoing Act' }, { key: 'nextTitle', label: 'Incoming Act' }],
    relatedSlugs: ['zoom-push-transition', 'blur-reveal-transition', 'quote-gold-card'],
  },
  {
    sourceId: 'H17-HighlightExpand',
    slug: 'highlight-expand-transition',
    componentKey: 'H17HighlightExpandTemplate',
    title: 'Highlight Pill Expand Takeover',
    category: 'Transitions & Handoffs',
    actionType: 'Color Flood',
    targetKeyword: 'remotion highlight pill transition',
    publishStatus: 'published',
    license: 'Original / CutKit Public Release',
    fps: 30,
    durationInFrames: 90,
    defaultStyle: 'ai_cobalt',
    defaultBg: 'solid',
    summary: 'Expands the emphasized keyword pill across the full frame to launch the next chapter—turning a single word into the entire stage.',
    seoDescription: 'Open-source Remotion highlight pill expand transition. Turn an emphasized keyword directly into the next full-screen chapter card.',
    useCases: ['Bridging a highlighted term straight into its definition', 'Keyword-driven educational explainers', 'Brand accent color floods'],
    timingNotes: 'Highlight pill grows symmetrically to fill the viewport before unveiling the next chapter headline.',
    defaultProps: { prevTitle: 'Build around automation', nextTitle: 'Automation Architecture', highlight: 'automation' },
    editableFields: [{ key: 'prevTitle', label: 'Sentence Copy' }, { key: 'highlight', label: 'Highlighted Word' }, { key: 'nextTitle', label: 'Next Chapter Title' }],
    relatedSlugs: ['card-to-full-expand', 'wipe-curtain-transition', 'pop-highlight-caption'],
  },
];

function buildCodeSnippet(entry) {
  const propsEntries = Object.entries(entry.defaultProps)
    .map(([k, v]) => `      ${k}={${JSON.stringify(v)}}`)
    .join('\n');
  return `import { Composition } from 'remotion';
import { ${entry.componentKey} } from './templates/${entry.componentKey}';

export const DemoScene = () => (
  <${entry.componentKey}
    styleId="${entry.defaultStyle}"
    bgId="${entry.defaultBg}"
    orientation="16:9"
${propsEntries}
  />
);

export const Root = () => (
  <Composition
    id="${entry.sourceId}"
    component={DemoScene}
    durationInFrames={${entry.durationInFrames}}
    fps={${entry.fps}}
    width={1920}
    height={1080}
  />
);`;
}

function buildAgentPrompt(entry) {
  return `Create a Remotion React component named \`${entry.componentKey}\` (${entry.fps} fps, ${entry.durationInFrames} frames, 16:9 and 9:16 responsive).

Goal: ${entry.summary}
Action type: ${entry.actionType}
Timing rule: ${entry.timingNotes}
Constraints:
- Pure React + Remotion + inline styles (zero external images, fonts, or audio assets).
- Expose editable props: styleId, bgId, orientation, customAccent, and scene copy props.
- Use smooth ease-out / smoothstep interpolation so motion hits its mark quickly and settles cleanly for readability.`;
}

// 1. Validate source library metadata (read-only audit against real local library.json)
const sourceLibPath = path.join(SOURCE_LIB_ROOT, 'data', 'library.json');
let sourceTemplateCount = 0;
const sourceIdSet = new Set();
if (fs.existsSync(sourceLibPath)) {
  const lib = JSON.parse(fs.readFileSync(sourceLibPath, 'utf8'));
  sourceTemplateCount = (lib.templates || []).length;
  for (const t of lib.templates || []) sourceIdSet.add(t.id);
}

const templatesOut = TEMPLATE_MANIFEST.map((entry) => ({
  ...entry,
  verifiedInLocalLibrary: sourceIdSet.size ? sourceIdSet.has(entry.sourceId) : true,
  codeSnippet: buildCodeSnippet(entry),
  agentPrompt: buildAgentPrompt(entry),
}));

// 2. Curated MIT-licensed motion prompts (external_motion_prompt — Copyright (c) 2026 Shohei Ohtaki, MIT License)
const promptsPath = path.join(SOURCE_LIB_ROOT, 'external_motion_prompt', 'prompts.json');
let curatedPrompts = [];
const SELECTED_PROMPT_PACKS = ['motion', 'camera', 'ui', 'diagram', 'motion2', 'camera2'];
if (fs.existsSync(promptsPath)) {
  const raw = JSON.parse(fs.readFileSync(promptsPath, 'utf8'));
  const seen = new Set();
  for (const item of raw.items || []) {
    if (!SELECTED_PROMPT_PACKS.includes(item.pack)) continue;
    if (!item.nameEn || !item.askEn || !Array.isArray(item.spec) || item.spec.length < 2) continue;
    const baseSlug = item.nameEn.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    if (!baseSlug || seen.has(baseSlug)) continue;
    seen.add(baseSlug);
    curatedPrompts.push({
      id: item.id,
      slug: `${baseSlug}-motion-prompt`,
      name: item.nameEn,
      pack: item.pack,
      category: item.category || item.pack,
      prompt: item.askEn.endsWith('.') ? item.askEn : `${item.askEn}.`,
      spec: item.spec,
      license: 'MIT License (Copyright © 2026 Shohei Ohtaki)',
      targetKeyword: `${item.nameEn.toLowerCase()} motion graphics prompt`,
      publishStatus: 'published',
    });
    if (curatedPrompts.length >= 40) break;
  }
}

// 3. Structured English Automated Video Editing Workflows (derived from verified pipeline docs — sanitized, zero private paths)
const WORKFLOWS = [
  {
    slug: 'audio-first-remotion-pipeline',
    title: 'Audio-First AI Video Editing Pipeline',
    eyebrow: 'Core Architecture',
    targetKeyword: 'automated video editing pipeline remotion',
    readingTime: '6 min guide',
    difficulty: 'Intermediate',
    summary: 'Never animate against guessed durations. Transcribe real voiceover audio first, lock sentence- and word-level cues, and bind every Remotion scene directly to SRT timestamps.',
    seoDescription: 'Complete audio-first AI video editing workflow: turn raw voiceover WAV and SRT files into frame-accurate Remotion React videos automatically.',
    steps: [
      {
        title: '1. Lock Raw Audio & Cut Silence Once',
        action: 'Record or synthesize the final voiceover track (48kHz WAV). Cut filler words and dead air once before touching visuals so downstream frame timings never drift.',
        output: 'clean-voice.wav + clean-captions.srt',
      },
      {
        title: '2. Generate Word-Level Timing JSON',
        action: 'Run forced alignment or Whisper word timestamps to convert each subtitle block into exact start/end seconds and frame indices (frame = round(sec × fps)).',
        output: 'timing.json with per-word cues[] & cueEnds[]',
      },
      {
        title: '3. Classify Sentences Before Picking Components',
        action: 'Tag every spoken beat as Hook, Process, Comparison, Proof/Evidence, or Conclusion. Limit each video to 4–6 recurring motion actions so it feels cohesive rather than noisy.',
        output: 'scene-plan.json mapping beats → template IDs',
      },
      {
        title: '4. Preview a Single Representative Segment',
        action: 'Render one tough representative scene (fast transition + caption + dense data) before rendering the full episode. Verify readability and audio sync at 1× speed.',
        output: 'preview-S01.mp4 + motion QA pass',
      },
      {
        title: '5. Render Final Master & Mix Audio Loudness',
        action: 'Batch render scenes via Remotion CLI or Lambda, duck background music moderately behind voice (12–14 dB gap so drums keep energy), and run automated decode + frame checks.',
        output: 'final-master.mp4 + SRT + chapter markers',
      },
    ],
    sampleConfig: `{
  "fps": 30,
  "resolution": [1920, 1080],
  "scenes": [
    {
      "id": "S01",
      "intent": "hook",
      "template": "Sub02-KineticCaption",
      "startSec": 0.0,
      "endSec": 4.2
    },
    {
      "id": "S02",
      "intent": "transition",
      "template": "H01-ZoomPush",
      "startSec": 4.2,
      "endSec": 7.2
    }
  ]
}`,
    relatedTemplates: ['karaoke-word-caption', 'zoom-push-transition', 'timeline-step-transition'],
  },
  {
    slug: 'sentence-to-motion-mapping',
    title: 'Semantic Sentence-to-Motion Grammar',
    eyebrow: 'Editorial System',
    targetKeyword: 'motion graphics storyboard framework explainer video',
    readingTime: '5 min guide',
    difficulty: 'Beginner',
    summary: 'Stop picking random transitions for every sentence. Map spoken semantics to a compact vocabulary of proven motion actions so visuals explain meaning effortlessly.',
    seoDescription: 'A practical framework that maps explainer video sentence types—hooks, comparisons, steps, quotes, and proof—to the right Remotion motion template.',
    steps: [
      {
        title: 'Hook / Opening Claim → Kinetic Emphasis',
        action: 'Use bold kinetic typography or a fast card flip to interrupt scroll within the first 2 seconds. Never waste the opening on slow fades.',
        output: 'Recommended: Kinetic Word Caption / 3D Card Flip',
      },
      {
        title: 'Process / Sequential Steps → Step Rail or Push List',
        action: 'Keep completed context visible in a top rail or corner badge so viewers always know where they are in a 3–5 step workflow.',
        output: 'Recommended: Step Progress Bar / Shrink to Corner',
      },
      {
        title: 'Comparison / Myth vs Reality → Split or Flip',
        action: 'Anchor both options spatially (left old vs right new, or front myth vs back truth) and hold the settled contrast long enough to compare (~6–9s).',
        output: 'Recommended: Split Screen Dock / 3D Card Flip',
      },
      {
        title: 'Conclusion / Punchline → Quote Freeze Card',
        action: 'Slow down visual churn on conclusions. Frame the takeaway cleanly with one accent highlight and hold steady for 4–8 seconds.',
        output: 'Recommended: Editorial Pull-Quote Card',
      },
    ],
    sampleConfig: `// Rule of thumb for hold durations (explainer videos)
export const HOLD_TARGETS_SEC = {
  standardInfoCard: [3, 6],
  comparisonSplit: [6, 9],
  conclusionOrBigMetric: [6, 12],
  denseScreenRecording: [6, 9],
};`,
    relatedTemplates: ['split-screen-dock', 'card-flip-3d-transition', 'quote-gold-card'],
  },
  {
    slug: 'claude-code-codex-remotion-automation',
    title: 'Coding-Agent Video Automation (Claude Code / Codex + Remotion)',
    eyebrow: 'Agentic Workflow',
    targetKeyword: 'claude code remotion automated video workflow',
    readingTime: '7 min guide',
    difficulty: 'Intermediate',
    summary: 'Combine coding agents with typed Remotion component libraries and FFmpeg gates to produce brand-safe motion graphics deterministically—without generative video hallucinations.',
    seoDescription: 'How to wire Claude Code or Codex CLI with Remotion React templates and FFmpeg checks for deterministic AI video editing automation.',
    steps: [
      {
        title: '1. Constrain the Agent to Typed Templates',
        action: 'Instead of letting an LLM invent CSS layout from scratch every run, give it a JSON catalog of tested Remotion components with explicit props and frame durations.',
        output: 'Typed component registry + props schema',
      },
      {
        title: '2. Separate Expensive AI Media from Free Code Motion',
        action: 'Reserve metered AI video generation (Veo/Kling/Sora) only for hero A-roll or metaphors. Route title cards, captions, charts, and transitions to free local Remotion renders.',
        output: '70–90% lower per-video API cost',
      },
      {
        title: '3. Enforce One-Segment Approval Before Full Batch',
        action: 'Have the coding agent emit Scene 01 and run automated frame checks first. Expand to Scenes 02–N only after layout, pacing, and sound cues are locked.',
        output: 'Zero wasted full-video re-renders',
      },
      {
        title: '4. Automate Static Checks & Build Gates',
        action: 'Block renders automatically if any prop contains missing copy, constant fake camera frames, unmounted overlays, or clipped safe zones.',
        output: 'CI-style video QA pipeline',
      },
    ],
    sampleConfig: `# Example agent loop command
codex exec "Read scene-plan.json and timing.json.
Map every beat strictly to an approved template ID from catalog.json.
Do not invent external asset URLs.
Render S01 preview at 30fps and report any safe-zone overflow."`,
    relatedTemplates: ['zoom-push-transition', 'bullet-ticker-caption', 'pop-highlight-caption'],
  },
  {
    slug: 'screen-recording-focus-handoffs',
    title: 'Zero-Cut Screen Recording & Focus Zoom Playbook',
    eyebrow: 'Tutorial Craft',
    targetKeyword: 'remotion screen recording zoom animation tutorial',
    readingTime: '5 min guide',
    difficulty: 'Intermediate',
    summary: 'Replace jarring jump cuts on software tutorials with smooth 0.5-second focus zooms, persistent corner context, and crisp spatial handoffs.',
    seoDescription: 'Turn boring software screen recordings into polished tutorial videos with timed zoom pushes, split-screen docks, and readable highlight pauses.',
    steps: [
      {
        title: '1. Start Wide, Push Fast, Hold Still',
        action: 'Open on the full UI for spatial context, push into the target region in ~0.45–0.6s using ease-out/smoothstep, then hold perfectly still while explaining. Avoid slow continuous drifting zooms longer than 1.5s.',
        output: 'Calm, sharp reading windows',
      },
      {
        title: '2. Hand Off Objects Across Cuts',
        action: 'Shrink the finished slide or UI capture into a corner badge while expanding the next step so viewers maintain mental orientation.',
        output: 'Higher tutorial comprehension',
      },
      {
        title: '3. Never Repeat Full Subtitles in Headline Cards',
        action: 'Keep on-screen cards strictly to structural labels, status values, or commands. Let bottom captions carry the full spoken sentence.',
        output: 'Zero visual clutter',
      },
    ],
    sampleConfig: `// Clean tutorial push-zoom curve (no drift!)
const push = q(t, 0.75, 1.30); // ~0.55s push
const scale = mix(1.0, 1.75, push); // holds steady at 1.75 after 1.30s`,
    relatedTemplates: ['card-to-full-expand', 'shrink-to-corner-handoff', 'split-screen-dock'],
  },
  {
    slug: 'pre-render-motion-qa-audit',
    title: 'Pre-Render Motion QA & Readability Gate',
    eyebrow: 'Quality Control',
    targetKeyword: 'remotion video qa checklist automated editing',
    readingTime: '4 min guide',
    difficulty: 'Beginner',
    summary: 'A battle-tested 7-point automated and human inspection checklist that catches overlapping captions, constant fake zooms, audio clipping, and rushed holds before publishing.',
    seoDescription: 'Use this practical 7-point Remotion video QA checklist to audit automated AI edits for pacing, safe zones, audio levels, and motion readability.',
    steps: [
      {
        title: '1. Check Constant-Frame / Dead-Slide Traps',
        action: 'Audit code so no scene passes a hardcoded frame number to a zoom/transition component or leaves a dense static screenshot untouched beyond 8 seconds.',
        output: 'PASS: Real animated frame bindings',
      },
      {
        title: '2. Verify Mobile Safe Zones (9:16 & 16:9)',
        action: 'Confirm bottom captions stay clear of YouTube Shorts / TikTok UI overlays (bottom 15–18%) and side action icons.',
        output: 'PASS: Zero clipped captions',
      },
      {
        title: '3. Audit Reading Speed (CPS / WPM)',
        action: 'Run SRT cues through the Pace Checker tool. Keep English captions under ~17–20 CPS (or highlight key terms cleanly) so viewers finish reading before the next cut.',
        output: 'PASS: Comfortable reading cadence',
      },
      {
        title: '4. Inspect Cut Points Frame-by-Frame',
        action: 'Sample 1 frame before a transition, the trigger frame, 3 frames after, and the hold frame to catch stray alpha flashes or layout shifts.',
        output: 'PASS: Clean zero-flash seams',
      },
    ],
    sampleConfig: `{
  "qaGates": {
    "maxContinuousPushSec": 1.5,
    "targetVoiceToBgmGapDb": [12, 14],
    "maxEnglishCps": 20,
    "requireRealFrameBinding": true,
    "requireOneSegmentPreview": true
  }
}`,
    relatedTemplates: ['bullet-ticker-caption', 'wipe-curtain-transition', 'split-reveal-transition'],
  },
  {
    slug: 'talking-head-audio-mix-and-sfx',
    title: 'Audio Mixing & SFX Rhythm Guide for Talking-Head Videos',
    eyebrow: 'Audio Craft',
    targetKeyword: 'youtube talking head audio mixing bgm db',
    readingTime: '5 min guide',
    difficulty: 'Beginner',
    summary: 'Bad sound ruins great motion. Keep voice crisp in front, leave a 12–14 dB gap to background music so rhythmic drums stay alive, and lead every transition with subtle real SFX.',
    seoDescription: 'Practical audio mixing guide for automated AI talking-head videos: target voice-to-BGM dB gaps, sidechain caution, and transition SFX timing.',
    steps: [
      {
        title: '1. Normalize Voiceover First (-14 to -16 LUFS)',
        action: 'Clean room noise and trim dead silence before layering music so automated subtitle cues stay locked to final speech pacing.',
        output: 'Consistent voice track ready for mixing',
      },
      {
        title: '2. Keep a 12–14 dB Voice-to-BGM Gap',
        action: 'Avoid aggressive sidechain ducking that crushes drum transients to zero. Leave music gently audible beneath speech for energy while keeping every word effortless to hear.',
        output: 'Groovy, broadcast-clear voice + BGM balance',
      },
      {
        title: '3. Lead Visual Cuts with Subtle 48kHz SFX',
        action: 'Trigger soft whoosh, click, or pop samples 2–4 frames ahead of key transitions and card entries—always quieter than speech peaks.',
        output: 'Tactile rhythm without ear fatigue',
      },
    ],
    sampleConfig: `{
  "audioTargets": {
    "voiceLufs": -14,
    "bgmGapBelowVoiceDb": [12, 14],
    "sfxSampleRateHz": 48000,
    "sfxLeadFramesAt30fps": 3
  }
}`,
    relatedTemplates: ['zoom-push-transition', 'karaoke-word-caption', 'glitch-snap-transition'],
  },
  {
    slug: 'programmatic-srt-to-video-architecture',
    title: 'Programmatic SRT-to-Video Architecture (Free Tools + Remotion)',
    eyebrow: 'System Design',
    targetKeyword: 'srt to video automation react remotion',
    readingTime: '6 min guide',
    difficulty: 'Intermediate',
    summary: 'Connect zero-upload browser SRT utilities directly to typed Remotion templates so scripts turn into frame-accurate bilingual videos with zero manual timeline dragging.',
    seoDescription: 'Step-by-step architecture for converting SRT subtitle files into frame-accurate bilingual React/Remotion videos automatically.',
    steps: [
      {
        title: '1. Validate Pace & Fix Sync in Browser First',
        action: 'Run raw English or Chinese SRT files through the free SRT Pace Checker to catch rushed cues (>20 CPS English) and apply millisecond offsets before rendering.',
        output: 'Cleaned SRT + Remotion timing JSON',
      },
      {
        title: '2. Align Bilingual Tracks (EN / ZH)',
        action: 'Use the Bilingual SRT Merger to generate dual-language cues with `fromFrame` and `durationInFrames` synced to your target FPS (24/25/30/60).',
        output: 'bilingual-cues.json',
      },
      {
        title: '3. Map Cues to Open-Source Templates',
        action: 'Feed each cue block to a CutKit template component (`Sub01`–`Sub06` for captions, `H01`–`H18` for scene handoffs) and preview Scene 01 before batch rendering.',
        output: 'Repeatable, brand-safe video pipeline',
      },
    ],
    sampleConfig: `// Direct output from /tools/bilingual-srt-tool/
{
  "fps": 30,
  "cues": [
    {
      "id": "cue-01",
      "fromFrame": 6,
      "durationInFrames": 66,
      "en": "Stop cutting every frame manually.",
      "zh": "别再一帧一帧手动剪辑了。"
    }
  ]
}`,
    relatedTemplates: ['pop-highlight-caption', 'karaoke-word-caption', 'window-dock-handoff'],
  },
  {
    slug: 'open-source-video-seo-flywheel',
    title: 'How to Grow an Open-Source Video Tool Site with Organic SEO',
    eyebrow: 'Growth Playbook',
    targetKeyword: 'open source developer tool seo traffic strategy',
    readingTime: '5 min guide',
    difficulty: 'Beginner',
    summary: 'Turn every open-source Remotion template and browser utility into a compounding traffic flywheel across Google Search, GitHub, YouTube Shorts, and AI answer engines.',
    seoDescription: 'A practical growth framework for open-source creator tool sites: interactive pages, zero-upload utilities, llms.txt GEO, GitHub backlinks, and ad-friendly monetization.',
    steps: [
      {
        title: '1. Keep Core Templates & Tools 100% Free & Open',
        action: 'Zero paywalls maximize shares, GitHub Stars, bookmarks, and natural backlinks—making every utility page stronger in Google Search.',
        output: 'Higher CTR, dwell time, and domain authority',
      },
      {
        title: '2. Pair Live Playgrounds with Short Demo Clips',
        action: 'Render 10–15 second preview clips directly from your templates for YouTube Shorts, X, and Reddit communities, linking back to the matching interactive page.',
        output: 'Brand searches + referral traffic + backlinks',
      },
      {
        title: '3. Add llms.txt & Structured Data for AI Search',
        action: 'Maintain clean `sitemap.xml`, `hreflang`, JSON-LD (`SoftwareSourceCode`, `HowTo`, `WebApplication`), and `/llms.txt` so AI engines cite your templates directly.',
        output: 'Dual Google SEO + AI Overview visibility',
      },
      {
        title: '4. Monetize Without Locking Users Out',
        action: 'Pair display ads (AdSense) on high-volume tool pages with non-intrusive developer affiliate links, GitHub Sponsors, and optional custom pipeline consulting.',
        output: 'Sustainable open-source revenue',
      },
    ],
    sampleConfig: `# Organic loop checklist
1. Ship interactive template / free browser tool
2. Publish matching GitHub README link + demo Short
3. Monitor Google Search Console impressions (14–28 days)
4. Expand winning clusters & monetize via Ads / Sponsors`,
    relatedTemplates: ['folder-open-transition', 'highlight-expand-transition', 'stack-peel-transition'],
  },
];

const exportSummary = {
  generatedAt: new Date().toISOString(),
  sourceLibraryTemplateCount: sourceTemplateCount,
  exportedTemplateCount: templatesOut.length,
  publishedTemplateCount: templatesOut.filter((t) => t.publishStatus === 'published').length,
  draftTemplateCount: templatesOut.filter((t) => t.publishStatus === 'draft').length,
  publishedPromptCount: curatedPrompts.filter((p) => p.publishStatus === 'published').length,
  draftPromptCount: curatedPrompts.filter((p) => p.publishStatus === 'draft').length,
  workflowCount: WORKFLOWS.length,
  licensePolicy: 'Only verified original templates and MIT-licensed prompts exported. Third-party proprietary sources, fonts, and audio assets are strictly excluded.',
};

if (!fs.existsSync(sourceLibPath) || !fs.existsSync(promptsPath)) {
  console.warn('Source motion library not found locally. Keeping existing src/data/*.generated.json untouched.');
  process.exit(0);
}

fs.writeFileSync(path.join(OUT_DIR, 'templates.generated.json'), JSON.stringify(templatesOut, null, 2));
fs.writeFileSync(path.join(OUT_DIR, 'prompts.generated.json'), JSON.stringify(curatedPrompts, null, 2));
fs.writeFileSync(path.join(OUT_DIR, 'workflows.generated.json'), JSON.stringify(WORKFLOWS, null, 2));
fs.writeFileSync(path.join(OUT_DIR, 'meta.generated.json'), JSON.stringify(exportSummary, null, 2));

console.log('Export complete:', JSON.stringify(exportSummary, null, 2));
