# Source Registry

## Registry Rules
- Treat this file as the source-of-truth list for approved feeds and experimental connectors.
- Keep `enabled` conservative. Add sources only when their access path is stable enough to cite and re-run.
- Prefer sources that expose a clear feed, API, or repeatable public page.

## Active MVP Registry

| id | name | country | language | type | ownership_or_affiliation | access_mode | risk_level | enabled | notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `gdelt-global` | GDELT DOC 2.0 | INTL | multi | aggregator | GDELT Project | API | low | true | Broad discovery layer; currently subject to occasional `429` rate limits. |
| `bbc-world` | BBC World | GB | en | public-broadcaster | BBC | RSS | low | true | Stable baseline for international coverage. |
| `npr-world` | NPR World | US | en | public-broadcaster | NPR | RSS | low | true | US public-media perspective. |
| `guardian-world` | The Guardian World | GB | en | private-media | Guardian Media Group | RSS | low | true | Working after parser hardening. |
| `aljazeera-all` | Al Jazeera | QA | en | private-media | Al Jazeera Media Network | RSS | low | true | Useful for MENA and geopolitics coverage. |

## Deferred / Optional Connectors

| id | name | country | language | type | ownership_or_affiliation | access_mode | risk_level | enabled | notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `x` | X | Global | Multi | social | X Corp | API | high | false | Optional reaction layer once credentials and budget are ready. |
| `reddit` | Reddit | Global | English | forum | Reddit | API | medium | false | Optional public reaction layer once adapter work is added. |
| `truth-social` | Truth Social | US | English | social | Trump Media & Technology Group | public pages | high | false | Experimental only; not part of MVP mainline. |
