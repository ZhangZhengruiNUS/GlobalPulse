# Project Log

## 2026-04-10
- Added a project-level `DESIGN.md` that locks the default UI direction to a `Sanity + Notion` blend for future GlobalPulse visual work.
- Refined the newsroom workspace styling so the left story rail reads more like an editorial index and the right pane reads more like a warm paper-like reading surface.
- Repaired Chinese UI copy corruption in `src/app.tsx` and kept the mojibake fallback layer in `src/presentation.ts` for bad static datasets.
- Added a project skill for refreshing latest data and a WeChat completion notification skill, then committed the session changes in `f1b63b1`.
- Ran a manual data refresh that generated `run-20260410t060143z`; the dataset published only 8 stories from `NPR World` after `GDELT`, `BBC World`, `The Guardian World`, and `Al Jazeera` all failed with `fetch failed`, so the local snapshot is currently degraded rather than broadly sourced.
- The next step is a second-pass polish focused on typography rhythm, story rail density, and citation/timeline readability.

## 2026-04-09
- Initialized the local repo, created the public GitHub repository, fixed the Pages base path, and pushed `main` so the GitHub Pages deployment path is live.
- Improved pipeline resilience by adding GDELT retry handling and a light category-diversity rebalance in ranking; verified with tests and build.
- Reworked the frontend repeatedly from the original hero-led layout into a utility-first newsroom workspace.
- Fixed Chinese UI copy in `src/` and added frontend fallback generation so corrupted summary/analysis text in static datasets does not render as mojibake.
- Landed the current interaction model: desktop uses a left rail list + right detail reading pane, while compact layouts open story detail in a full-screen overlay.
- Added a dedicated skill path for refreshing latest news-and-analysis data and removed the in-page refresh button so data generation stays in the manual Codex workflow for now.
- The current open task is not the core workflow anymore; it is the final layer of visual refinement for the left story rail and the right reading surface.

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
