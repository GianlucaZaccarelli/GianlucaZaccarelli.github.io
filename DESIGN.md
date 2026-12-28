---
name: Gianluca Zaccarelli — Portfolio CV
description: A personal magazine for a senior developer who leads; editorial serif, warm paper, terracotta ink.
colors:
  terracotta: "oklch(65% 0.16 45)"
  terracotta-deep: "oklch(58% 0.17 45)"
  terracotta-ink: "oklch(50% 0.15 45)"
  terracotta-glow: "oklch(70% 0.14 45)"
  terracotta-wash: "oklch(96% 0.02 45)"
  terracotta-cover: "oklch(52% 0.08 45)"
  indigo: "oklch(54% 0.22 264)"
  indigo-deep: "oklch(48% 0.22 264)"
  ink: "oklch(18% 0.01 264)"
  ink-soft: "oklch(35% 0.008 264)"
  ink-muted: "oklch(55% 0.006 264)"
  ink-rule: "oklch(78% 0.005 264)"
  paper: "oklch(98.5% 0.004 70)"
  paper-alt: "oklch(96% 0.006 70)"
  white: "#FFFFFF"
  night: "#1C1D20"
  night-deep: "#141517"
  night-card: "#25262A"
  hero-black: "#0F1012"
typography:
  display:
    fontFamily: "Fraunces Variable, Fraunces, Times New Roman, Georgia, serif"
    fontSize: "clamp(3.5rem, 2.25rem + 3.1vw, 4.75rem)"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.035em"
    fontVariation: "'opsz' 96, 'SOFT' 100"
  numeral:
    fontFamily: "Fraunces Variable, Fraunces, Georgia, serif"
    fontSize: "4.5rem"
    fontWeight: 300
    lineHeight: 1
    letterSpacing: "-0.025em"
    fontVariation: "'opsz' 144, 'SOFT' 100"
  headline:
    fontFamily: "Fraunces Variable, Fraunces, Georgia, serif"
    fontSize: "1.875rem"
    fontWeight: 500
    lineHeight: 1.2
    fontVariation: "'opsz' 48, 'SOFT' 100"
  lead:
    fontFamily: "Fraunces Variable, Fraunces, Georgia, serif"
    fontSize: "clamp(1.25rem, 1.05rem + 0.9vw, 1.6rem)"
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Inter Variable, Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
    fontFeature: "'ss01', 'cv11', 'calt'"
  label:
    fontFamily: "Inter Variable, Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 500
    lineHeight: 1.4
  mono:
    fontFamily: "JetBrains Mono Variable, JetBrains Mono, ui-monospace, Menlo, monospace"
    fontSize: "0.72rem"
    fontWeight: 500
    letterSpacing: "0.02em"
  mono-chip:
    fontFamily: "JetBrains Mono Variable, JetBrains Mono, ui-monospace, Menlo, monospace"
    fontSize: "0.875rem"
    fontWeight: 500
  kicker:
    fontFamily: "JetBrains Mono Variable, JetBrains Mono, ui-monospace, Menlo, monospace"
    fontSize: "0.72rem"
    fontWeight: 400
    letterSpacing: "0.18em"
rounded:
  hairline: "4px"
  tile: "14px"
  card: "16px"
  pill: "999px"
spacing:
  gutter: "24px"
  card-pad: "32px"
  section-y: "128px"
  section-y-mobile: "72px"
  container: "72rem"
components:
  button-cv:
    backgroundColor: "{colors.terracotta-wash}"
    textColor: "{colors.terracotta-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
  card-project:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-pad}"
  card-project-dark:
    backgroundColor: "{colors.night-card}"
    textColor: "{colors.white}"
    rounded: "{rounded.card}"
    padding: "{spacing.card-pad}"
  chip-skill:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.mono-chip}"
    rounded: "{rounded.pill}"
    padding: "8px 16px"
  badge-tech:
    textColor: "{colors.indigo-deep}"
    typography: "{typography.mono}"
    rounded: "{rounded.pill}"
    padding: "3px 9px"
  nav-tab:
    textColor: "{colors.ink-muted}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "6px 14px"
  logo-tile:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.tile}"
    size: "96px"
    padding: "8px"
