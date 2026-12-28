---
name: KimTech Portfolio
description: I build systems that grow businesses across light, dark, and system themes.
colors:
  page-near-black: "#08090a"
  surface: "#0e1012"
  surface-raised: "#14171a"
  surface-hover: "#191c20"
  page-warm-cream: "#f7f4ec"
  light-surface: "#efede5"
  light-surface-raised: "#fffdf6"
  light-ink: "#0e1012"
  light-growth-emerald: "#087650"
  light-signal-cyan: "#087e91"
  line: "rgba(242, 239, 230, 0.08)"
  line-strong: "rgba(242, 239, 230, 0.16)"
  ink: "#f2efe6"
  ink-soft: "rgba(242, 239, 230, 0.82)"
  muted: "rgba(242, 239, 230, 0.64)"
  faint: "rgba(242, 239, 230, 0.5)"
  growth-emerald: "#10b981"
  signal-cyan: "#22d3ee"
  amber-gold: "#f2bf57"
  amber-ink: "#171107"
  ink-on-accent: "#05110e"
  error: "#ff9a87"
  error-soft: "#f0bbb2"
typography:
  display:
    fontFamily: "Outfit, sans-serif"
    fontSize: "clamp(3.35rem, 7.4vw, 6rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Outfit, sans-serif"
    fontSize: "clamp(2rem, 4vw, 3.15rem)"
    fontWeight: 550
    lineHeight: 1.12
    letterSpacing: "-0.035em"
  editorial:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "inherit"
    fontWeight: 400
    lineHeight: "inherit"
    letterSpacing: "-0.035em"
  body:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Plus Jakarta Sans, sans-serif"
    fontSize: "13px"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "0.01em"
  code:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 2.25
rounded:
  xs: "6px"
  sm: "10px"
  md: "16px"
  lg: "23px"
  field: "8px"
spacing:
  space-1: "8px"
  space-2: "16px"
  space-3: "24px"
  space-4: "32px"
  space-5: "40px"
components:
  button-primary:
    backgroundColor: "var(--gradient)"
    textColor: "{colors.ink-on-accent}"
    rounded: "{rounded.sm}"
    padding: "0 19px"
    height: "48px"
  chip-default:
    backgroundColor: "rgba(242, 239, 230, 0.025)"
    textColor: "{colors.ink-soft}"
    rounded: "{rounded.xs}"
    padding: "3px 8px"
    height: "25px"
  surface-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "32px"
  contact-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "11px 12px"
    height: "45px"
  button-secondary:
    backgroundColor: "rgba(242, 239, 230, 0.025)"
    textColor: "{colors.ink-soft}"
    rounded: "{rounded.sm}"
    padding: "0 19px"
    height: "48px"
---

# Design System: KimTech Portfolio

## Overview

**Creative North Star: "The Proof-First Studio"**

KimTech is a personal portfolio for clear capability and verifiable work. A warm near-black or warm-cream canvas, generous spacing, and editorial typography let the work and its context lead; a restrained emerald-to-cyan signal marks action and selected pricing without turning the site into a dashboard. Visitors can choose light, dark, or follow their system preference; theme changes preserve the same hierarchy and component contrast.

The visual story moves from a clear promise to services, honest project evidence, working process, transparent starting points, and a direct invitation to collaborate. The illustrated code preview is explicitly labeled, and empty project or testimonial states remain honest until real material is available.

**Key Characteristics:**

- Warm-cream text on near-black in dark mode; near-black text on warm cream in light mode, with flat surfaces and fine neutral borders in both.
- Emerald and cyan signal actions and featured pricing; amber is reserved for popular-price badges.
- Outfit headlines, Plus Jakarta Sans body copy, Instrument Serif accents, and JetBrains Mono for real code.
- Code and data styling appears only where it carries real meaning.
- A subtle grain texture and one slow-breathing emerald glow behind the home hero; no decorative grid or extra ambient gradients.
- The tool strip moves continuously at a restrained pace, pauses on fine-pointer hover, and becomes a static wrap when reduced motion is requested.

## Colors

The palette pairs deep neutral surfaces or warm-cream light surfaces with a clear emerald-to-cyan signal, keeping amber distinct for pricing emphasis. Theme variants share semantic tokens so the same interface stays legible without changing its layout.

### Primary

- **Growth Emerald**: primary actions, availability indicators, and positive states.

### Secondary

- **Signal Cyan**: focus visibility and the cool end of the signature action and featured-pricing gradient.

### Tertiary

- **Amber Gold**: reserved for "Most popular" pricing labels; do not spread it across ordinary actions.

### Neutral

- **Near-black**: `#08090a`; **Charcoal Surface**: `#0e1012`; **Raised Surface**: `#14171a`.
- **Warm Cream**: `#f2efe6`; use tinted alpha variants for secondary text and fine borders.
- **Light Canvas**: `#f7f4ec`; **Light Surface**: `#efede5`; **Light Raised Surface**: `#fffdf6`.
- **Light Primary Ink**: `#0e1012`; **Light Emerald**: `#087650`; **Light Cyan**: `#087e91`.
- **Soft Ink** and **Primary Ink**: supporting text and high-priority text.
- **Quiet Line** and **Strong Line**: cream at 8% and 16% opacity for separators and controls.

### Named Rules

**The Accent Discipline Rule.** Emerald and cyan communicate action or featured pricing; amber appears only in the popular-pricing badge.

## Typography

