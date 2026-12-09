# Folvra — The Commission

A pixel-faithful Astro build of the **Folvra — The Commission** landing page
(originally published at `https://threeui.com/folvra`). Imagery, fonts, styles and
interaction code are stored locally; the page is a static Astro route with no
framework runtime.

![Folvra hero](docs/screenshots/desktop-hero.jpg)

## Live

- **Cloudflare Pages:** <https://folvra.pages.dev>
- **GitHub Pages:** <https://saifuddinuiux-stack.github.io/folvra/>
- **GitHub repo:** <https://github.com/saifuddinuiux-stack/folvra>
- **Local:** <http://localhost:4173>

## Run locally

```bash
npm install
npm run dev
```

Open <http://localhost:4173>. `npm run build` produces `dist/`; `npm run preview`
serves that build.

## Structure

```
astro.config.mjs           Static Astro config (no HTML compression, no toolbar)
src/pages/index.astro      The page: head, markup, inlined opening CSS
public/styles/opening.css  Opening progress stroke
public/styles/media.css    Media custom properties read by the ink shaders
public/styles/site.css     Full visual system: typography, layout, ink/paper effects
                           (all three are inlined and minified into the route)
public/scripts/preload.js  Cross-origin-aware image constructor
public/scripts/opening.js  Opening-state lifecycle
public/scripts/media.js    Resolves media custom properties for canvas textures
public/scripts/locomotive.js  Locomotive Scroll 1.3.27 (smooth scrolling)
public/scripts/app.js      Hero pigment shader, ink reveals, ledger demo, carousels,
                           sticky milestones, cursor and walkthrough tour
scripts/postbuild.js       Minifies CSS/JS in dist and writes Cloudflare headers
public/assets/media/       153 source images (AVIF / WebP / PNG)
public/assets/fonts/       Geist Sans, Geist Serif, Geist Mono, Allura
.github/workflows/         GitHub Pages build and deploy
docs/research/             Section map, interaction notes, asset map
```

All URLs are relative, so one build works at a domain root (Cloudflare Pages) and
under a repository sub-path (GitHub Pages project site).

## Sections

Hero (`#home`) · Workflow · Studio register · Ledger (`#platform`) · Letters ·
Working methods (`#methods`) · Cash flow (`#transfers`) · One edition · Season totals ·
Field notes · Contact (`#get-started`) · Colophon footer.

## Interactions

- Pointer-driven WebGL ink/pigment shader on the mechanical hand and human hand.
- Material switcher (Steel / Clockwork / Porcelain) with split-brush reveal masks.
- Scroll-driven ink reveals, sticky chapter plates and the edition journal.
- Ledger demo with quarter tabs, receipts/invoice panels, currency picker,
  job budgets and pause control.
- Draggable / arrow-key studio letter carousel and field-notes carousel.
- Demo and Inquire dialogs (draft saved to `localStorage`).
- Locomotive smooth scrolling with reduced-motion fallback.
- Hidden keyboard walkthrough (`P`) that tours the page in 33 seconds.

## Performance

The page is animation- and texture-heavy by design, so the work focused on
delivery and decode cost without changing a frame of the motion:

| Change | Effect |
| --- | --- |
| Astro static build | No client framework, one generated HTML route |
| JS minified at build (`app.js` 1.09 MB → 676 KB, Locomotive 61 → 39 KB) | −38% raw script bytes |
| CSS minified at build (`site.css` 166 KB → 130 KB) | −21% raw style bytes |
| 22 images re-encoded through a size / pixel-diff gate | −428 KB, 0.00% pixel change |
| 11 PNGs converted to lossless WebP | done inside the 22 above |
| 4 duplicate font files removed | −204 KB |
| `decoding="async"` on all 69 images, `fetchpriority="low"` on hidden material variants | shorter main-thread stalls |
| LCP seal preloaded at `fetchpriority="high"` | earlier hero paint |
| All CSS inlined and minified into the route | zero render-blocking stylesheets |
| Immutable cache headers for `/assets/*` | repeat views hit cache |

Media dropped from 5.46 MB to 4.84 MB and the desktop initial transfer from
4.02 MB to 3.55 MB. Lighthouse desktop (live Cloudflare URL) went from **78 to
82**, with LCP **3.1 s → 2.2 s** and CLS **0.013 → 0.009**. Mobile scores lower
(≈50) because the WebGL scene starts on the main thread; its cost is inherent to
the animation rather than to delivery.

## Verification

Compared against the live source with Playwright at 1440×900 and 390×844 at
identical scroll positions:

- **18 of 18** section captures are within animation-frame noise: 0.00% on every
  section except the hero (0.06%, canvas ink frame) and the coin stage (0.75%,
  time-based coin spin).
- Same document heights (14024 px desktop, 12120 px mobile), 11 sections, 71
  images, 8 WebGL canvases, no broken assets.
- The only console message is the source's own benign headless WebGL texture
  decode warning, present on both sites.
- Material switcher, Demo dialog, ledger scroll, invoice/currency controls and
  the mobile menu were re-tested after the Astro migration.

Full section map and evidence: [`docs/research/page-brief.md`](docs/research/page-brief.md).

## Deployment

```bash
npm run build    # astro build + minify dist
npm run deploy   # build and upload dist/ to Cloudflare Pages
```

**GitHub Pages** deploys automatically from `main` via
`.github/workflows/deploy.yml` (build `dist`, upload as a Pages artifact).

**Cloudflare Pages** is a direct-upload project:

- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: `/`

`npm run deploy` uploads `dist/` to the existing `folvra` project.

## Credits

Design and original implementation: ThreeUI (Folvra scene). This repository is a
self-hosted reference build for local development and study. Fonts: Geist (Vercel),
Allura (Google Fonts, OFL). Three.js (MIT) and Locomotive Scroll (MIT).
