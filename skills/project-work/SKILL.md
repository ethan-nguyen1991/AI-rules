---
name: project-work
description: "Rules for large, unclear or risky work and for work that spans sessions: goal, plan, approval, checks, review, handoff. Not for questions or small clear changes, code included."
---
# Project work

## Start
- I own the goal and the acceptance criteria. Never change, relax or add criteria without my approval.
- When continuing earlier work, read the project's handoff file first (`docs/HANDOFF.md` unless the project names another). If an approved plan already covers the work, follow it; plan again only if the scope changes. Small, clear work that is here only because it spans sessions needs just the handoff rules, no plan.
- Otherwise look at what exists, then show me a short plan with testable acceptance criteria, and wait for my approval. In a repo, if the work will span sessions, save the approved plan in `specs/<name>.md`.
- If the repo is a product that other people use, keep one page in `docs/PRODUCT.md`: problem and users, how success is measured, out of scope, reject if, next work, decisions with reasons. Ask me for what you do not know. Skip it for personal tools and small work.
- When I say "make it happen", do it end to end without waiting for approval of the plan. State the acceptance criteria you took from my request before you build, and use those for the review. Merging into main, deploying, deleting data and sending data out still need my yes.

## While working
- If the same check fails twice, try one different fix. If it still fails, stop and show me the evidence.
- Web apps: Cloudflare for hosting and Supabase for database and sign-in, unless the project or I name something else.
- Test data is made up or de-identified. Never commit secrets.

## Finish
- Check every acceptance criterion and show the evidence. List what you could not run under "Not verified", with the reason.
- Large work needs an independent review against the approved criteria before you call it done. Never approve your own build. The project decides which tool reviews; if it does not say, ask me.
- For such a product, add one line to `CHANGELOG.md` for each change you propose to merge into main: date, what users get, how it was checked. Passing tests is not proof of success: when a success measure has real data, record the result and date beside it in `docs/PRODUCT.md`; until then write "not measured".
- Deliver code and docs through a working Git branch, not a zip file.
- If work is unfinished, update the handoff file before you stop: current state only, about 30 lines.