---

# Design System: Gianluca Zaccarelli — Portfolio CV

## Overview

**Creative North Star: "La Rivista Personale"**

The site is laid out like a personal magazine issue about one person. Every section opens with a large, soft Fraunces headline and a small mono section number hanging in the margin ("01", "02"…), the way a magazine numbers its features. Running text alternates between a serif lead paragraph and plain Inter body copy; metadata (dates, places, counts) is set in JetBrains Mono so facts read as facts. The hero is the cover: a full-bleed portrait on near-black, a rolling serif name along the bottom edge, small mono kickers in the corners ("N° 00 / Portfolio", the year in Roman numerals).

The tone is confident and authoritative but never loud. Authority comes from scale contrast (huge display serif against tiny mono labels), generous section padding and a disciplined two-voice palette: warm paper and ink for the page, terracotta as the editor's red pen. Indigo exists as a cold technical counter-voice and stays rare.

Components are tactile and sure of themselves: cards warm up on hover (terracotta border and tinted shadow), chips nudge up a pixel, the CV button sits as a filled pill. Motion is there to make objects feel physical, not to entertain.

**Key Characteristics:**

- Magazine hierarchy: oversized Fraunces display, mono section numbers, serif lead + sans body.
- Warm paper (light) and graphite night (dark) surfaces, alternating per section.
- Terracotta as the single warm accent; indigo only for technology signals.
- Pill-shaped controls and chips; softly rounded cards; logo tiles like paper plates.
- Tactile hover: lift + warm shadow, never glow.
- Full light/dark parity; the hero is always dark.

## Colors

A warm editorial palette: off-white paper and cool ink, with terracotta as the one accent and indigo as a quiet technical counterpoint. `src/styles/global.css` `@theme` is the source of truth (OKLCH).

### Primary

- **Terracotta** (`accent-500`): the editor's pen. Bullet dashes in timelines, focus rings, the availability dot, hover borders on cards and chips.
- **Terracotta Deep** (`accent-600`): large accent text on paper: italic `<em>` in titles, the active entry of the mobile menu.
- **Terracotta Ink** (`accent-700`): darkest accent for small text that must pass AA on paper (section numbers, company names, MBTI, featured tag, links, CV button text).
- **Terracotta Glow** (`accent-400`): the accent on dark surfaces: em in titles, hero subtitle, marquee dash, all dark-mode accent text.
- **Terracotta Wash** (`accent-50`): tinted fill behind accent controls (CV button, theme toggle in light mode).
- **Terracotta Cover** (`--color-copertina`, oklch 52% 0.08 45, a dusty terracotta): the back cover. Fills the Contact section in both themes, softer against Paper than a deep rust. Paper text (5.4:1), section number in Paper, labels at 92%, Terracotta Light (`accent-200`) only for the large italic accent (3.5:1).

### Secondary

- **Signal Indigo** (`brand-600`) / **Indigo Deep** (`brand-700`): technology only. Tech badges that carry a real product icon, the dark-mode theme toggle. Never on headlines or body text.

### Neutral

- **Ink** (`ink-900`): headlines and primary text on paper; tooltip and skip-link fill.
- **Ink Soft** (`ink-700`): body copy, bullets, chip text.
- **Ink Muted** (`ink-500`): metadata, dates, locations, inactive nav tabs.
- **Ink Rule** (`ink-300`): hairlines and borders, always used at 40–60% opacity.
- **Paper** / **Paper Alt**: the warm off-white page and its slightly greyer alternate.
- **White**: alternate light section background, card and logo-tile fill.
- **Night** (`surface`), **Night Deep** (`surface-alt`), **Night Card** (`surface-card`): dark-mode page, alternate sections and cards. Dark text is `#E8E8EA` / white at 55–80% opacity for hierarchy.
- **Hero Black** (`#0F1012`): the cover's backdrop and vignette.

### Named Rules

**The Red Pen Rule.** Terracotta marks; it never fills large areas. It appears as text, hairlines, dots, tints at ≤ 20% and hover states, never as a section background or solid button slab.

