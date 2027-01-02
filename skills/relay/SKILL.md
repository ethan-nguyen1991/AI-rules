---
name: relay
description: "Run approved coding tasks through the local relay (one AI builds, checks run, another reviews) for any project, and report the result to Telegram. Use when asked to add a project to the relay, write or run a relay task, check relay status, or turn its Telegram notice on or off."
---
# Relay

The relay is a script installed on the owner's Mac at `~/.a2p-relay/tool/relay` (source: the owner's private `relay` repository). It builds an approved task in a separate Git worktree, runs the project's checks, has a second AI review, and pushes branch `relay/<task>`. Its own `README.md` (in the installed copy) is the reference for outcomes, exit codes and limits; read it when this file does not answer.

## Rules
- Mac only. In a cloud session, say that the relay cannot run there and stop.
- A real run uses plan allowance: start one only when the owner asked for it. Check that no other run is active for the project first.
- Only the owner approves a task. Never write or change the `Approved:` line or the acceptance criteria yourself.
- The relay never merges or deploys. Merging a `relay/` branch and deploying each need the owner's yes, naming the branch and the target.
- Never print or copy the notify secret, and never edit the installed tool as part of using it.

## Add a project
1. The repository is a Git clone at `~/Github/<project>` with an `origin` remote.
2. Create `~/.a2p-relay/<project>/config.json`, then show it to the owner before the first run. Keep `sandbox`: without it the checks run code the builder wrote with no sandbox.

```json
{
  "maxRounds": 3,
  "maxCalls": 8,
  "remote": "origin",
  "sandbox": "macos-sandbox-exec",
  "push": true,
  "setup": [],
  "checks": [{"cwd": ".", "cmd": ["node", "--test"], "minutes": 5}],
  "protected": ["^specs/", "^tools/", "^\\.github/", "(^|/)(AGENTS|CLAUDE|CLAUDE\\.local|GEMINI)\\.md$", "(^|/)\\.(claude|gemini|agent|agents|cursor|antigravity|vscode|githooks)/", "(^|/)\\.mcp\\.json$", "(^|/)\\.git(attributes|modules)$", "(^|/)(package|package-lock|npm-shrinkwrap)\\.json$", "(^|/)(yarn\\.lock|pnpm-lock\\.yaml)$", "(^|/)\\.npmrc$", "(^|/)wrangler[^/]*\\.(toml|jsonc?)$", "(^|/)\\.env", "(^|/)\\.dev\\.vars", "\\.(pem|key|p12|pfx)$"],
  "maxDiffKB": 200,
  "builder": {"minutes": 30, "model": ""},
  "reviewer": {"minutes": 15, "model": "sonnet", "maxTurns": 30}
}
```

Set `checks` and `setup` to the project's real commands, and add its deploy scripts to `protected`.

- Declare the test environment in the same file when checks need a venv, browsers or other large tools: `testEnv`, a list of `{cmd, minutes}` steps with pinned versions that install into `$RELAY_ENV`; checks use them from `$RELAY_ENV`. The relay builds it once per project and reuses it. Never copy such tools into a run folder by hand. Show the steps to the owner: they run with network access, outside the sandbox.

## Write a task
File name: lowercase letters, digits and hyphens (3 to 61 characters); it becomes the branch `relay/<name>`. Only these three sections are allowed, and criteria are numbered in order.

```markdown
# <title>

Approved: <the owner writes yes>
Base: main

## Goal
<one outcome>

## Acceptance
1. <checkable from the diff and the check results>

## Notes
<optional>
```

Without `Base:` the relay starts from `develop`; set it to a branch that exists on `origin`.

## Run
```sh
node <this skill folder>/run.mjs <project> <task.md> [more-tasks.md]
```
- A run can take a long time: start it in the background and keep its log.
- Records are in `~/.a2p-relay/<project>/runs/<task>/` (`state.json`, `report.md`, step logs).
- `PAUSED` or `PUSH_FAILED`: run the same command again. `STOPPED` or `REJECT`: read the report; a retry needs a new task name.
- Overrides: `RELAY_REPO` (repository folder, same name as the project), `RELAY_TOOL` (path to `relay.mjs`), `RELAY_HOME`.

## Telegram
- On: `touch ~/.a2p-relay/telegram-on`. Off: `rm ~/.a2p-relay/telegram-on`. One switch for all projects.
- The switch alone is not enough: the relay also needs `~/.a2p-relay/notify-secrets-path`, a file naming the secrets file that holds `HERMES_NOTIFY_SECRET`, and the local notification service (see the tool's README). If either is missing it only prints one line on stderr.
- A command refused before any task starts (unapproved or invalid task, duplicate name, bad config, a `run.mjs` error) sends nothing; read the terminal.
- One message when a run command ends, with the project, the time and each task's outcome. An interrupted run sends nothing, and neither does work done outside the relay.
- The Telegram commands `/relay_status`, `/relay_waiting`, `/relay_start`, `/relay_stop`, where installed, cover every project. `/relay_start` runs only queued tasks, shown first. `/relay_merge` merges one accepted branch and `/relay_staging` puts one item on staging, each by the number the owner types. There is no production command.
- Queue a task for them: `node ~/.a2p-relay/tool/relay/relay-control.mjs add <project> <task.md>` (approved tasks only).
- A schedule uses `relay-control.mjs run <project>`; `run` without a project does nothing unless `/relay_start` has just confirmed. Set or change a schedule only when the owner asks.
