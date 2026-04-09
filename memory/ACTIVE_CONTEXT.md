# Active Context

## Read Order For New Sessions
1. `memory/PROJECT_BRIEF.md`
2. `memory/ACTIVE_CONTEXT.md`
3. `memory/DECISIONS.md`
4. Latest relevant entry in `memory/PROJECT_LOG.md`
5. `memory/SOURCE_REGISTRY.md` when the task touches sources or ranking

## Current State
- The repo now has a working Vite + React + TypeScript app under `src/` and a manual local pipeline under `pipeline/`.
- The project is now a real Git repository, has a public GitHub repository, and is configured for GitHub Pages deployment.
- `npm run test` and `npm run build` pass after the latest pipeline and UI changes.
- GDELT fetches now retry before failing, and ranking includes a light category-diversity rebalance.
- The current frontend is no longer hero-first; it is a newsroom-style list-detail workspace.
- Desktop layout now uses a left story rail plus a sticky right reading pane; compact layouts open story detail in a full-screen overlay.
- The frontend now repairs corrupted Chinese presentation text by generating readable fallback summaries and analysis blocks when static data contains mojibake.
- Fresh news-and-analysis dataset generation is now intended to be triggered through a dedicated skill, and the in-page refresh button is being removed so the UI stays read-only.

## Immediate Next Step
- Refine the visual system of the current list-detail workspace: make the left rail feel more editorial and make the right reading pane feel more premium and less component-like, without changing the interaction model again.

## Operating Constraints
- Keep the manual run flow centered on a local Codex-assisted news cycle until cloud LLM automation is introduced.
- Treat latest-data refresh as an operator-triggered skill workflow until a cloud runner and LLM API are in place.
- Preserve the source registry as the source of truth for approved and experimental sources.
- Keep write-back concise so a new session can resume from `PROJECT_BRIEF -> ACTIVE_CONTEXT -> DECISIONS -> latest PROJECT_LOG`.
