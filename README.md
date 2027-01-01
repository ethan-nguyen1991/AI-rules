# ai-rules

Shared working rules for AI coding tools. Edit them here only.

This repository is public. Never add names, project details, data, internal addresses or secrets.

| File | Purpose |
|---|---|
| `AGENTS.md` | Short rules loaded in every session, and which skill to load for which work |
| `skills/project-work/SKILL.md` | Loaded for large, unclear or risky work, and work that spans sessions |
| `skills/data-reconciliation/SKILL.md` | Loaded for work on data values |
| `skills/executive-report/SKILL.md` | Loaded for management reports and recommendation memos |
| `skills/grenade-html-page/` | Loaded for HTML pages and app styling; `ethan-design.md` holds the brand (colors, fonts, logo, components). Adapted from an MIT-licensed skill, see its `LICENSE` |
| `skills/relay/` | Loaded to run coding tasks through the local relay; `run.mjs` is the launcher for any project. macOS only. Test: `node --test tests/relay-run.test.mjs` |
| `agents/reviewer.md` | Optional independent reviewer for Claude Code |
| `settings/claude-code-permissions.json` | Claude Code only: blocks reading secret files, asks before pushing to main, deploying or mass deleting |
| `CHANGELOG.md` | What changed in each version, why, and how it was checked |
| `SCORECARD.md` | Weekly numbers that show whether the rules help |
| `tests/rule-tests.md` | Prompts to re-run after every rule change |

When you change `AGENTS.md` or a skill, change the version in the first line of `AGENTS.md` and add an entry to `CHANGELOG.md`. Keep the words "Shared rules (version" there: the setup script checks for them.
A new skill must also be added to the cloud setup script and to the install commands for each machine.
The permission file is merged into each machine's own `~/.claude/settings.json`. It catches the usual form of a command, not every form, so the written rules still apply.
Cloud sessions can take about two days to pick up a change.
