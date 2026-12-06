---
name: Churchill Daniel
description: A typographic, content-first engineer's page where the work and its figures do the persuading.
colors:
  canvas: "#ffffff"
  wash: "#f6f7f8"
  ink: "#111317"
  muted: "#5b616b"
  faint: "#8a9099"
  line: "#e6e8eb"
  line-strong: "#d3d6db"
  hover: "#eef0f2"
  accent: "#c2410c"
  accent-strong: "#9a3412"
  on-ink: "#ffffff"
  selection: "#fde3d3"
  canvas-dark: "#0b0c0e"
  wash-dark: "#131518"
  ink-dark: "#ededef"
  muted-dark: "#9ca3ad"
  faint-dark: "#5d636c"
  line-dark: "#22252a"
  line-strong-dark: "#30343a"
  hover-dark: "#1a1d21"
  accent-dark: "#ff8a4c"
  accent-strong-dark: "#ffb088"
  on-ink-dark: "#0b0c0e"
  selection-dark: "#4a2412"
typography:
  display:
    fontFamily: "Geist Variable, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.035em"
    fontFeature: "\"ss01\", \"cv11\""
  headline:
    fontFamily: "Geist Variable, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Geist Variable, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.33
    letterSpacing: "-0.02em"
  section-heading:
    fontFamily: "Geist Variable, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1.5
  item-title:
    fontFamily: "Geist Variable, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.5
  lead:
    fontFamily: "Geist Variable, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Geist Variable, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  article:
    fontFamily: "Geist Variable, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "Geist Variable, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  caption:
    fontFamily: "Geist Variable, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.33
  mono:
    fontFamily: "Geist Mono Variable, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: "1.5rem"
    fontFeature: "\"tnum\""
rounded:
  focus: "4px"
  md: "6px"
  lg: "8px"
spacing:
  xs: "4px"
  sm: "12px"
  md: "24px"
  lg: "40px"
  section: "80px"
  section-mobile: "56px"
  label-column: "10rem"
  container: "72rem"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "10px 16px"
  button-secondary:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "10px 16px"
  button-secondary-hover:
    backgroundColor: "{colors.wash}"
  nav-link:
    textColor: "{colors.muted}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "6px 10px"
  nav-link-active:
    textColor: "{colors.ink}"
  text-link:
    textColor: "{colors.accent}"
    typography: "{typography.label}"
  icon-button:
    textColor: "{colors.muted}"
    rounded: "{rounded.md}"
    size: "32px"
  media-frame:
    backgroundColor: "{colors.wash}"
    rounded: "{rounded.lg}"
---

# Design System: Churchill Daniel

## Overview

**Creative North Star: "The Engineer's Ledger"**

The category standard played straight. The page reads like a well-kept ledger: one column of headings on the left, entries on the right, hairline rules between them, and nothing decorating the evidence. Projects, roles, dates and figures carry the argument; the type and the grid only make them easy to scan in a minute. Its peers are the personal sites of Paco Coursey and Rauno and the product surfaces of Linear and Vercel: neutral ground, one typeface family, one signal orange, small radii, exact numbers.

Density is moderate and even. Every home section shares one frame (a 1px top rule, a 10rem heading column, a content column) so the page has a single rhythm from Work to Contact. Light and dark are equal citizens: the same semantic names (canvas, ink, muted, line, accent) swap underneath, and the OS preference decides first.

Confirmed rejections, from the direction the user chose: gradient text, glow, particles, tiles, stat cards, and cards used as page structure. The site this replaced was a dark gradient template; this system exists so it does not drift back.

**Key Characteristics:**
- White or near-black ground, near-black or near-white ink, one AA-passing signal orange.
- Geist for all words; Geist Mono only for figures, dates and stack names, always tabular.
- Structure from 1px hairlines and a shared label column, never from boxes.
- Small radii (6px controls, 8px media), no drop shadows.
- One quiet staggered entrance at first paint; nothing loops.

## Colors

A cool neutral scale from one tinted gray family, plus a single signal orange that is spent only on links, focus and location marks.

### Primary
- **Signal Orange** (`accent`; `accent-dark` in dark theme): inline text links, the "All posts" aside, external project links, the focus ring, post titles on hover, the nav's current-section rule, and the short marks that sit on each section rule and each Stack group rule above its label. 5.2:1 on light canvas and 4.5:1 on `hover`; 8.4:1 on dark canvas. `accent-strong` is its pressed/deeper step and the link-underline color source.

