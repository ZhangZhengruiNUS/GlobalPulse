---
name: globalpulse-start-session
description: Use when starting a GlobalPulse session and you need the minimum context needed to continue work without reading the whole repo.
---

# GlobalPulse Start Session

## When To Use
Use this skill at the start of any new GlobalPulse session, especially when you need a fast, progressive reload of project state.

## Workflow
1. Read `memory/PROJECT_BRIEF.md`.
2. Read `memory/ACTIVE_CONTEXT.md`.
3. Read `memory/DECISIONS.md`.
4. Read the latest relevant entry in `memory/PROJECT_LOG.md`.
5. Read `memory/SOURCE_REGISTRY.md` only if the task touches sources, ranking, or analysis.

## Rules
- Do not load unrelated repo areas first.
- Prefer the smallest set of files that answers the current task.
- Summarize the current state back to the user before taking action.
- Keep the reload path short so a new session can resume quickly.

