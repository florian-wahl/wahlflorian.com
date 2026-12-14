# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start development server at localhost:3000
npm run build     # Production build (static export to /out)
npm test          # Run tests (TypeScript compile + Node test runner)
npm start         # Start production server
```

The `postbuild` script runs automatically after `build` to generate `sitemap.xml`.

To run a single test file:
```bash
node --test utils/imageOptimization.test.ts
```

## Architecture

**Next.js 15 static export** (Pages Router, not App Router). Configured with `output: 'export'` in [next.config.js](next.config.js), which means no API routes, server-side rendering, or Next.js Image optimization. The site deploys to GitHub Pages via GitHub Actions.

### Data Flow

All site content lives in [constants/data.ts](constants/data.ts) — a single source of truth for experience, articles, conference talks, social links, and other structured data. TypeScript interfaces enforce the schema. Components import directly from this file; updating content means editing only `data.ts`.

### Key Patterns

- **Page wrapper:** [components/ContainerBlock.tsx](components/ContainerBlock.tsx) handles SEO metadata (meta tags, OG tags, canonical URLs) and wraps every page. When `customMeta.type === "article"` it also emits a `BlogPosting` JSON-LD block for Google rich results. Always pass `image`, `date`, and `type: "article"` in `customMeta` on article pages.
- **Images:** Next.js `<Image>` is disabled for static export, so pages use plain `<img>` with explicit `width`/`height`. The hero headshot is `public/headshot.webp` (800×800), shown as a 112px window portrait with `fetchPriority="high"`. [utils/imageOptimization.ts](utils/imageOptimization.ts) keeps the lazy-loading helpers and their tests.
- **Share cards:** [tools/og-cards.js](tools/og-cards.js) renders 1200×630 PNGs in the design system's dark theme with `satori` + `@resvg/resvg-js` — `public/og/<slug>.png` per post and `public/og/default.png` for everything else. It runs via `predev`/`prebuild`; `public/og/` is gitignored build output, never hand-edit. `ContainerBlock` turns any `/`-relative `image` into an absolute `https://wahlflorian.com` URL for `og:image`, `twitter:image` and JSON-LD (OG requires absolute URLs).
- **Analytics:** [utils/analytics.ts](utils/analytics.ts) wraps GA4 event tracking. Google Analytics is injected in [pages/_app.tsx](pages/_app.tsx) via `NEXT_PUBLIC_GA_MEASUREMENT_ID`.
- **Theming:** `next-themes` sets `data-theme` on `<html>`; the design-system CSS variables switch on it, so components need no `dark:` variants. Dark is the default theme and system preference is ignored.
- **Browserslist:** `package.json` targets Chrome/Edge 92+, Firefox 90+, Safari 15.4+ to avoid unnecessary ES2019–2022 polyfills in the production bundle.
- **Fonts:** Jersey 10, Atkinson Hyperlegible, VT323 and JetBrains Mono are hosted Google Fonts, linked in [pages/_document.tsx](pages/_document.tsx). Share cards use the same faces from `@fontsource` packages.

## Design System

**[DESIGN.md](DESIGN.md) holds the rules; read it before changing anything visual.** The full brand book is the Design System artifact at https://claude.ai/artifact/GFToxcsQbpboijZJaEcEEg.

- **System:** pixel-art JRPG windows on the Sweetie-16 palette: square corners, 3px frames, hard zero-blur shadows, Jersey 10 / Atkinson / VT323 type lanes, dark by default.
- **Building blocks:** the `fw-` classes and tokens in [styles/ds/](styles/ds/) (copied verbatim from the artifact, never hand-edited), Tailwind colours mapped to those tokens in [tailwind.config.js](tailwind.config.js), and `Section` / `SectionHeader` in [components/ds.tsx](components/ds.tsx).
- **Icons:** [components/PixelIcons.tsx](components/PixelIcons.tsx) and the brand SVGs in [components/SocialLinks.tsx](components/SocialLinks.tsx). Solid pixel glyphs, no emoji. Bit the mascot lives in `public/mascot/` and is also the favicon.

## Blogging

Hosted blog posts are written as markdown files in [posts/](posts/) and served at `/articles/[slug]`.

**To publish a new post:**
1. Create `posts/my-post-slug.md` with this frontmatter:
   ```markdown
   ---
   title: "Post Title"
   date: "2025-03-01"
   description: "Short summary shown in the feed."
   coverImage: ""
   ---
   Content here...
   ```
2. Run `npm run build` — the post is automatically included in the feed and sitemap.

**How it works:**
- [lib/posts.ts](lib/posts.ts) reads markdown files at build time using `gray-matter` (frontmatter) and `marked` (HTML conversion)
- [pages/articles.tsx](pages/articles.tsx) uses `getStaticProps` to merge hosted posts with external articles from `userData.articles`, sorted newest-first
- [pages/articles/[slug].tsx](pages/articles/[slug].tsx) renders individual posts and passes `image`, `date`, and `type: "article"` to `ContainerBlock` to enable article-specific OG tags and `BlogPosting` JSON-LD
- Post body styling lives in the `.post-body` CSS block in [styles/globals.css](styles/globals.css)
- The sitemap includes `<lastmod>` dates sourced from each post's frontmatter `date` field

External linked articles are managed in [constants/data.ts](constants/data.ts) under `userData.articles`.

## CI/CD

Two GitHub Actions workflows in `.github/workflows/`:

- **`ci.yml`** — Runs on pull requests and all non-`main` branch pushes. Runs `npm test` and `npm run build` to validate that the branch compiles and builds cleanly.
- **`deploy.yml`** — Triggers on push to `main` (and manual dispatch). Runs tests, builds the static export, then deploys to GitHub Pages via `actions/deploy-pages`. Node 20 is used in both workflows.

The deploy workflow passes `BASE_PATH: /${{ github.event.repository.name }}` as an env var and reads `NEXT_PUBLIC_GA_MEASUREMENT_ID` from repository variables or secrets.

## Environment Variables

- `NEXT_PUBLIC_GA_MEASUREMENT_ID` — Google Analytics 4 measurement ID (set as a GitHub repository variable or secret for CI/CD)
