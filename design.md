# Jalandhar Fleets — Design System

A premium, minimal graphic-design portfolio. Inspired by elegant single-page designer sites: centered serif headlines, generous whitespace, alternating white / light-gray section bands, small uppercase eyebrow labels, neutral project showcases, and a dark serif-signature footer.

## Brand
- **Name:** Jalandhar Fleets
- **Discipline:** Multidisciplinary design studio — Branding, Illustration, UI/UX, Packaging, Motion.
- **Personality:** Refined, quiet confidence, editorial, premium. Not flashy.

## Color
Warm-neutral monochrome with a single restrained ink accent.

| Token | Value | Use |
|-------|-------|-----|
| `--paper` | `#FBFAF7` | Primary page background (warm off-white) |
| `--paper-2` | `#F3F1EC` | Alternating section band |
| `--ink` | `#1A1A18` | Primary text / dark footer |
| `--ink-soft` | `#3A3A36` | Body text |
| `--muted` | `#8A877E` | Secondary / captions / eyebrow |
| `--line` | `#E4E1D9` | Hairline borders |
| `--accent` | `#9A7B4F` | Refined brass/tan accent — links, underlines, small marks |
| `--card` | `#FFFFFF` | Cards on paper-2 bands |

Accent used sparingly: underlines, the index numerals, small dots, hover states. Never large fills.

## Typography
- **Display / Serif:** "Fraunces" (variable, editorial high-contrast serif) — headlines, the signature wordmark. Fallback Georgia.
- **Body / Sans:** "Inter Tight" — body, nav, labels, buttons. Generous line-height (1.7 body).
- **Eyebrow label:** Inter Tight, 11px, uppercase, letter-spacing 0.22em, color `--muted`.
- Headlines: large, tight leading (1.05), normal weight serif. Use italic Fraunces for accent words.

Scale: hero 64–88px, section title 40–52px, card title 22px, body 16–18px.

## Layout
- Max content width 1200px, centered. Wide gutters.
- Sections vertically generous: 120–160px padding desktop.
- Centered hero & section intros (eyebrow → serif headline → short sub).
- Work grid: 2-col asymmetric / staggered. Collections: gallery grid + right-side sticky filter rail.
- Hairline dividers (`--line`) between major blocks, thin and quiet.

## Components
- **Eyebrow**: uppercase tracked label with a short accent rule.
- **Buttons**: pill, ink fill (primary) / hairline outline (ghost). Subtle hover (slight bg shift, no bounce).
- **Project card**: neutral image on `--card`, caption row below (title left, category + index right). Image hover: gentle scale 1.03 + soft caption reveal.
- **Filter chip** (Collections): pill, outline default → ink fill when active.
- **Numerals**: two-digit index (01, 02…) in serif, accent color, used in lists.
- **Footer**: dark `--ink`, oversized Fraunces signature "Jalandhar Fleets", quiet link columns, fine print.

## Motion
- One orchestrated load: staggered fade-up reveals (Motion / framer-motion), 0.6s ease, 60ms stagger.
- Scroll reveals via `whileInView`, once. Counters in About count up on view.
- Hover: ≤200ms, ease-out, restrained. No parallax, no bounce.

## Pages
1. **Home** — hero, client/logo strip, selected work (3–4), discipline/services strip, brief about teaser, testimonial, CTA, footer.
2. **Work** — full project gallery (staggered grid).
3. **Collections** — gallery + sticky right filter rail (All / Branding / Illustration / UI-UX / Packaging / Motion).
4. **About** — story, approach, count-up stats, capabilities list.
5. **Services** — five disciplines, detailed.
6. **Contact** — split: invite copy + form; dummy email / socials / location.

## Anti-patterns to avoid
Purple gradients, glassmorphism, neon, drop-shadow-heavy cards, Inter/Roboto display, predictable rounded card grids, parallax.
