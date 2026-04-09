# DESIGN.md

## GlobalPulse UI Direction

GlobalPulse uses a blended `Sanity + Notion` visual language.

This file is the default design brief for all future UI changes unless a task explicitly overrides it.

## Design Thesis

Build a newsroom workspace, not a marketing page and not a generic SaaS dashboard.

- `Sanity` influence: editorial structure, content-first hierarchy, red-accented signals, sharp scanning, disciplined information layout.
- `Notion` influence: warm paper surfaces, serif display typography, soft spacing, calm reading rhythm, understated chrome.

The product should feel like an international news desk where stories are selected, compared, and read in one place.

## Product Character

- Chinese-first utility interface.
- Calm, premium, editorial, and operational.
- Dense enough for serious reading, but never crowded.
- Elegant rather than flashy.

## Hard Rules

- Preserve the current interaction model unless the task explicitly asks to change it.
- Desktop stays `story rail + reading pane`.
- Mobile stays `list + full-screen detail overlay`.
- Avoid hero-first marketing structures.
- Avoid dashboard-card mosaics.
- Avoid dark glassmorphism unless explicitly requested.
- Avoid multiple accent colors competing for attention.
- Avoid oversized decorative UI that weakens reading flow.

## Layout Rules

### Global Frame

- Use a warm paper-like page background.
- Keep outer framing light and editorial.
- Major panels can have soft borders and restrained shadows, but should not feel like floating glass cards.

### Header

- Treat the top area like a masthead.
- Brand is prominent.
- Metadata reads like publication context or desk context.
- Filters should be calm and compact.

### Story Rail

- Left rail should feel like an editorial index.
- Story items should scan vertically with strong title hierarchy.
- Use dividers, numbering, category tags, and source hints instead of bulky cards.
- Selection state should be obvious but restrained.

### Reading Pane

- Right pane should feel like a reading surface.
- Prioritize title, summary, evidence, and timeline.
- Keep typography comfortable for long reading.
- Use serif for major headings and sans-serif for interface text.
- Section transitions should rely on spacing and rules more than heavy boxes.

## Typography

- Display/headline font mood: serif, editorial, high contrast.
- UI/body font mood: neutral sans-serif, readable in Chinese.
- Headlines should feel deliberate and publication-like.
- Metadata should be smaller, quieter, and highly scannable.

## Color System

- Base: warm ivory, sand, paper, parchment tones.
- Text: deep brown/ink, not pure black.
- Accent: restrained terracotta / brick red.
- Muted text: warm gray-brown.
- Links and active states should use accent subtly.

## Component Guidance

### Preferred

- Divided lists
- Inline metadata rows
- Quiet pills
- Small evidence chips
- Editorial section headings
- Reading notes and desk notes

### Avoid

- Thick card borders everywhere
- Neon highlights
- Loud gradients behind content
- Oversized badges
- Decorative icons without scanning value

## Motion

- Motion should be minimal and useful.
- Allow gentle hover lift and subtle state changes.
- Do not add ornamental animation that distracts from reading.

## Content Style

- UI copy should sound operational, not promotional.
- Section labels should explain function clearly.
- Headlines and labels must remain concise.
- Facts, viewpoints, and uncertainty should stay visually distinct.

## Implementation Reminder

When modifying UI in this repo:

1. Check this `DESIGN.md` first.
2. Default to this style language.
3. If a new design choice conflicts with this file, update this file intentionally rather than drifting silently.
