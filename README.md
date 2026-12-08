# Folvra — The Commission

A pixel-faithful, self-contained build of the **Folvra — The Commission** landing page
(originally published at `https://threeui.com/folvra`). All imagery, fonts, styles and
interaction code are stored locally so the page runs offline and deploys as a static site.

![Folvra hero](docs/screenshots/desktop-hero.jpg)

## Live

- **Cloudflare Pages:** <https://folvra.pages.dev>
- **GitHub Pages:** <https://saifuddinuiux-stack.github.io/folvra/>
- **GitHub repo:** <https://github.com/saifuddinuiux-stack/folvra>
- **Local:** <http://localhost:4173>

## Run locally

```bash
npm run dev
```

Open <http://localhost:4173>.

## Structure

```
index.html              Page shell, meta and script order
src/styles/opening.css  Opening progress stroke
src/styles/media.css    Localised media custom properties used by the ink shaders
src/styles/site.css     Full visual system: typography, layout, ink/paper effects
src/scripts/preload.js  Cross-origin-aware image preloader
src/scripts/opening.js  Opening-state lifecycle
src/scripts/media.js    Reads media custom properties for canvas textures
src/scripts/locomotive.js  Locomotive Scroll 1.3.27 (smooth scrolling)
src/scripts/app.js      Page behaviour: hero pigment shader, ink reveals, ledger demo,
                        carousel, sticky milestones, cursor and walkthrough tour
assets/media/           All source imagery (AVIF / WebP / PNG)
assets/fonts/           Geist Sans, Geist Serif, Geist Mono, Allura
docs/research/          Section map, interaction notes, asset map
```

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

## Verification

Compared against the live source with Playwright at 1440×900 and 390×844 at
identical scroll positions:

- 22/24 captures are pixel-identical (**0.00%** difference).
- The two remaining captures differ only in a time-based coin animation frame
  (1.78% desktop / 0.20% mobile).
- Same document heights (14024 px desktop, 12120 px mobile), 11 sections, 71
  images, 8 WebGL canvases, no broken assets, no console errors.

Full section map and evidence: [`docs/research/page-brief.md`](docs/research/page-brief.md).

## Deployment

All asset paths are relative, so the same build works at a domain root
(Cloudflare Pages) and under a sub-path (GitHub Pages project site).

```bash
npm run build    # copy index.html, assets and src into dist/
npm run deploy   # build and upload dist/ to Cloudflare Pages
```

On Cloudflare Pages (Git integration) use:

- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: `/`

GitHub Pages is enabled from `main` at the repository root.

## Credits

Design and original implementation: ThreeUI (Folvra scene). This repository is a
self-hosted reference build for local development and study. Fonts: Geist (Vercel),
Allura (Google Fonts, OFL). Three.js (MIT) and Locomotive Scroll (MIT).