### Neutral
- **Paper White / Night Ground** (`canvas`, `canvas-dark`): the page ground; also the browser theme-color.
- **Wash** (`wash`, `wash-dark`): the one tonal step above canvas. Behind screenshots and on secondary-button hover only.
- **Ink** (`ink`, `ink-dark`): headings, names, entry titles, values in spec rows, and the primary-button plate.
- **Muted Graphite** (`muted`, `muted-dark`): all running copy, nav links at rest, labels, dates, captions. 6.3:1 light, 7.6:1 dark, so it is safe for body text.
- **Faint** (`faint`, `faint-dark`): list markers and non-text marks only. Never body text.
- **Hairline / Strong Hairline** (`line`, `line-strong`, and dark pairs): `line` draws every section rule, row divider, media ring and the nav's scrolled underline; `line-strong` outlines the secondary button and is the hover underline on the contact email.
- **Hover** (`hover`, `hover-dark`): the one hover fill, about 1.15:1 against the canvas so it reads in both themes. Nav links, the theme toggle, post rows, Older/Newer links, social icon links and the secondary button all lift onto it; ink, muted and accent text on it all pass AA. Post titles in rows also turn `accent` on hover. The section in view is marked in the nav by ink text and a 2px `accent` rule on the bar's bottom edge (`aria-current="location"`).
- **On-Ink** (`on-ink`): text on the ink plate (inverts with theme).
- **Selection** (`selection`, `selection-dark`): text selection background, with ink text.

### Named Rules
**The One Accent Rule.** Orange means "this is a link, has focus, or marks where a group starts." It never fills a surface, a button, a badge or a heading; as a mark it is a 2px segment, never a full rule.

**The Semantic Names Rule.** Components name what a color is for (canvas, ink, muted, line, accent), never a shade per theme. Add a theme by swapping the variables, not by adding `dark:` overrides.

## Typography

**Display Font:** Geist Variable (with system-ui, -apple-system, Segoe UI)
**Body Font:** Geist Variable
**Label/Mono Font:** Geist Mono Variable (with ui-monospace, SF Mono, Menlo)

**Character:** One neo-grotesque doing all the talking, tightened at display sizes and left at its natural spacing in copy; the mono appears only where a value is a value. Stylistic sets `ss01` and `cv11` are on site-wide.

### Hierarchy
- **Display** (600, 2.5rem mobile / 3.75rem from sm, 1.04, -0.035em): the hero headline only.
- **Headline** (600, 1.875rem / 2.25rem from sm, 1.2-1.25, -0.025em): the closing contact question and blog post titles.
- **Title** (600, 1.5rem, -0.02em): the lead project's name.
- **Section heading** (500, 15px, ink): the h2 in the left column of every section. Deliberately small; position, not size, marks it.
- **Item title** (500, 1rem, 1.5): project names, roles, post titles.
- **Lead** (400, 1.125rem, 1.625, muted): the hero sentence and contact line. Max 52-56ch.
- **Body** (400, 1rem, 1.625, muted): descriptions and highlights. Max 60-64ch.
- **Article** (400, 1.125rem, 1.7, ink): blog post bodies, in a 40rem column (~70 characters a line). Inside articles, h2 uses the Title step (1.5rem, 1.33, -0.02em) and h3 is 1.125rem/600; headings keep about 2.25em above and 0.6em below, so they belong to the text they introduce. Code blocks are 14px mono at 1.7.
- **Label** (400, 0.875rem): spec-row labels, meta lines, nav, buttons.
- **Caption** (400, 0.75rem, muted): figure captions and spec-row notes.
- **Mono** (400, 13px, 24px line, tabular): dates and date ranges; 0.875rem in spec values; 0.75rem for technology lists joined by " · ".

### Named Rules
**The Mono Means Data Rule.** Geist Mono is reserved for figures, dates and stack names, always with tabular numerals. Never for headings, labels or decoration.

**The Sentence Case Rule.** Every heading, label and button is sentence case at its natural tracking. No uppercase, no letter-spaced small text.

## Layout

A strict single grid inside a 72rem container (side padding 16px / 24px from sm / 32px from lg). Every home section is the same frame: a 1px `line` top rule, vertical padding of 56px (80px from sm), and from md a two-column grid of a 10rem heading column and a fluid content column with a 40px gap (24px stacked on mobile, where the heading sits on a baseline row with its aside).

Inside sections, entries repeat that ledger geometry: a 10rem (spec rows 8.5rem) label column for dates, labels or names, then the content. Lists are separated by `line` dividers with 16-24px row padding. The hero is left-aligned on the same container: a portrait (80px, 128px from sm) beside the headline column, max 48rem wide.

The nav is fixed, 56px tall, on a translucent canvas (85%) with a small backdrop blur; it gains a hairline underline once the page scrolls past 8px. Below md the links collapse into a full-width disclosure list under a hairline. Anchored sections scroll with an 80px offset.

**The Shared Column Rule.** Any new home section uses the section frame and aligns its labels to the 10rem column. A section that invents its own grid breaks the ledger.

## Elevation & Depth

Flat. Depth is conveyed by hairlines and one tonal step (`wash`). On the page itself `box-shadow` appears only as a technique for drawing 1px lines: the inset outline of the secondary button and the 0 1px 0 underline of the scrolled nav. Images sit in a `wash` frame with a 1px `line` ring.

