# WORK_LOG.md

## Project Log

### Session: 2026-12-13
- **Design & Direction:**
  - `DESIGN.md`: Complete Awwwards-grade concept "The Pipeline" — site IS a data pipeline. Scroll drives events through Ingestion → Compute → Storage. Projects are pipeline nodes. Community = control plane. Motion verb: "Flow like a stream".
  - Palette: ground `#0A0A0A`, ink `#EDEDED`, muted `#707070`, line `#1A1A1A`, accent `#00E6FF`, curtain `#0D0D0D`, warning `#FF6B35`, critical `#FF3366`.
  - Typography: Supreme (Inter Tight) display + Space Grotesk body + JetBrains Mono data.
  - Zero radius, hairline borders, no shadows, no glassmorphism.

- **Architecture & Build:**
  - Framework: Next.js 16.5 (App Router, TypeScript) with static export for GitHub Pages.
  - Engine: Custom GSAP + Lenis motion engine (`src/engine/`) with scroll-triggered reveals, page transitions (iris from click point), loader with real progress, cursor follower, magnetic elements.
  - WebGL: OGL-based pipeline topology shader (`src/engine/gl/`) rendering live event flow through Kafka → Flink → TimescaleDB → ClickHouse with backpressure visualization, pointer-reactive glow, idle breathing.
  - Fonts: `next/font/google` — Inter Tight (display), Space Grotesk (body), JetBrains Mono (data).
  - Styling: Design tokens in `src/app/globals.css` (CSS variables), component classes, utility classes.
  - Static export: `output: 'export'`, `images: { unoptimized: true }` in `next.config.ts`.

- **Components Built:**
  - `src/components/PipelineHero.tsx` — Sticky hero with scroll-scrubbed WebGL pipeline visualization.
  - `src/components/PipelineNode.tsx` — Interactive project cards with expandable "System Topology" (Ingestion/Compute/Storage).
  - `src/components/ControlPlane.tsx` — Community section with topology viz + role cards + external links.
  - `src/components/Footer.tsx` — Minimalist technical footer with social links.
  - `src/components/Header.tsx` — Fixed corner frame nav with native cursor.
  - `src/components/Motion.tsx` — Engine boot wrapper.
  - `src/app/page.tsx` — Home page composing all sections.
  - `src/app/work/[slug]/page.tsx` — Case study pages with sticky GL hero, scroll-revealed sections, media frames, next-project link.
  - `src/app/not-found.tsx` — "PIPE BROKEN" 404 with replay/return actions.
  - `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/icon.svg` — SEO/metadata.
  - `src/data/site.ts` — Single source of truth for all content (projects, community, site metadata).

- **Production Build:** ✅ **PASSING** — Static HTML/CSS/JS export generated in `portfolio-next/out/` (8 routes: home, 404, robots, sitemap, 2 case studies).

---

## Resume Instructions (For Next Session)

When resuming this project after turning the laptop back on:

1. **Working Directory:**
   ```bash
   cd /Users/milangabriel/Downloads/the1onwrongway.github.io/portfolio-next
   ```

2. **To View the Demo Locally:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **To Rebuild the Static Export (for GitHub Pages):**
   ```bash
   npm run build
   ```
   The production-ready static files are placed in `portfolio-next/out/`.

4. **To Deploy to GitHub Pages (User Page: the1onwrongway.github.io):**
   ```bash
   # Option A: Use gh-pages package (recommended)
   npx gh-pages -d out --repo https://github.com/the1onwrongway/the1onwrongway.github.io.git
   
   # Option B: Manual - copy out/* to repo root and push
   # Ensure .nojekyll exists in out/
   ```

5. **QA Checklist (per Awwwards quality bar):**
   - Run production server: `npx next start -p 4400` (from `portfolio-next/`)
   - Audit: `node $SKILL/scripts/audit.mjs http://127.0.0.1:4400/` → must be 0 FAIL
   - Shoot: `node $SKILL/scripts/shoot.mjs http://127.0.0.1:4400/ --crawl --nav` → check `.shots/summary.json`
   - Target scores: Design 8+, Usability 8+, Creativity 8+, Content 7+, all Dev areas 8+

6. **Placeholders to Replace (in `src/data/site.ts`):**
   - `site.url` → production URL (e.g., `https://the1onwrongway.github.io`)
   - `site.email` → real contact email
   - `site.socials` → real GitHub, LinkedIn URLs
   - Project `cover.src` → real architecture diagrams (or keep procedural GL covers)
   - Community `links` → real PR URLs, talk recordings, workshop repos

7. **Next Planned Enhancements:**
   - Add scroll-driven pipeline topology on case study pages (currently static fallback).
   - Implement shared-element transition (project card → case study hero).
   - Add OG image generation (`node $SKILL/scripts/og.mjs`).
   - Particle/network background for control plane (community section).
   - Keyboard navigation enhancements for pipeline nodes.