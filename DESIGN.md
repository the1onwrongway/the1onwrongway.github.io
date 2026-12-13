# DESIGN.md — Infrastructure Architect Portfolio

## Phase 1: Three Concepts (from different territories)

### Concept A — The Pipeline (Territory 2: Material of the Profession)
**Idea:** The site *is* a data pipeline. Every section is a stage (Ingest → Process → Store), and the visitor's scroll drives data through it. "Behind the curtain" made literal: you're inside the pipe watching the architecture work.
- **Anchor:** Real work is distributed stream processing, batch pipelines, storage engines.
- **Layout:** Vertical flow = pipeline stages. Each project card = a processing node. Hover = inspect the event at that node.
- **Motion verb:** "Flow like a stream" — continuous, pressure-driven, backpressure-aware.
- **Signature moment:** Scroll scrubs a live event through the pipeline: ingestion buffer fills → Flink operator processes → TimescaleDB row appears. Real code paths, not animation.
- **Screenshot:** A single event highlighted mid-pipeline, with live metrics on the sides (throughput, latency, lag).
- **Scores:** Originality 5 / Fit 5 / Feasibility 4 / Portability 2 = **16**

---

### Concept B — The Observatory (Territory 4: How They Work)
**Idea:** A systems observatory. The site is a live dashboard of distributed infrastructure — topology graph, flame graphs, distributed traces. Visitor = on-call engineer. Community = other engineers sharing the same view.
- **Anchor:** Real practice: on-call, observability, distributed tracing, team dashboards.
- **Layout:** Top bar = system health (green/red). Left rail = service map. Center = active trace. Right = logs/metrics. Not a portfolio layout — a monitoring console.
- **Motion verb:** "Tick like a heartbeat" — rhythmic, precise, alert-driven.
- **Signature moment:** Click a service in the topology → the distributed trace expands as a waterfall, each span a real project. Hover a span → see the code/logic.
- **Screenshot:** Dark control room aesthetic. Topology graph with one trace highlighted in cyan, waterfall below.
- **Scores:** Originality 4 / Fit 4 / Feasibility 3 / Portability 3 = **14**

---

### Concept C — The Contrarian Path (Territory 1: Name/Identity — "the1onwrongway")
**Idea:** The handle says it: going against the flow. The site flows *backwards* — right-to-left, bottom-to-top, inverse scroll. The "wrong way" reveals the architecture everyone else hides. Community = fellow contrarians.
- **Anchor:** The GitHub handle "the1onwrongway" — a deliberate choice, not random.
- **Layout:** Horizontal scroll (RTL). Sections appear from the right. Hero at the *end* (you scroll to find it). Footer at the top.
- **Motion verb:** "Resist like backpressure" — push against the expected direction, snap when released.
- **Signature moment:** Scroll left (wrong way) → pipeline stages reveal in reverse: Storage → Compute → Ingestion. The "aha" when you realize the flow.
- **Screenshot:** RTL layout, cyan trace moving right-to-left against a grid, "SYSTEM STATUS: FLOW REVERSED" in corner.
- **Scores:** Originality 5 / Fit 3 / Feasibility 3 / Portability 1 = **12**

---

### SELECTED: Concept A — The Pipeline

**Reason:** Strongest fit to the actual work (data pipelines), highest feasibility with GSAP + ScrollTrigger, carries through every page (home → case study → 404), and the "behind the curtain" metaphor is literal, not decorative. Portability 2 means it's specific to a data engineer — exactly the goal.

---

## Concept Card (Phase 1 Final)

**Idea:** The site is a data pipeline. Scroll drives events through Ingestion → Compute → Storage. Projects are processing nodes. The community section is the control plane.

**Metaphor:** Distributed stream processing architecture — Kafka → Flink → TimescaleDB/ClickHouse — made visible and interactive.

**Signature:** Scroll-scrubbed event flow. A single synthetic event enters at the top, passes through each project (node), transforms, and lands in storage. Real topology, real metrics, real code paths.

**Emotion:** Technical mastery, clarity, the satisfaction of seeing a complex system work.

