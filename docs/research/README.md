# Research notes

The local build was produced from the published Folvra page at
`https://threeui.com/landing-pages/folvra.html` (the page ThreeUI renders inside
`https://threeui.com/folvra`).

Method:

1. Captured the full standalone page and its inline styles/scripts.
2. Downloaded every referenced media file (153) and the four fonts.
3. Rewrote every source URL to `assets/media/<source-hash>.<ext>` and the fonts
   to `assets/fonts/<family>.woff2`.
4. Split the inline CSS and JS into editable files, kept the exact cascade and
   execution order, and formatted HTML/CSS/JS with Prettier.
5. Removed the ThreeUI preview shell and its analytics, wrote a clean document
   head, and kept the page markup, styles and behaviour intact.
6. Ported the page to Astro (`src/pages/index.astro`, static output) with the
   original assets under `public/`. Styles and scripts stay verbatim at runtime;
   only a build-time minify pass touches `dist/`.
7. Optimised delivery: re-encoded 22 images through a size/pixel-diff gate,
   converted 11 PNGs to lossless WebP, removed duplicate fonts, added image
   decode hints, preloaded the LCP seal and inlined the opening stylesheet.
8. Verified against the live source with Playwright screenshot diffs at desktop
   and mobile widths (see `page-brief.md`).

Files:

- `page-brief.md` — section map, tokens, interactions and fidelity evidence.
- `assets-map.json` — source CDN URL → local asset path for all 153 files.
