# ai-rules

Shared working rules for AI coding tools. Edit them here only.

This repository is public. Never add names, project details, data, internal addresses or secrets.

| File | Purpose |
|---|---|
| `AGENTS.md` | Rules loaded in every session |
| `skills/data-reconciliation/SKILL.md` | Loaded for data and report work |
| `skills/executive-report/SKILL.md` | Loaded for management reports and recommendation memos |
| `agents/reviewer.md` | Optional independent reviewer for Claude Code |

When you change `AGENTS.md`, change the version in its first line. Keep the words "Shared rules (version" there: the setup script checks for them.
Cloud sessions can take about two days to pick up a change.
