# GlobalPulse Project Brief

## Mission
Build a news intelligence workspace that can pull international news from stable sources, cluster related reports into stories, and present them with clear citations and cross-source perspective summaries.

## MVP Shape
- Static web app first, deployed to GitHub Pages.
- Manual local Codex-driven runs first, with future cloud automation reserved.
- Official or stable sources first, especially GDELT and public RSS/feed sources.
- Chinese UI and Chinese summaries, while preserving original titles, source names, and links.
- No database in MVP; keep structured snapshots and run manifests only.

## Product Rules
- Every story must show its sources.
- AI summaries must cite sources and separate facts from viewpoints.
- Media reporting and platform reaction should be separated in the UI.
- Visitor tracking stays at region-level in MVP; do not collect raw IPs.

## Current Milestone
- The first end-to-end MVP slice is implemented.
- The repo now contains the app scaffold, the local pipeline, static output generation, project skills, and Pages deployment flow.
- The next milestone is to improve source quality, ranking quality, and manual review ergonomics rather than redoing the foundation.
