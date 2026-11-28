# VMI — Luxury Editorial Design System

อ้างอิงจาก [packages/design-tokens/src/index.ts](../packages/design-tokens/src/index.ts) และ `DESIGN.md`

## 1. Color Palette

| Token | Hex | Usage |
|---|---|---|
| Deep Midnight Navy | `#00283C` | Primary brand ink, primary CTAs, active indicators, footer headings |
| Crisp White | `#FFFFFF` | Primary page canvas, high-contrast negative space |
| Light Studio Grey | `#F2F2F2` / `#F7F7F7` | Product card photography backdrops, footer directory bands |
| Charcoal Ink | `#1A1A1A` | Body copy & editorial descriptions |
| Muted Slate | `#5A6570` | Secondary metadata, SKU references, subtitles |
| Architectural Hairline | `#E5E7EB` | `1px` crisp dividers and bordered frames |

> Note: Gold tones are reserved strictly for product photography/packaging, never generic gold UI buttons.

## 2. Geometry & Surface Rules

- **Border Radius**: `0px` sharp architectural framing across cards, buttons, inputs, drawers, and modals.
- **Elevation**: Flat editorial layering (`shadow-none`) relying on hairline borders and generous whitespace instead of drop shadows.
- **Typography**: Editorial serif display headings paired with crisp geometric sans-serif navigation, labels, and tabular numeric pricing (`THB`).

## 3. Motion & Responsiveness (GSAP + ScrollTrigger)

- Scroll-linked narrative reveals and staggered product shelves use GSAP (`ScrollTrigger`).
- All GSAP timelines are scoped inside `gsap.matchMedia()` so users with `prefers-reduced-motion: reduce` receive immediate, accessible static states.
- Header navigation adapts cleanly on scroll with subtle backdrop transitions and full-width Top Curtain Language Overlay (`🌐 EN | TH`).
