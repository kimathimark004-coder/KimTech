---
name: KimTech Portfolio
description: I build systems that grow businesses.
colors:
  page-near-black: "#080b0b"
  page-raised: "#0c1110"
  surface: "#101615"
  surface-raised: "#151c1a"
  surface-hover: "#192321"
  line: "#222c29"
  line-strong: "#30413b"
  ink: "#f3f7f5"
  ink-soft: "#d3ded9"
  muted: "#9eada7"
  faint: "#76847e"
  growth-emerald: "#10b981"
  emerald-light: "#45dfb2"
  signal-cyan: "#22d3ee"
  amber-gold: "#f2bf57"
typography:
  display:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "clamp(3.35rem, 6.25vw, 5.55rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.065em"
  headline:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "clamp(2rem, 4vw, 3.15rem)"
    fontWeight: 550
    lineHeight: 1.12
    letterSpacing: "-0.055em"
  body:
    fontFamily: "Inter, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Inter, sans-serif"
    fontSize: "11px"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "0.11em"
  code:
    fontFamily: "ui-monospace, Cascadia Code, Consolas, monospace"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 2.25
rounded:
  xs: "6px"
  sm: "10px"
  md: "16px"
  lg: "23px"
  field: "8px"
components:
  button-primary:
    backgroundColor: "{colors.growth-emerald}"
    textColor: "#05110e"
    rounded: "{rounded.sm}"
    padding: "0 19px"
    height: "48px"
  chip-default:
    backgroundColor: "rgba(255, 255, 255, 0.025)"
    textColor: "#b5c1bb"
    rounded: "{rounded.xs}"
    padding: "3px 8px"
    height: "25px"
  surface-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "19px 17px 18px"
  contact-field:
    backgroundColor: "#0b100e"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "11px 12px"
    height: "45px"
  button-secondary:
    backgroundColor: "rgba(255, 255, 255, 0.025)"
    textColor: "{colors.ink-soft}"
    rounded: "{rounded.sm}"
    padding: "0 19px"
    height: "48px"
---

# Design System: KimTech Portfolio

## Overview

**Creative North Star: "The Growth Systems Console"**

KimTech translates the language of practical software into a personal, welcoming portfolio. A near-black workspace gives the content room to breathe; compact code details, precise borders, and restrained emerald-to-cyan signals suggest systems thinking without making the site feel like a developer dashboard.

The visual story moves from a clear promise to services, honest project evidence, working process, transparent starting points, and a direct invitation to collaborate. Dark surfaces and the technical preview are supporting material: Kim's work and the next step stay in the foreground.

**Key Characteristics:**

- High-contrast near-black foundation with layered green-tinted surfaces.
- Emerald and cyan signal actions, progress, and interactive focus.
- Space Grotesk brings character to headlines; Inter keeps longer copy practical.
- Code and data styling appears only where it carries real meaning.

## Colors

The palette pairs deep neutral surfaces with a clear emerald-to-cyan signal, keeping amber distinct for pricing emphasis.

### Primary

- **Growth Emerald**: primary actions, availability indicators, and positive states.
- **Emerald Light**: emphasized headline words, small icons, and active interface details.

### Secondary

- **Signal Cyan**: focus visibility, secondary emphasis, and the cool end of the action gradient.

### Tertiary

- **Amber Gold**: reserved for "Most popular" pricing labels; do not spread it across ordinary actions.

### Neutral

- **Near-black** and **Raised Near-black**: page canvas and alternate section backgrounds.
- **Deep Green Surface**, **Raised Surface**, and **Hover Surface**: cards and interactive surface states.
- **Soft Ink** and **Primary Ink**: supporting text and high-priority text.
- **Muted Gray-green** and **Faint Gray-green**: secondary copy and low-priority labels.
- **Quiet Line** and **Strong Line**: separators, outlines, and control borders.

### Named Rules

**The Accent Discipline Rule.** Emerald and cyan communicate action or state; amber remains specific to the popular-pricing marker.

## Typography

**Display Font:** Space Grotesk (with a sans-serif fallback)  
**Body Font:** Inter (with a sans-serif fallback)  
**Label/Mono Font:** Inter for interface labels; a system monospace stack for code and implementation details.

**Character:** Space Grotesk gives headings a compact, engineered silhouette with tight tracking. Inter supports calm, highly legible reading, while monospace is reserved for actual code, technical values, and small process markers.

