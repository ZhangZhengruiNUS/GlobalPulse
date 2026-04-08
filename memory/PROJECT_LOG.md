# Project Log

## 2026-04-08
- Created the first project memory layer for GlobalPulse.
- Added skill scaffolding for session start, news-cycle execution, and session close.
- Added a GitHub Pages deployment workflow template that expects a future `site/` output folder.
- Defined the first source registry and the initial decision log.
- Implemented the first app scaffold with Vite + React + TypeScript.
- Implemented the first local pipeline: collect, normalize, cluster, rank, analyze, publish.
- Added a Chinese-first newsroom UI that reads `site/data/latest.json` and degrades to preview data when needed.
- Added a region-level analytics adapter stub that stays idle until an endpoint is configured.
- Added sample data generation, pipeline tests, and a production build flow.
- Verified `npm run data:seed`, `npm run test`, and `npm run build`.
- Verified a live `npm run news:cycle` run; current non-blocking warning is GDELT `429` rate limiting.

## Log Format
- Keep entries short.
- Record what changed, why it changed, and what should happen next.
- Use this file as the audit trail for milestone-level progress, not as a scratchpad.
