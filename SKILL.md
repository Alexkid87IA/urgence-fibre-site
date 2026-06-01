---
name: urgence-fibre-design
description: Use this skill to generate well-branded interfaces and assets for Urgence Fibre (emergency internet/fiber troubleshooting service), either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the `README.md` file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Quick map
- `README.md` — brand context, content/voice rules, visual foundations, iconography.
- `colors_and_type.css` — all tokens (colors, type, spacing, radii, shadows, motion). Import it.
- `assets/` — `logo-mark.svg` (color), `logo-mark-mono.svg` (currentColor).
- `preview/` — design-system reference cards (colors, type, spacing, components).
- `ui_kits/website/` — the interactive site vitrine + reusable JSX components.

## Essentials to respect
- **Voice:** French, vouvoiement, "nous/vous", short action-driven sentences,
  urgent but never alarmist. No emoji.
- **Color:** signal red `#E1322C` = urgency/CTA only; navy `#0C1E33` = trust/ink;
  green `#12894C` = resolved/online. Cool, slightly blue neutrals.
- **Type:** Archivo (display, 800/900), IBM Plex Sans (body), IBM Plex Mono
  (eyebrows, data, prices, status).
- **Icons:** Lucide, ~1.9px stroke. No emoji, no unicode-as-icon.
- **Imagery:** real photos only (cool/neutral). Use placeholders until supplied.
- **Motion:** subtle fades + short rises, `--ease-out`. No bounce. Only the
  "available now" status dot pulses.