- **Display Font:** Outfit (with a sans-serif fallback)
- **Body Font:** Plus Jakarta Sans (with a sans-serif fallback)
- **Editorial Accent:** Instrument Serif
- **Mono Font:** JetBrains Mono for code and measured implementation details.

**Character:** Outfit gives headings confident shape without crowding the copy. Plus Jakarta Sans supports calm, highly legible reading; Instrument Serif adds a restrained editorial note; monospace is reserved for actual code and measured values.

### Hierarchy

- **Display** (600, responsive clamp to 6rem, 1.02 line-height): the home-page promise and major page titles.
- **Headline** (550, responsive clamp): section headings, balanced and clearly separated from body copy.
- **Title** (550, 24px): card and form-panel titles.
- **Body** (400, 16px, 1.65 line-height): primary reading copy, with descriptions kept to a comfortable measure.
- **Label** (650, 13px): short section eyebrows and metadata labels.
- **Code** (400, responsive 11–13px, generous line-height): code-window content only.

### Named Rules

**The Code-For-Meaning Rule.** Use monospace for code, data, and measured values—not as a general-purpose technology decoration.

## Layout

Content sits in a centered, maximum-width column. An 8px spacing base and 96–160px desktop section rhythm provide generous separation; mobile section padding stays within 64–96px. Cards use 12-column bento compositions on wide screens, simplifying to two columns and then one as space narrows. The technology toolkit is a continuous horizontal strip that pauses on hover and becomes a static wrapping list for reduced-motion preferences.

The home hero uses a two-column composition on wide screens: the statement and actions lead on the left, while an illustrative workflow preview sits on the right. It collapses to a single column on tablet and mobile. Service and reason cards use deliberately varied spans rather than identical tiles; the navigation becomes an accessible menu on smaller screens. Responsive breakpoints are 1080px, 820px, 640px, and 380px.

## Elevation & Depth

Depth comes primarily from tonal surface changes and fine borders. The hero glow is the only atmospheric blur; offset neutral shadows distinguish the code preview and focused surfaces. Its 22-second opacity-and-scale breath is the only continuous ambient motion beyond the technology strip. The strip pauses on fine-pointer hover and is static when reduced motion is requested. Hover lifts are limited to fine pointers, while touch keeps native scrolling and unanimated hover states. Lenis smooths wheel and anchor scrolling only when reduced motion is not requested; reduced-motion preferences keep the glow static and scrolling native. The brief logo mark entrance remains reduced-motion-aware.

## Shapes

Corners are softly rounded rather than pill-shaped. Buttons and navigation controls use compact rounding, cards use a more generous radius, and large project or form panels receive the largest silhouette. Fine strokes define surfaces; avoid heavy outlines or decorative clipping.

## Components

### Buttons

- **Character:** compact, confident actions with clear primary/secondary contrast.
- **Primary:** emerald-to-cyan gradient, theme-appropriate high-contrast text, comfortable horizontal padding, and a neutral offset shadow.
- **Secondary:** quiet translucent fill and a strong neutral border; hover introduces a restrained emerald tint.
- **Hover / Focus:** slight upward movement for enabled buttons; preserve the shared cyan keyboard focus outline.
- **Small:** reduce height and padding for navigation and dense card actions.

### Chips

- **Style:** small, low-contrast surface with a fine border and muted text.
- **State:** chips present technology and metadata; reserve amber styling for the popular-pricing badge.

### Cards / Containers

- **Corner Style:** soft medium rounding with a thin quiet border.
- **Background:** flat theme-aware neutral surface; hoverable cards lift slightly and use a raised surface.
- **Shadow Strategy:** mostly flat at rest; a soft shadow appears on hover or on prominent panels.
- **Internal Padding:** compact in dense service cards and more generous in primary project and contact panels.

### Inputs / Fields

- **Style:** theme-aware inset field, quiet border, readable text, and compact rounding.
- **Focus:** shift the border toward emerald and brighten the field surface; keep the global focus indicator visible.
- **Error / Disabled:** use explicit form status messaging and preserve the submit button's disabled/loading state.

### Navigation

- **Style:** sticky theme-aware header with muted links and an understated brand mark.
- **States:** active and hovered links move to primary ink; the call to action remains visually distinct.
- **Mobile:** replace desktop links with a keyboard-accessible menu panel beneath the header.
- **Theme:** a native, keyboard-operable Light / Dark / System selector uses the shared semantic tokens without changing layout or content hierarchy.

### Workflow Preview

- **Character:** a labelled, explicitly illustrative code window with a restrained 3D tilt on desktop and a flat presentation on mobile.
- **Use:** demonstrate the kind of systems thinking Kim applies; never style this illustrative snippet as a real client result.

## Do's and Don'ts

### Do:

- **Do** keep the opening promise and primary contact action visible immediately.
- **Do** label illustrative interface material clearly and distinguish it from verified project work.
- **Do** preserve the honest project empty state until real case studies are available.
- **Do** keep focus states, responsive layouts, and reduced-motion behavior intact.
- **Do** keep touch scrolling native and restrict hover-driven lifts to fine pointers.
- **Do** preserve readable surfaces, accent contrast, and focus visibility in both themes.

### Don't:

- **Don't** invent client work, testimonials, or performance claims to fill portfolio space.
- **Don't** use amber as a general-purpose accent or status color.
- **Don't** apply monospace to ordinary copy or use gradients as decorative text treatment.
- **Don't** add glow or blur effects that compete with the content.
- **Don't** animate every section into view or smooth scroll for visitors who request reduced motion.
- **Don't** let the technology marquee move for visitors who request reduced motion.
