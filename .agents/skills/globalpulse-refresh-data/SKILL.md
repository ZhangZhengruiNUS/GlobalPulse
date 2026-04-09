---
name: globalpulse-refresh-data
description: Generate and optionally publish the latest GlobalPulse news and analysis dataset through the manual Codex-assisted workflow. Use when the user asks to refresh latest news, fetch fresh stories, regenerate `site/data/latest.json`, or update the page's underlying dataset before cloud LLM automation exists.
---

# GlobalPulse Refresh Data

## Workflow
1. Read `memory/PROJECT_BRIEF.md`, `memory/ACTIVE_CONTEXT.md`, `memory/DECISIONS.md`, the latest relevant entry in `memory/PROJECT_LOG.md`, and `memory/SOURCE_REGISTRY.md`.
2. Treat this skill as the authoritative refresh path while news collection and analysis still depend on local Codex judgment rather than a cloud LLM API.
3. Run `npm run news:cycle` from the repo root to collect, rank, analyze, and publish a fresh dataset into `site/data/latest.json`.
4. Inspect the run result and surface any warnings, partial source failures, or degraded coverage to the user instead of hiding them.
5. If the user explicitly wants the deployed GitHub Pages page updated, run `npm run build` and follow the normal git push flow so the Pages workflow redeploys with the new dataset.
6. Write back milestone-level changes to `memory/PROJECT_LOG.md`, and update `memory/ACTIVE_CONTEXT.md` or `memory/DECISIONS.md` only when the project state or operating rule changed.

## Guardrails
- Do not rely on any in-page refresh control to generate new data.
- Keep the source set within `memory/SOURCE_REGISTRY.md` and preserve original titles, links, and source names.
- Keep summaries and analysis grounded in collected citations; do not invent facts or certainty.
- Separate "refresh the local dataset" from "publish the deployed page"; only push when the user asked for publication.
- Keep the output shape compatible with a future cloud runner and hosted LLM API.

