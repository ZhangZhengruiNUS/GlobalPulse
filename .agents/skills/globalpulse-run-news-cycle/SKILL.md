---
name: globalpulse-run-news-cycle
description: Use when manually running one GlobalPulse news cycle, from source selection through analysis and publish output.
---

# GlobalPulse Run News Cycle

## When To Use
Use this skill when you want to run one manual GlobalPulse cycle and produce a fresh story set.

## Workflow
1. Read the project memory files, including the source registry.
2. Select only approved or explicitly experimental sources for the cycle.
3. Collect articles and normalize them into a shared story shape.
4. Cluster related reports into story groups and score them for importance.
5. Produce cited summaries that separate facts, perspectives, and uncertainty.
6. Write the run result back into `memory/PROJECT_LOG.md` and update `memory/ACTIVE_CONTEXT.md` if the next action changed.

## Guardrails
- Do not invent facts that are not supported by the source set.
- Keep original titles, links, and source names intact.
- Treat platform reaction as a separate signal from news reporting.
- Keep the output shape compatible with a later cloud-runner or LLM API.

