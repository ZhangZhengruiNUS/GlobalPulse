---
name: wechat-task-notify
description: Send a WeChat completion notification through the installed claude-to-im bridge when the user asks for "完成后通知我到微信", "做完提醒我", "完成后发微信", or similar. Use this when a coding or research task should push a final summary to the user's WeChat after the work finishes.
---

# WeChat Task Notify

Use this skill when the user wants a task completion ping in WeChat.

## Preconditions

- The local `claude-to-im` bridge must already be installed and running.
- The user should bind the current WeChat chat as the notification target once by sending `/notify here` in WeChat.
- If notification routing is uncertain, suggest `/notify status` in WeChat.

## Workflow

1. Do the actual task first. Do not send the notification before the work is complete or blocked.
2. At the end, build a short completion summary:
   - what finished
   - important outcome
   - any remaining risk or blocker
3. Run the bundled PowerShell wrapper:

```powershell
powershell -ExecutionPolicy Bypass -File "<skill-dir>\\scripts\\send-wechat-notify.ps1" -Title "任务完成" -Body "<summary>" -Source "codex" -Cwd "<current-workdir>" -Project "<project-name>"
```

4. If the task failed or was blocked, still notify with a truthful summary and a title like `任务未完成`.

## Defaults

- Default title: `任务完成`
- Default source: `codex`
- Default cwd: current working directory
- Default project: basename of cwd

## Notes

- Keep the WeChat notification short. It is a push, not a changelog.
- Prefer one compact paragraph in `-Body`.
- If the shell cannot write to the bridge runtime directory due to sandboxing, rerun the wrapper with escalation.