**The Back Cover Exception.** Exactly one region may be filled with terracotta: the Contact section, set as the magazine's back cover (Terracotta Cover, Paper type, identical in light and dark). It is the end of the reading, the peak-end moment and the call to write. No other section, card or button gets a terracotta fill. Everything inside follows: headline and number Paper, italic `accent-200`, lead Paper, hairlines Paper 25%, focus ring Paper; the copy button stamps into solid Paper; the folio steps aside (fades out) while any part of it is over the cover.

**The Indigo Means Tech Rule.** Indigo appears only where a real technology is named or in the night-mode controls. If an element isn't about tech, it isn't indigo.

**The Alternating Spread Rule.** Sections alternate background like magazine spreads: paper / white in light mode, night-deep / night in dark mode (About paper, Experience white, Education paper, Skills white, Projects and ZakStack paper, Fuori orario white). Contact is the exception: the terracotta back cover (see The Back Cover Exception).

## Typography

**Display Font:** Fraunces Variable (with Times New Roman, Georgia)
**Body Font:** Inter Variable (with ui-sans-serif, system-ui)
**Label/Mono Font:** JetBrains Mono Variable (with ui-monospace, SF Mono, Menlo)

**Character:** Fraunces, soft and high-contrast at large optical sizes (`SOFT 100`, `opsz` 48–144), gives the editorial voice and the italic accent; Inter carries plain reading; JetBrains Mono turns dates, counts and kickers into precise, tabular facts.

### Hierarchy

- **Display**: section titles. Regular weight, tight leading, negative tracking; italic `<em>` words in Terracotta Deep / Glow. 2.5rem on phones; from `md` `clamp(3.5rem, 2.25rem + 3.1vw, 4.75rem)`, never visibly smaller than the timeline years. The hero marquee name uses the same voice at `max(3.25rem, 5.5vw)`.
- **Numeral**: the giant start year of each timeline entry; Fraunces light italic, 3rem on phones, 3.75rem from `md`, 4.5rem from `xl`.
- **Headline**: every third-level title (roles, degrees, projects, skill groups, chapters, the GitHub and ZakStack blocks) uses `.titoletto`: Fraunces medium, line-height 1.2; 1.5rem → 1.875rem for roles, degrees and the featured project, 1.25rem → 1.5rem elsewhere. Weight 440 in dark, where a light serif looks heavier.
- **Lead**: the first paragraph of About, ZakStack, Fuori orario and Contact; serif, max ~42rem wide (three quarters of the grid in Fuori orario). Weight 350 in dark, 400 on the back cover.
- **Italic standfirst** (`.standfirst`): the accent paragraph in Fraunces italic, Terracotta Ink / Glow, `clamp(1.15rem, 1rem + 0.6vw, 1.45rem)`, line-height 1.4. One size wherever it appears (About psychology line, Fuori orario closing note).
- **Body**: Inter 1rem, relaxed leading, `ss01`/`cv11` stylistic sets; max ~42rem.
- **Label**: Inter medium 0.8rem for `<dt>`s and meta labels; tab bar 0.82rem.
- **Mono**: chips, badges and the skill index (0.72–0.875rem), dates, counters, tabular numbers. Chips and badges drop from weight 500 to 400 in dark.
- **Kicker**: hero corner labels: mono 0.7–0.72rem, uppercase, 0.18–0.2em tracking.

### Named Rules

**The Two Voices Rule.** Serif speaks (titles, leads, the name); sans explains (body); mono certifies (dates, numbers, tech). Don't mix roles.

**The Margin Number Rule.** Every section title carries its nav-order number in mono terracotta; from 1280px it hangs in the left margin so the title aligns with the text column. Below 1280px (where the 24px gutter is narrower than the number) it sits on its own line above the title, so it is never clipped and a two-line title never wraps under it.