### Hierarchy

- **Display** (600, responsive clamp, tight line-height): the home-page promise and major page titles.
- **Headline** (550, responsive clamp): section headings, balanced and clearly separated from body copy.
- **Title** (550, 24px): card and form-panel titles.
- **Body** (400, 15px, 1.65 line-height): primary reading copy, with descriptions kept to a comfortable measure.
- **Label** (650, 11px, tracked uppercase): short section eyebrows and metadata labels.
- **Code** (400, responsive 11–13px, generous line-height): code-window content only.

### Named Rules

**The Code-For-Meaning Rule.** Use monospace for code, data, and measured values—not as a general-purpose technology decoration.

## Layout

Content sits in a centered, maximum-width column. Desktop gutters are generous and consistent; they tighten on small screens while preserving readable breathing room. Sections use a spacious vertical rhythm, with tinted full-width bands alternating against the page canvas to mark changes in topic without adding visual clutter.

The home hero uses a two-column composition on wide screens: the statement and actions lead on the left, while an illustrative workflow preview sits on the right. It collapses to a single column on tablet and mobile. Service and supporting content grids reduce columns at narrower widths, and the navigation becomes an accessible menu on smaller screens. Responsive breakpoints are 1080px, 820px, 640px, and 380px.

## Elevation & Depth

Depth comes primarily from tonal surface changes and fine borders. Soft, offset shadows distinguish the code preview, form panel, and hoverable cards from the canvas; they should stay subtle and directional rather than become a colored halo. Focus is explicit and keyboard-visible, and reduced-motion preferences remove nonessential animation and scrolling movement.

## Shapes

Corners are softly rounded rather than pill-shaped. Buttons and navigation controls use compact rounding, cards use a more generous radius, and large project or form panels receive the largest silhouette. Fine strokes define surfaces; avoid heavy outlines or decorative clipping.

## Components

### Buttons

- **Character:** compact, confident actions with clear primary/secondary contrast.
- **Primary:** emerald-to-cyan gradient, dark text, comfortable horizontal padding, and a subtle shadow.
- **Secondary:** quiet translucent fill and a strong neutral border; hover introduces a restrained emerald tint.
- **Hover / Focus:** slight upward movement for enabled buttons; preserve the shared cyan keyboard focus outline.
- **Small:** reduce height and padding for navigation and dense card actions.

### Chips

- **Style:** small, low-contrast surface with a fine border and muted text.
- **State:** chips present technology and metadata; reserve amber styling for the popular-pricing badge.

### Cards / Containers

- **Corner Style:** soft medium rounding with a thin quiet border.
- **Background:** deep surface with a faint directional highlight; hoverable cards lift slightly and use a raised surface.
- **Shadow Strategy:** mostly flat at rest; a soft shadow appears on hover or on prominent panels.
- **Internal Padding:** compact in dense service cards and more generous in primary project and contact panels.

### Inputs / Fields

- **Style:** dark inset field, quiet border, readable light text, and compact rounding.
- **Focus:** shift the border toward emerald and brighten the field surface; keep the global focus indicator visible.
- **Error / Disabled:** use explicit form status messaging and preserve the submit button's disabled/loading state.

### Navigation

- **Style:** sticky, translucent near-black header with muted links and an understated brand mark.
- **States:** active and hovered links move to primary ink; the call to action remains visually distinct.
- **Mobile:** replace desktop links with a keyboard-accessible menu panel beneath the header.

### Workflow Preview

- **Character:** a labelled, explicitly illustrative code window with a restrained 3D tilt on desktop and a flat presentation on mobile.
- **Use:** demonstrate the kind of systems thinking Kim applies; never style this illustrative snippet as a real client result.

## Do's and Don'ts

### Do:

- **Do** keep the opening promise and primary contact action visible immediately.
- **Do** label illustrative interface material clearly and distinguish it from verified project work.
- **Do** preserve the honest project empty state until real case studies are available.
- **Do** keep focus states, responsive layouts, and reduced-motion behavior intact.

### Don't:

- **Don't** invent client work, testimonials, or performance claims to fill portfolio space.
- **Don't** use amber as a general-purpose accent or status color.
- **Don't** apply monospace to ordinary copy or use gradients as decorative text treatment.
- **Don't** add glow or blur effects that compete with the content.
