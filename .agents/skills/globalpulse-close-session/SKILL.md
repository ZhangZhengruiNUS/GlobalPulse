---
name: globalpulse-close-session
description: Use when ending a GlobalPulse session and you need to write back the run outcome, decisions, and next steps.
---

# GlobalPulse Close Session

## When To Use
Use this skill at the end of a GlobalPulse session after meaningful progress, research, or implementation work.

## Workflow
1. Summarize what changed during the session.
2. Record milestone-level progress in `memory/PROJECT_LOG.md`.
3. Update `memory/ACTIVE_CONTEXT.md` with the next actionable step.
4. Add new durable decisions to `memory/DECISIONS.md` only when a decision is actually locked.
5. If source coverage changed, update `memory/SOURCE_REGISTRY.md`.

## Guardrails
- Keep the write-back concise and durable.
- Do not duplicate scratch notes into the memory files.
- Prefer one clear next step over a long backlog dump.

