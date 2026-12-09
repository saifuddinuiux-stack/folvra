# Folvra — The Commission · page brief

Source: <https://threeui.com/folvra> (design served from
<https://threeui.com/landing-pages/folvra.html>)
Local route: `/` (<http://localhost:4173/>)
Captured: 8 December 2026, desktop 1440×900 and mobile 390×844.

## What it is

A studio-commission landing page set on parchment. A human hand passes an ochre
purse to a mechanical hand; the commission then unfolds as a ledger story:

1. Hero — "The Commission", material switcher (Steel / Clockwork / Porcelain).
2. Workflow — advance lands in the studio ledger.
3. Studio register — six folios.
4. Ledger — Studio ledger demo (quarters, balance/receipts/invoice, currency,
   job budgets, suppliers).
5. Letters — studio letter carousel.
6. Working methods — four numbered plates.
7. Cash flow — client deposit to crew payment, coin stage.
8. One edition — September journal / commission milestones.
9. Season totals — tilt the balance slider.
10. Field notes — studio quote carousel.
11. Contact — "Let's talk" + START A CONVERSATION.
12. Colophon footer — "Both of you." + link directory + socials.

## Layout map (1440×900)

| # | Section | id | Top (px) | Height (px) |
|---|---------|----|---------:|------------:|
| 1 | Hero story | `home` | 0 | 2250 |
| 2 | Workflow | — | 68 (inside hero) | 832 |
| 3 | Studio register | — | 2391 | 661 |
| 4 | Ledger | `platform` | 3193 | 2313 |
| 5 | Letters | `letters` | 5647 | 677 |
| 6 | Working methods | `methods` | 6465 | 1091 |
| 7 | Cash flow | `transfers` | 7697 | 893 |
| 8 | One edition | `edition-journal` | 8731 | 856 |
| 9 | Season totals | `numbers` | 9728 | 867 |
| 10 | Field notes | `company` | 10736 | 799 |
| 11 | Contact | `get-started` | 11677 | 983 |
| 12 | Footer | `colophon` | 12749 | 1275 |

Scroll container: `main.page` (14024 px at 1440×900, 12120 px at 390×844).
Root wrapper: `.gallery-wall`.

## Design tokens

- Paper `#efe2c8`, sheet `#f9eed7`, ink `#2c241b`, body ink `#514537`,
  muted `#695841`, rule `#cdbb98`, selection `#cfb57f`.
- Display: **Geist Serif** 400, tight tracking (`-0.045em`).
- UI/body: **Geist Sans** 100–900 (body set in the serif; labels in the sans).
- Mono labels: **Geist Mono** 100–900, uppercase, `0.055em` tracking.
- Script: **Allura** (edition stage names).
- Layout is container-query based (`container-type: inline-size`; `cqw` units),
  so the page scales fluidly with the content width.

## Assets

- 149 files in `public/assets/media/` (AVIF 37, WebP 112), downloaded from the
  page's own CDN. Local names preserve source hashes; 11 large PNGs were
  converted to WebP and 22 files re-encoded through a size/pixel-diff gate.
- 4 fonts in `public/assets/fonts/` (Geist Sans, Geist Serif, Geist Mono,
  Allura). Duplicate unhashed font copies from the capture were removed.
- Mapping of every source URL to its local path: `assets-map.json`.

## Motion and interaction

- **Locomotive Scroll 1.3.27** with Lenis options
  `{ lerp: 0.13, smoothWheel: true, syncTouch: false }` on `.page`.
  Reduced motion destroys it and removes `has-locomotive`.
- **Three.js ink/pigment shader** on the hero and painted scenes: cursor-driven
  colour reveal over the etched artwork, split-brush material windows, coin
  stage.
- Scroll-driven **ink reveals** (`ink-title`, `press-reveal`, `motion-in`,
  `waiting` → `placing`), sticky chapter plates, journal rule and shift
  custom properties.
- Hero material radio group swaps Steel / Clockwork / Porcelain sources.
- Ledger demo: Q3/Q2/Q1, Balance / Receipts / Invoice, currency menu
  (USD/EUR/GBP/JPY/CAD), budget tabs (Print/Film/Audio), favourite star,
  three pause controls.
- Letters and field-notes carousels (buttons + keyboard).
- Coin spin buttons, balance tilt slider, edition milestone radios.
- Demo / Inquire `<dialog>` forms; inquiry draft saved to `localStorage`
  (`folvra-project-inquiry`).
- Keyboard walkthrough (`P`) — hidden `.tour-trigger`, 33-second auto-scroll.
- Mobile menu under 720 px.

## Fidelity checks

Playwright + local Chrome, 1440×900 and 390×844, identical scroll positions,
fonts settled, pointer parked at (5,5):

- 22 of 24 section captures: **0.00%** pixel difference against the source.
- Remaining two: cash-flow coin stage 1.78% (desktop) / 0.20% (mobile) —
  time-based coin animation frame, not layout.
- Hero: 0.10–0.16% (canvas ink frame timing).
- Identical `scrollHeight` (14024 / 12120), 11 sections, 71 images, 8 canvases,
  0 broken assets, no console errors.

## Deliberate differences

- Removed the ThreeUI preview shell (the outer `/folvra` iframe page with its
  “Copy Prompt” bar and analytics). The page itself is unchanged.
- Kept the hidden “Play walkthrough · P” control because the page script binds
  it; it is not visible until keyboard-focused.
- Social links point to the platform home pages, exactly as in the source.
- Local asset URLs, local font filenames and prettier formatting are the only
  code edits. No visual or behavioural code was re-authored.