**Motion verb:** **Flow like a stream** — continuous, pressure-driven, backpressure-aware. Not "smooth" — *flow* has physics: acceleration, resistance, queue buildup, release.

**Screenshot:** A single cyan event mid-pipeline, highlighted in the Flink operator, with live throughput/latency/lag metrics on the sides. The rest of the pipeline dimmed but visible.

---

## Phase 2: Art Direction System

### Palette (derived from the pipeline world)
| Role | Hex | Source |
|------|-----|--------|
| `ground` | #0A0A0A | Server rack / terminal background |
| `ink` | #EDEDED | Monospace terminal text |
| `muted` | #707070 | Disabled metrics, secondary labels |
| `line` | #1A1A1A | Hairlines, borders, panel dividers |
| `accent` | #00E6FF | Cyan — link/trace color in Datadog/Grafana |
| `curtain` | #0D0D0D | Slightly lighter for transition panels |
| `warning` | #FF6B35 | Amber — backpressure, lag alerts |
| `critical` | #FF3366 | Red — pipeline failure, data loss |

**Rationale:** Not a "dark mode portfolio" — a *terminal/observability* palette. Cyan is the trace color. Amber/red are real alert levels. No purple, no gradients unless the concept demands (it doesn't).

---

### Typography
| Role | Font | Source | Weights |
|------|------|--------|---------|
| `display` | **Supreme** | Fontshare | 400, 700 |
| `body` | **Space Grotesk** | Google Fonts | 300, 400, 700 |
| `mono` | **JetBrains Mono** | Google Fonts | 400, 500 |

**Why:**
- Supreme: tall x-height, sharp, technical — reads like system type at display sizes
- Space Grotesk: technical grotesk, good at small sizes, pairs with Supreme
- JetBrains Mono: code, metrics, trace IDs — the *only* mono on the site

**Fluid Scale (from engine.md, adjusted):**
```
--t-mega: clamp(3.5rem, 1rem + 12vw, 14rem);   // Hero: "PIPELINE"
--t-xl:   clamp(2.25rem, 1.2rem + 4vw, 5rem);   // Section titles
--t-l:    clamp(1.5rem, 1.1rem + 1.5vw, 2.5rem); // Project titles
--t-m:    clamp(1.125rem, 1rem + 0.5vw, 1.375rem); // Body large
--t-body: clamp(1rem, 0.95rem + 0.2vw, 1.125rem);  // Body
--t-s:    0.875rem;  --t-xs: 0.75rem;             // UI, captions
```

**Display settings:**
- Tracking: -0.035em at mega, -0.02em at xl, 0 at body
- Line-height: 0.9 for mega/xl (all caps), 1.1 for l, 1.5 for body
- `text-wrap: balance` on all headings
- Tabular nums on all metrics: `font-variant-numeric: tabular-nums`

---

### Grid & Rhythm
- **12-column grid**, fluid gutter: `--gutter: clamp(1.5rem, 1rem + 2vw, 3rem)`
- **Outer margins = gutter**
- **Three strong vertical lines:** col 1 (labels/meta), col 5 (content start), col 9 (content end/metrics)
- **Section rhythm (4 moods, assigned deliberately):**
  - `tight` (8u): Pipeline stages, metrics rows
  - `normal` (16u): Project cards, community cards
  - `airy` (28u): Hero, case study hero
  - `full` (100svh): Pipeline visualization stage

---

### Shape
- **Radius: 0px** — sharp, technical, terminal-like
- **Borders:** 1px `var(--line)` — hairlines only
- **No shadows, no blur, no glassmorphism**

---

### Motion Language
| Ease | Use |
|------|-----|
| `ease.out` (expo.out) | Entrance, reveals, event flow |
| `ease.inOut` (expo.inOut) | Curtain transitions, stage changes |
| `ease.soft` (power3.out) | Hover, press, micro-interactions |
| `ease.spring` (back.out(1.6)) | **Never** — no playful pops in a pipeline |

**Durations:**
- Hover/press: 0.3s
- Text line reveal: 1.1s, stagger 0.07s
- Block reveal (clip): 1.3s
- Curtain transition: 0.9s each way
- Loader: 1.1s floor, 2.6s cap (real progress)
- Scroll-scrubbed event flow: scrub 0.8 (feels like backpressure)

---

### Composition Plan (ASCII wireframes per section)

#### HOME — Hero (Poster + Full-bleed Pipeline)
```
┌─────────────────────────────────────────────────────────────┐
│  MILAN GABRIEL — DATA SYSTEMS          SYS_STATUS: OPERATIONAL │  ← corner frame
│                                                               │
│  ████████████████████████████████████████████████████████████  │  ← mega type
│  P I P E L I N E                                              │
│                                                               │
│  Architecting distributed backbones.                          │  ← t-m statement
│  Real-time. Massive scale. Zero fluff.                        │
│                                                               │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │  ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │  ← pipeline viz
│  │  █ EVENT █──────►█ PROCESS █──────►█ STORE █             │  │  (sticky stage)
│  │  ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │  │
│  └─────────────────────────────────────────────────────────┘  │
│                                                               │
│  SCROLL TO DRIVE EVENTS          [WORK] [COMMUNITY] [CONTACT] │  ← nav
└─────────────────────────────────────────────────────────────┘
```

#### HOME — Featured Infrastructures (Index List — Pipeline Nodes)
```
┌─────────────────────────────────────────────────────────────┐
│  FEATURED INFRASTRUCTURES                    TOPOLOGY // 01  │
│  ─────────────────────────────────────────────────────────   │
│                                                               │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │ LEAD DATA ENGINEER    Space Telemetry & Orbital Tracking│  │  ← card = node
│  │ Real-time stream processing from LEO satellite arrays.  │  │
│  │                                                         │  │
│  │ [100k ev/s]  [<50ms]  [99.999%]        [VIEW ARCH] ▸   │  │
│  │                                                         │  │
│  │  INGESTION: Kafka + gRPC    │  COMPUTE: Flink          │  │
│  │  STORAGE: TimescaleDB       │  (expands on click)      │  │
│  └─────────────────────────────────────────────────────────┘  │
│                                                               │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │ DATA INFRA ARCHITECT  Distributed Retail Forecasting    │  │
│  │ Scalable batch pipeline across 1,200 POS endpoints.     │  │
│  │                                                         │  │
│  │ [12TB/day]  [4x speedup]  [Zero downtime] [VIEW ARCH] ▸│  │
│  └─────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

#### HOME — Community & Ecosystem (Control Plane — Asymmetric Pair)
```
┌─────────────────────────────────────────────────────────────┐
│  COMMUNITY & ECOSYSTEM                         CONTROL // 02 │
│  ─────────────────────────────────────────────────────────   │
│                                                               │
│  ┌──────────────────────┐  ┌──────────────────────────────┐  │
│  │  ██████████████████  │  │  OPEN SOURCE CONTRIBUTOR     │  │
│  │  █  TOPOLOGY   █     │  │  Data Engineering Community  │  │
│  │  █   GRAPH     █     │  │  2024 — Present              │  │
│  │  █  (GL/Canvas)█     │  │  Authoring docs, reviews,    │  │
│  │  ██████████████████  │  │  DB connectors.              │  │
│  └──────────────────────┘  └──────────────────────────────┘  │
│                                                               │
│  ┌──────────────────────┐  ┌──────────────────────────────┐  │
│  │  ██████████████████  │  │  TECH SPEAKER & MENTOR       │  │
│  │  █  METRICS    █     │  │  Local Tech Meetups          │  │
│  │  █  PANEL      █     │  │  2023 — Present              │  │
│  │  ██████████████████  │  │  Pipeline design workshops,  │  │
│  └──────────────────────┘  │  data observability advocacy.│  │
│                             └──────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

#### CASE STUDY — Project Detail (Sticky Narrative)
```
┌─────────────────────────────────────────────────────────────┐
│  ← BACK TO PIPELINE                    SPACE TELEMETRY      │
│                                                               │
│  ┌─────────────────────────────────────────────────────────┐  │  ← sticky stage
│  │  ██████████████████████████████████████████████████████  │  │
│  │  █  PIPELINE TOPOLOGY — SCROLL TO TRACE EVENT FLOW    █  │  │
│  │  █  [KAFKA]──►[FLINK]──►[TIMESCALEDB]  ◄── LIVE EVENT █  │  │
│  │  ██████████████████████████████████████████████████████  │  │
│  └─────────────────────────────────────────────────────────┘  │
│                                                               │
│  CONTEXT                                                     │
│  Real-time stream processing handling distributed telemetry  │
│  from low-earth orbit satellite arrays. 100k events/sec,     │
│  sub-50ms latency, five-nines uptime.                        │
│                                                               │
│  IDEA                                                        │
│  Stateful Flink operators with RocksDB backend for exactly-  │
│  once processing. Custom windowing for orbital mechanics.    │
│                                                               │
│  CRAFT                                                       │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐                         │
│  │ SCHEMA  │ │ BACKPRES│ │ FAILOVER│   ← media frames        │
│  │ REGISTRY│ │ URE     │ │ TESTING │                         │
│  └─────────┘ └─────────┘ └─────────┘                         │
│                                                               │
│  OUTCOME                                                     │
│  Zero data loss during 3 satellite handovers. 40% cost       │
│  reduction vs prior Lambda architecture.                     │
│                                                               │
│  ─────────────────────────────────────────────────────────   │
│  NEXT: DISTRIBUTED RETAIL FORECASTING            [VIEW] ▸    │
└─────────────────────────────────────────────────────────────┘
```

#### 404 — Broken Pipe (Statement)
```
┌─────────────────────────────────────────────────────────────┐
│                                                               │
│                                                               │
│  ████████████████████████████████████████████████████████████  │
│  P I P E   B R O K E N                                        │
│  ████████████████████████████████████████████████████████████  │
│                                                               │
│  Event dropped at offset 0x7F4A2C1.                          │
│  Backpressure exceeded. Consumer lag: ∞                      │
│                                                               │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │  [REPLAY FROM CHECKPOINT]     [RETURN TO PIPELINE]      │  │
│  └─────────────────────────────────────────────────────────┘  │
│                                                               │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

---

### Genericness Test (Phase 2)
| Default Avoided | How This Design Differs |
|-----------------|------------------------|
| Centered hero over gradient blob | Hero = sticky pipeline stage, event flows on scroll |
| Three equal feature cards | Index list = pipeline nodes, asymmetric, expandable |
| Purple-blue AI gradients | Terminal/observability palette: cyan trace, amber warning, red critical |
| Cream + terracotta serif | Supreme + Space Grotesk + JetBrains Mono — all technical |
| Glassmorphism everywhere | 0px radius, hairline borders, no shadows |
| Eyebrow label above every heading | Only real labels: TOPOLOGY // 01, CONTROL // 02 |
| Decorative 01/02/03 | Section numbers = pipeline stage IDs |
| Hiding native cursor | Native cursor kept; GL topology reacts to pointer |
| 6-second loaders | Real progress (fonts + critical images), 1.1–2.6s |

---

## Phase 3: Implementation Plan

### Stack
- **Next.js 16 (App Router, TypeScript)** — existing project, already configured for static export
- **GSAP + Lenis** — already installed
- **OGL** — for pipeline topology WebGL (signature moment)
- **Static export → GitHub Pages** — `output: 'export'`, `images: { unoptimized: true }`

### Engine Setup (from engine.md)
```
src/engine/
  env.ts           ✅ (copy, adjust media queries)
  scroll.ts        ✅ (copy, Lenis on GSAP ticker)
  reveal.ts        ✅ (copy, data-split/reveal/parallax)
  loader.ts        ✅ (copy, real progress + custom exit)
  interactions.ts  ✅ (copy, magnetic + cursor follower)
  transition.ts    ✅ (copy, custom iris transition)
  index.ts         ✅ (copy, lifecycle core)
  gl/
    index.ts       WebGL pipeline topology (NEW)
    pipeline.frag  Shader for event flow
    pipeline.vert  Simple pass-through
  next.tsx         ✅ (adapter, already have pattern)
tokens.css         NEW — from art direction above
engine.css         ✅ (copy from engine.md)
```

### Global Motion (`src/motion/setup.ts`)
```ts
// Pipeline-specific:
// 1. Custom loader: counter = "OFFSET 0x000000" → hex offset increments
// 2. Transition: iris from click point, but panel = pipeline segment
// 3. Background: scroll-tinted (ground → curtain as pipeline depth increases)
// 4. Driver: startPipeline() — owns uEventProgress, uBackpressure, topology GL
```

### Pages to Build
| Route | Type | Key Features |
|-------|------|--------------|
| `/` | Home | Hero (sticky pipeline), Index list (pipeline nodes), Community (control plane) |
| `/work/[slug]` | Case Study | Sticky narrative, scroll-scrubbed topology, media frames |
| `/404` | Not Found | Broken pipe diagnostic, replay action |
| `sitemap.ts`, `robots.ts`, `icon.svg` | Config | SEO, metadata |

### Content File (`src/data/site.ts`)
Extend existing `content.ts` with:
- `site` object (name, role, url, description, email, socials, glPalette)
- `projects[]` with full case study bodies (context, idea, craft frames, outcome)
- `community[]` with richer data (links, specific contributions)

### Signature Moment: Pipeline Topology (WebGL)
- **Canvas:** Full-width in hero, sticky stage
- **Shader:** Renders pipeline as horizontal flow: Kafka → Flink → TimescaleDB/ClickHouse
- **Uniforms:** `uEventProgress` (0–1 per event), `uBackpressure` (queue depth), `uTime` (idle)
- **Interaction:** Pointer position → light source on topology; scroll → `uEventProgress`
- **Idle:** Slow event drift (`uTime * 0.1`), backpressure breathes
- **Fallback:** Static SVG topology (CSS `html:not(.gl-on)`)

### QA Loop (Phase 4)
```bash
# 1. Production build
npm run build && npx next start -p 4400

# 2. Audit (must be 0 FAIL)
node $SKILL/scripts/audit.mjs http://127.0.0.1:4400/

# 3. Shoot (crawl all pages, desktop + mobile + reduced motion + keyboard + hover)
node $SKILL/scripts/shoot.mjs http://127.0.0.1:4400/ --crawl --nav

# 4. Read .shots/summary.json, each report.json
# 5. Launch fresh critic subagent with critic brief
# 6. Fix top issues, repeat until all scores ≥ 8
```

---

## Placeholders & Assumptions (to replace)

| Placeholder | Location | What to Replace |
|-------------|----------|-----------------|
| `site.url` | `src/data/site.ts` | Production URL (e.g. `https://the1onwrongway.github.io`) |
| `site.email` | `src/data/site.ts` | Real contact email |
| `site.socials` | `src/data/site.ts` | Real GitHub, LinkedIn, etc. |
| Project `slug`, `client`, `year` | `src/data/site.ts` | Real project identifiers |
| Project `summary`, `body` | `src/data/site.ts` | Real case study copy |
| Project `cover.src` | `src/data/site.ts` | Real screenshots/architecture diagrams (or keep procedural) |
| Community `description`, `links` | `src/data/site.ts` | Real contribution links, talk recordings |
| OG image | `public/og.png` | Generate via `og.mjs` after content finalized |

---

## Critic Target
- **Design:** 8+ (every frame composed, type as image, rhythm varied)
- **Usability:** 8+ (instant orientation, mobile composed, 60fps, accessible hovers)
- **Creativity:** 8+ (pipeline concept drives layout/motion/signature)
- **Content:** 7+ (specific copy once placeholders replaced)
- **Developer areas:** 8+ each (semantics, animations, a11y, WPO, responsive, markup)

---

## Next Action
Start implementation: scaffold engine files, tokens.css, global motion, then pages.