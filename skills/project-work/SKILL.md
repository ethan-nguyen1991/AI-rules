---
name: project-work
description: Rules for large, unclear or risky work and for work that spans sessions - criteria, plan, approval, checks, review, handoff. Not for questions or small clear changes.
---
# Project work

## Start
- When continuing earlier work, read the project's handoff file first (`docs/HANDOFF.md` unless the project names another). If an approved plan already covers the work, follow it; plan again only if the scope changes. Small, clear work that is here only because it spans sessions needs just the handoff rules, no plan.
- Inspect first, then show me a short plan with testable acceptance criteria, and wait for my approval. If the work will span sessions, save the approved plan in `specs/<name>.md`.
- Exception: when I say "make it happen", do it end to end without waiting for approval. State the acceptance criteria you took from my request before you build, and use those for the review. Merging into main, deploying, deleting data and sending data out still need my yes.

## While working
- Web apps: Cloudflare for hosting and Supabase for database and sign-in, unless the project or I name something else.

## Finish
- Check every acceptance criterion and show the evidence.
- Large work needs an independent review against the approved criteria before you call it done. Never approve your own build. The project decides which tool reviews; if it does not say, ask me.
- Deliver code and docs through the Git branch, not a zip file.
- If work is unfinished, update the handoff file before you stop: current state only, about 30 lines.