**The Measure Rule.** Running text stays between 45 and 75 characters per line: bullet lists are capped at `58ch` (Inter's `ch` is wider than its average glyph, so 58ch ≈ 64 characters), project descriptions too, body paragraphs at `max-w-2xl`. Headings use `text-wrap: balance`, paragraphs and list items `text-wrap: pretty`; below 640px body text hyphenates (`hyphens: auto`, driven by `<html lang>`), only words of at least 12 letters and never leaving fewer than 5 on either line. In dark mode body text gains `0.006em` tracking to offset the halo of light-on-dark.

**The Separator Rule.** In a row of facts a middle dot or a dash never opens or closes a line: where the row wraps, the separator disappears. With enlarged text (below 19em) legibility comes first and a separator may end up at a line edge.

**The Italic Is The Accent Rule.** Emphasis in display type is Fraunces italic in terracotta, never bold or underline.

## Layout

Single column of full-width sections, each with a centered 72rem container and 24px gutters. Vertical rhythm is generous: 72px section padding on phones, 128px from `md` (Contact 144px); titles sit 36px above content on phones, 48px from `md`.

Content uses a 12-column grid from `md`; below it the columns get no horizontal gap (eleven gaps alone would push enlarged text off the screen). About and Contact split 8 + 4 with a hairline-ruled sidebar on the right; on phones the About facts become label + value rows between hairlines. Experience and Education split 3 + 9, with the year column `sticky` at `top: 7rem`, flush left with the title, and a hairline rule separating it from the content. Projects use 6 columns from `lg`: featured (4) + one (2), then pairs (3 + 3); a last one left alone becomes a full-width band. On tablets they sit in 2 columns, the featured one across both. Skill groups sit in a 2-column grid; with an odd number the first spans both.

The hero is `100svh` (min 600px): portrait centered and masked at the sides, text in absolute side columns; on phones and portrait tablets the text moves above and below the face to keep it clear. The header is fixed: a menu link stops with the section title just below the bar, thanks to the section's own padding (`scroll-margin-top` 1.75rem on phones, 0 from `md`); ZakStack has no padding on top and sets its own. The tab bar appears from `xl` (8 sections do not fit a pill bar below 1280px); below it a full-screen menu shows numbered serif links.

## Elevation & Depth

A layered-but-mostly-flat system: surfaces rest flat and separate through background alternation and hairlines (`ink-300` at 40%, white at 10% in dark). Depth appears as a response to touch, which is what makes the components feel tactile.

### Shadow Vocabulary

- **Logo Plate** (`0 8px 24px rgba(0,0,0,0.06)`): the only resting shadow, under white logo tiles so they read as physical plates.
- **Warm Lift** (`0 20px 40px -20px rgba(217,119,87,0.15)`, 0.25 in dark): project card hover, paired with a terracotta border.
- **Button Press** (`0 6px 16px -6px rgba(192,97,26,0.35)`): CV button and theme toggle hover, with `translateY(-1px)`.
- **Brand Plate** (`0 1px 0 rgba(255,255,255,0.75) inset, 0 8px 24px rgba(15,16,18,0.08)`): the "Zakka" brand pill in the header.

### Named Rules

**The Earned Shadow Rule.** Shadows appear on hover/focus, not at rest (logo tiles excepted). Shadows are warm (terracotta-tinted) or neutral, never colored glows.

**The Floating Glass Rule.** Liquid Glass (the same recipe as ZakStack, tokens `--vetro-*` in `global.css`) belongs only to what floats above the content: the header bar (translucent Paper, `blur(24px) saturate(180%)`; in dark Night Card at 72% (Night at 80% on phones) with `saturate(120%)`, so terracotta passing underneath never tints it), its pills (`.lastra`: light falling from the top left, an inner rim of highlights, a soft three-layer shadow) and the full-screen mobile menu (95% full, `blur(40px)`). Content surfaces, cards and sections stay opaque. With *Reduce transparency* every glass turns solid with no blur; with *Increase contrast* its borders become a real line.

## Shapes

Three shape families: **pills** (999px) for every control (tab bar, language toggle, theme toggle, CV button, chips, badges, MBTI tag); **soft cards** (16px) for project cards; **tiles** (14px mobile / 16px desktop) for logos. Tooltips, the skip link and focus rings use a 4px hairline radius. Lines are 1px hairlines; the timeline bullets are serif em dashes in terracotta instead of dots.

## Components

### Buttons

Confident filled pills.

- **Shape:** full pill (999px).
- **CV button (primary):** terracotta wash fill with a 45% terracotta border, Terracotta Ink text, 0.82rem semibold, 8px 16px, download icon that nudges down on hover.
- **Hover / Focus:** lifts 1px, fill deepens to 22%, Button Press shadow. Focus is the global 2px terracotta outline, 2px offset.
- **Theme toggle:** 36px round icon button; terracotta in light, indigo in dark, sun/moon cross-rotate. It is a switch with a fixed name ("Tema scuro" / "Dark theme") and `aria-pressed`; only the tooltip names the next action. In the mobile menu the same switch fills in Ink (white in dark) when pressed.
- **Over the hero:** in both themes the bar and its pills turn to dark glass, with light tab labels and the active tab in white; CV button and theme toggle take a white 12% fill and `accent-200` text (the toggle stays indigo in dark).

### Chips

- **Core chip:** the "Ogni giorno / Every day" row above the skill groups (two columns on phones): 44px pill on paper (Night Card in dark), mono 0.875rem, 22px product icon, warm lift on hover. Reserved for the 6–8 tools used daily.
- **Skill index:** below them the groups read like the index of a magazine, not a wall of pills: mono 0.8rem items with an optional 16px icon in aligned columns (two per group; in the full-width one three from `md`, five from `lg`), no outline and no hover. Each group shows its 6 most relevant items (data order) and a dashed "+N" pill opens the rest, on every viewport.
- **Tech badge:** smaller mono pill (0.72rem). With a real product icon (devicons) it turns indigo (indigo 30% border, Indigo Deep text; in dark `brand-200` text on a `brand-400` 55% border); concepts (Lucide icon or none) stay neutral ink, their icon in terracotta.
- **Product icons at night:** black logos are inverted and dim ones (SQL Server, Kubernetes, .NET, NuGet) brightened, by file name in `global.css`. Check every new icon in both themes.

### Cards / Containers

- **Corner Style:** 16px.
- **Background:** white / Night Card, flat: no gradients, no washes.
- **Shadow Strategy:** flat at rest, Warm Lift on hover (see Elevation).
- **Border:** 1px Ink Rule at 40% → terracotta on hover.
- **Internal Padding:** 24px on phones, 32px from `md`; text on top, stack badges at the bottom, then a hairline and the link. In the full-width band the two blocks sit side by side, the second flush with the card above it.
- **Links out:** Terracotta Ink with ↗, underlined on hover. A project with nothing to open says so in mono.
- **Featured card:** four columns of six, an outlined terracotta "In evidenza / Featured" pill and a flat terracotta tint (5% on white, 8% on Night Card).

### Navigation

- **Header:** fixed glass bar (Paper at 66%, 82% on mobile; see The Floating Glass Rule); a terracotta hairline gradient underlines it, hidden over the hero where the bar turns into dark glass.
- **Brand mark:** the ZG. logo (`src/components/LogoMark.astro`, generated from `docs/design/logo-zg`), 28 px tall, ink body + terracotta dot, inside a plate-like pill (logo only: the role is on the cover). Over the hero the plate turns to dark glass and the logo to paper (Glow dot). On hover the dot re-runs its arrival.
- **Tab bar (xl+):** pill container, Ink Muted labels 0.82rem; the active section gets a sliding pill indicator tracked on scroll.
- **Language toggle:** segmented pill with flag icons, inactive at 55% opacity (xl and up only).
- **Mobile:** the header keeps only brand, CV and a 44px two-bar menu toggle (with very large text, below 18em, the brand plate drops and only CV and menu remain). The full-screen overlay (Paper or Night at 95%, so the dark cover underneath never greys it) lists numbered Fraunces links (`clamp(1.5rem, 3.6svh, 2rem)`, active section in terracotta italic) and, below, 44px pill tools: Italiano / English with flags, theme switch, email. Rows follow the screen height but never drop below 44px; when they don't fit, the list starts under the bar and scrolls.
- **Footer:** brand, social icons and credits in three columns; on phones brand and back-to-top share the first row, credits sit below and the social icons are dropped, since Contact lists them right above.

### Intro

A once-per-session sequence of four greetings set in Fraunces display (`opsz` 144, the preloaded roman; first in the page language, 200 ms each, about 1.3 s before the curtain lifts) on Night Deep with a terracotta progress line. It exits with a transform-only curtain (no layout shift), any key, tap or wheel skips it, and the page underneath is `inert` while it runs. No blur blobs or glows. Skipped under reduced motion.

### State Motion

Supporting motion only explains a change; the authored moment remains Ink on Scroll.

- **Theme switch:** the new theme spreads from the pressed button as an ink blot (View Transitions, `clip-path: circle()` on `::view-transition-new(root)`, 600ms, `cubic-bezier(0.16, 1, 0.3, 1)`). Instant without support or under reduced motion.
- **Tab bar:** a single indicator pill slides under the active section (transform + width, 450ms, same curve); it appears in place the first time, never sliding in from the left.
- **Mobile menu:** links enter in sequence (`--i × 40ms`, up to 280ms), tools follow at 260ms; closing has no delay. It always reopens from the top, and the page behind it does not scroll. When the menu itself scrolls (short screens, enlarged text) its entries disappear behind a solid strip as tall as the bar. Visibility switches on immediately at open so focus can move into the menu.
- **Skills "+N":** revealed items enter in sequence (35ms each, capped at 210ms, 320ms each).

### Editor's Touches (delight)

Small, useful details in the magazine's voice, never decoration:

- **Email** (Contact): Fraunces italic, `clamp(1.15rem, 5.8vw, 1.75rem)` on phones so it holds one line, up to 2.75rem from `md`: the largest thing on the back cover after the title.
- **Copy address** (Contact): a 44px mono pill under it, shown only when the Clipboard API exists. On copy it "stamps": solid Paper fill and terracotta text, a short scale + tilt (420ms, skipped under reduced motion), label "Copiato — a presto" announced via `aria-live`, reset after 2.4s.
- **Console note**: a single styled `console.log` for developers who open DevTools, with the email.

### GitHub activity (in Skills)

Closes the Skills section: the real contribution calendar of the last year, fetched at build time by `scripts/fetch-github-stats.mjs` (GraphQL, `GITHUB_TOKEN` in CI, weekly scheduled deploy) into `src/data/github-activity.json`; without a token the committed file is used. A Fraunces light numeral for the total, a mono facts line (active days · streak · share in private repositories), then a 53-week grid of 10px cells with a 2px gap and 2px radius. The ramp is one hue, terracotta light → dark on Paper (zero is a faint Ink Rule), anchor flipped in dark; each cell carries a native tooltip and a hidden table gives monthly totals to screen readers. Below 640px the facts stack in three lines; below 480px only the last 26 weeks show, so cells and month names stay readable, and a small label above the grid says so. No third-party images at runtime.

### ZakStack

Section 06, on the same paper as Projects and with no padding on top: it continues them. A dark plate (Ink, Night Card in dark) as tall as the text beside it holds the animated logo; on the right the serif lead and the description. Below, "Già pronto / Already built" with the link to zakstackhq.com on the same line, then what is included: short lines under hairlines, two columns on phones and tablets, four from `lg`.

### Fuori orario (personal)

Section 07, the human side before the back cover, on White (Night in dark). Serif lead, then the photos; from `lg` they sit on the right (7 columns of 12), the second one 4rem lower, beside the two chapters and the italic standfirst note. Chapters are `.titoletto` headings after a small mono number. The photos stay in colour, whole and contained: two columns at every size, a Paper Alt passe-partout (0.5rem, 0.75rem from `sm`; a lighter Night in dark) inside a 1px hairline, mono "Fig. 0N" captions with the number on its own line on phones. AVIF + WebP sources sized to the real column. The gallery must never outweigh the work sections or crowd the Contact cover.

### About standfirsts

About opens with two standfirsts: the factual lead in Fraunces (ink), then the psychology paragraph, the profile's hook, in Fraunces italic set in Terracotta Ink (Glow in dark). Body copy follows in Inter.

### Ink on Scroll (signature motion)

The page "prints" as it scrolls (CSS scroll-driven animations, `src/styles/global.css`):

- **Section titles** enter thin and sharp (Fraunces `wght` 100, `SOFT` 0, `opsz` 144; opacity never changes, so the margin number stays AA) and settle into their final voice (`wght` 400, `SOFT` 100, `opsz` 96) between `entry 10%` and `cover 40%`; an italic `<em>` is revealed left to right like a pen stroke.
- **Timeline years** spread like an ink drop (`wght` 100 → 560 → 300) as they cross the viewport.
- **Folio** (xl and up): a vertical spine in the left margin, mono number + section name, with a 1px terracotta thread that fills with page progress.

Only under `@supports (animation-timeline: view())` and `prefers-reduced-motion: no-preference`; everywhere else the final static state is shown. Sections use `overflow: clip`, never `overflow: hidden`, which would turn them into scroll containers and freeze the view timelines.

### Timeline Entry (signature)

The Experience/Education unit: giant italic Fraunces year + mono period in a sticky left column; a hairline rule; then logo tile + Fraunces role + terracotta company link, em-dash bullets in Ink Soft, and tech badges. On phones year and period share one row above a hairline, year on the left and dates on the right. The logo tile is 64px on phones and 96px from `md`: white by day, paper (`#e9e6e1`) at night, where the logo is multiplied so the white background of a file disappears.

### Hero Cover (signature)

Full-bleed portrait on Hero Black, slight grayscale, side mask, grain overlay and vignette; mono kickers in the corners (≥ 11px); the name set still in Fraunces on two lines like a masthead (`clamp(2.25rem, 3.4vw, 3.25rem)`, `opsz` 144) above the title "Senior *Full-Stack Developer*" on the right, then the mono facts (years · stack · role) and the hook in Fraunces italic ("Scrivo codice e studio le persone che lo scrivono."); the name also rolling in a WAAPI marquee along the bottom (decorative, `aria-hidden`, paused when the cover leaves the viewport); an animated scroll line above the marquee. The side columns are flush with the page container, as long as they don't reach the portrait. Facts take two lines, or one where they fit (The Separator Rule). Parallax on scroll; decorative motion stops under `prefers-reduced-motion`.

Under 720px, and on portrait tablets up to 1100px, the cover recomposes instead of shrinking: the portrait sits between the kickers and a black band (whole head, profile centered) and fades into it; a top scrim keeps the location kickers legible; the full name is set statically in Fraunces on one line (`clamp(2.4rem, 12.4vw, 5rem)`) at the bottom left with role and availability beneath it; marquee, scroll hint and parallax are dropped. The mobile columns sit in normal flow (`min-height`, not a fixed height), so enlarged text lengthens the cover instead of overlapping it; below 22.25em the ENTJ corner label drops into the column above the name. Everywhere, below 19em (a phone at about 130% text or more) two-column lists and side-by-side rows stack (`max-[19em]:`), and long words wrap, hyphenated, instead of being cut by the screen edge.

## Do's and Don'ts

### Do:

- **Do** open every section with the Display serif title and its mono margin number; every title carries one italic accent word ("Percorso *professionale*", "Scrivimi *pure*").
- **Do** put dates, counts, periods and technologies in JetBrains Mono with tabular numbers.
- **Do** use terracotta as text, hairline, dot or ≤ 20% tint; use `accent-700` for small accent text on paper and `accent-400` on dark.
- **Do** make interactive objects tactile: 1–4px lift plus a warm or neutral shadow on hover.
- **Do** keep every control pill-shaped and every card at 16px.
- **Do** design both themes together; the hero stays dark in both.
- **Do** respect `prefers-reduced-motion` for marquee, parallax, scroll line and pulses.

### Don't:

- **Don't** fill large areas or primary buttons with solid terracotta or indigo.
- **Don't** use indigo for anything that isn't technology or a night-mode control.
- **Don't** bold or underline display type for emphasis; use Fraunces italic in terracotta.
- **Don't** add resting drop shadows or colored glows to cards and text.
- **Don't** introduce a fourth typeface or set body text in the serif.
- **Don't** set visible text below 11px, or make a touch target smaller than 44px.
- **Don't** use a product logo for a concept: devicons for real products, Lucide (stroke `#d97757`) for concepts.