### Shadow Vocabulary
- **Hairline outline** (`box-shadow: inset 0 0 0 1px var(--line-strong)`): the secondary button's border.
- **Nav underline** (`box-shadow: 0 1px 0 var(--line)`): the fixed bar once scrolled or when the mobile menu is open.
- **Popover** (`box-shadow: 0 0 0 1px var(--line), 0 12px 32px -12px rgb(0 0 0 / 0.18)`): the one soft shadow, only on true overlays that sit above the page (the share menu and the back-to-top button).

**The Lines Not Lifts Rule.** If something needs separating, draw a 1px rule. Nothing on the page floats; only overlays that cover the page (the `.popover` surface) get the one soft shadow.

## Shapes

Small, consistent radii. Controls (buttons, nav links, the theme toggle, the skip link) use 6px. Media (portrait, screenshots) use 8px. The focus ring rounds at 4px. Borders are always 1px. No pills, no circles, no clipped or angled shapes.

## Components

### Buttons
Two kinds only, both compact and quiet.
- **Shape:** gently rounded (6px), 10px x 16px padding, 0.875rem medium, 8px gap to a 16px icon.
- **Primary:** an ink plate with on-ink text (inverts with theme). Hover lowers opacity to 0.86 over 150ms ease-out. One primary per action group.
- **Secondary:** transparent with a 1px `line-strong` inset outline and ink text; hover fills with `hover` over 150ms.
- **Focus:** the global 2px accent outline at 3px offset.
- **Usage:** the hero pairs Resume (PDF) primary with Copy email secondary; the contact section reverses them.

### Copy email (signature)
A button in either button style. Clicking copies the address and swaps the copy icon for a check and the label for "Copied" for 2.4s, announced through a polite live region. Without clipboard access it selects the visible address beside it and reads "Selected, press ⌘C" (or Ctrl+C). Always rendered next to a visible, real mailto address.

### Links
- **Text link:** accent color, 1px underline at 0.2em offset tinted to 35% accent, full accent on hover. External links carry a 14px up-right arrow.
- **Quiet link:** muted text that turns ink on hover (footer, hero email).
- **Row link:** a whole post row is the link; the title gains a `line-strong` underline on hover.

### Ledger rows (signature)
The system's container. A label column (date in mono, or a muted label) and a content column (ink item title, muted description, mono or caption meta), separated by `line` dividers with top and bottom rules on the list. Used for projects, experience, posts (`PostList`, shared by the home page and the writing index), the stack and Banter's spec rows (label, mono value, caption note). It replaces cards. Article bodies use the typography plugin with its colours pointed at the tokens (`.prose-site`), so one rule serves both themes. The only floating surface is `.popover` (canvas plate, hairline, soft offset shadow), used by the share menu and the back-to-top button. On touch screens `.link` and `.hit` extend their tap area to about 44px with an invisible box, so nothing moves.

### Media frame
Screenshots sit in an 8px-radius `wash` frame with a 1px `line` ring and a muted 0.75rem caption 8px below. The portrait uses the same frame.

### Navigation
Name left (15px semibold, tight tracking, ink). Right: Work, Writing, Contact, Resume as 0.875rem muted links with 6px radius and 6px x 10px padding, active section in ink (marked `aria-current="location"`), then a 1px x 16px vertical `line` divider and the 32px icon-only theme toggle. Mobile: theme toggle plus a menu button; the menu closes on Escape or an outside tap and returns focus.

### Motion
One staggered entrance in the hero at first paint, in CSS (`.rise` with `--i` for order): each child fades from 0 and rises 6px over 0.6s on cubic-bezier(0.16, 1, 0.3, 1), staggered 60ms. The share menu fades in 4px over 150ms (`.pop`). State changes are 150-200ms ease-out color, opacity or box-shadow transitions. Nothing loops. Under the OS reduced-motion setting the entrances are off, transitions collapse, and scripted scrolling jumps instead of gliding (`scrollBehavior()` in `src/lib/scroll.ts`). No animation library ships.

## Do's and Don'ts

### Do:
- **Do** build every home section from the shared frame: 1px top rule, 10rem heading column, content column.
- **Do** separate entries with 1px `line` dividers in ledger rows.
- **Do** set dates, figures and stack names in Geist Mono with tabular numerals, and nothing else.
- **Do** keep running copy in `muted` and names, titles and values in `ink`, with measures of 52-64ch.
- **Do** spend `accent` only on links and the focus ring.
- **Do** reference semantic color names so light and dark both follow from one change.
- **Do** quote project figures exactly as they appear in the data files.

### Don't:
- **Don't** use gradient text, glow, particles, tiles or stat cards.
- **Don't** use bordered or shadowed cards as page structure; use ledger rows.
- **Don't** add drop shadows to page content; `box-shadow` is for 1px hairlines, plus the single popover shadow on overlays.
- **Don't** fill surfaces or buttons with the accent orange.
- **Don't** add uppercase, letter-spaced labels above headings.
- **Don't** use `faint` for any text a visitor must read.
- **Don't** add looping, scroll-triggered or decorative motion; hover feedback belongs only on interactive elements.
