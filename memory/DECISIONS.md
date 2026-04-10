# Decisions

## Locked Decisions

| Date | Decision | Why |
| --- | --- | --- |
| 2026-04-10 | Future UI refinements default to the project-level `Sanity + Notion` design brief in `DESIGN.md`. | The product now has a chosen visual direction, and future UI work should follow one shared design source instead of drifting between ad hoc styles. |
| 2026-04-09 | Latest news-and-analysis refresh stays skill-triggered rather than in-page triggered. | The refresh flow depends on model-assisted collection and analysis, so it should remain an explicit operator workflow until a cloud runner and LLM API are ready. |
| 2026-04-09 | The current product UI direction is utility-first rather than slogan-first. | The user explicitly rejected hero-heavy marketing language and wants the product to read like a newsroom workspace. |
| 2026-04-09 | The current newsroom interaction model is desktop list-detail plus mobile full-screen detail overlay. | This resolves the broken reading flow of selecting below and then scrolling back up to see detail. |
| 2026-04-08 | GitHub Pages is the first deployment target. | Static hosting is enough for the MVP UI and keeps the footprint small. |
| 2026-04-08 | Manual local Codex-assisted runs are the first execution mode. | This avoids premature cloud complexity while analysis quality is still being shaped. |
| 2026-04-08 | Official/stable sources first. | International news needs consistency and traceability more than aggressive coverage. |
| 2026-04-08 | GDELT + public RSS/feed sources are the MVP backbone. | They give broad discovery without depending on one vendor or one platform. |
| 2026-04-08 | X and Reddit are optional later adapters, not launch blockers. | They are useful for reaction signals but should not hold up the main pipeline. |
| 2026-04-08 | Truth Social stays out of MVP. | No official public developer API was confirmed during research. |
| 2026-04-08 | No database in MVP. | Use structured snapshots and run manifests first, then add storage when the pipeline stabilizes. |
| 2026-04-08 | Visitor tracking is region-level only for now. | Raw IP collection would require extra backend and privacy work. |
| 2026-04-08 | UI language is Chinese first. | The product owner wants Chinese-first reviewability and operations. |
| 2026-04-08 | Story output target is 20 stories per run. | Enough depth for analysis without turning the MVP into a firehose. |
| 2026-04-08 | GitHub Pages deploys built `dist/`, not raw `site/`. | `site/` now holds data/public assets while the actual app comes from Vite build output. |
| 2026-04-08 | Keep a project-local `.npmrc.temp` for clean installs. | The user-level npm config can point to a broken local proxy or mirror, so the project needs a reliable bypass. |
| 2026-04-08 | Live source failures are warnings, not fatal for a run. | The pipeline should still publish a usable bulletin when one source is rate-limited or temporarily broken. |

## Open For Later
- Cloud scheduling strategy.
- Cloud LLM provider choice.
- Database and object storage design.
- Whether to promote social connectors into the main ranking pipeline.
