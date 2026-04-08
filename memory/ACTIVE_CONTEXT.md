# Active Context

## Read Order For New Sessions
1. `memory/PROJECT_BRIEF.md`
2. `memory/ACTIVE_CONTEXT.md`
3. `memory/DECISIONS.md`
4. Latest relevant entry in `memory/PROJECT_LOG.md`
5. `memory/SOURCE_REGISTRY.md` when the task touches sources or ranking

## Current State
- The repo now has a working Vite + React + TypeScript app under `src/`.
- A local manual pipeline exists under `pipeline/` and writes static outputs to `site/data/`.
- Project memory, session skills, README guidance, and a GitHub Pages workflow are all in place.
- `npm run data:seed`, `npm run test`, and `npm run build` pass.
- `npm run news:cycle` runs against live sources and currently completes with partial degradation when some sources fail.

## Immediate Next Steps
- Improve source resilience and ranking quality.
- Add better handling for GDELT rate limits and reduce category skew in live runs.
- Decide the next product slice: richer story detail UX, stronger clustering/ranking, or manual review tooling for AI summaries.

## Operating Constraints
- Keep the manual run flow centered on a local Codex-assisted news cycle until cloud LLM automation is introduced.
- Preserve the source registry as the source of truth for approved and experimental sources.
- Keep write-back concise so a new session can resume from `PROJECT_BRIEF -> ACTIVE_CONTEXT -> DECISIONS -> latest PROJECT_LOG`.
