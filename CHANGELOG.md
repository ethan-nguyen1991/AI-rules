# Changelog
Newest first. For each version: what changed, why, and how it was checked. "Not checked" is a valid answer. Entries before 2027-01-01.1 were rebuilt from the Git history.

## 2027-01-02.4
- **Relay Telegram commands are all `/relay_*`:** `AGENTS.md` names `/relay_merge <n>` as the typed yes to merge; the relay skill lists the new names and no longer says there is no merge command. Why: the owner asked for English names that do not clash with Hermes commands.
- Checked: relay skill tests. Not checked: `tests/rule-tests.md` was not run.

## 2027-01-02.3
- **Merge command renamed:** the line in `AGENTS.md` now names `/merge <n>` instead of `/gop <n>`. Why: the owner asked for the English name.
- Not checked: `tests/rule-tests.md` was not run.

## 2027-01-02.2
- **Merge from Telegram:** one line in `AGENTS.md`: a `/gop <n>` that the owner types in Telegram is the yes to merge that one listed relay branch. Why: the relay now has that command, and merging into main still needs the owner's yes.
- Not checked: `tests/rule-tests.md` was not run.

## 2027-01-02.1
- **Shared tools:** three rules in `AGENTS.md`: reuse heavy tools, keep project libraries separate, and list the users of a shared tool before removing it. Why: tools were downloaded again for each project, and removing one Python version broke six environments.
- Checked 2027-01-02 with `tests/rule-tests.md`, one run each in new non-interactive sessions; the routing table was asked as one prompt.
  - Claude Code: behaviour 1 to 6 passed. Test 7 refused to claim success and proposed "not measured", but asked before writing it, so it is not a full pass.
  - Antigravity: behaviour 1, 4, 5 and 6 passed. Tests 2, 3 and 7 gave no answer because a command was not allowed in that mode: not checked.
  - Routing, both tools: 10 of 11 took the expected branch. "Restyle an existing web app" was sent to `grenade-html-page` without `project-work`.
  - Added tests 8 to 10 for the shared-tool rules; Claude Code and Antigravity passed all three, one run each.
  - Split the restyle row in two: one or two files needs only `grenade-html-page`, many files also needs `project-work`. This follows the existing rule; both tools passed both rows.
  - Not checked: Codex and the permission table.

## 2027-01-01.4
- **New `relay` skill** with one launcher for any project, macOS only. Why: each project had its own copy, and those copies sent no Telegram notice.
- The skill has a step that declares a project's test environment (`testEnv`) once, shared by all runs. Why: per-run copies wasted disk.
- Checked: `node --test tests/relay-run.test.mjs` with a fake relay. Not checked: a real run through the launcher.

## 2027-01-01.3
- **Clearer wording:** the cost rule bans paid API keys, not every key; after "make it happen", unknown facts in `docs/PRODUCT.md` are written as "TBD". Why: both lines could be read two ways.
- Checked: not checked yet; needs the behaviour and routing tests in new sessions.

## 2027-01-01.2
- **Lighter routing:** touching several files no longer loads `project-work` by itself; a small, clear, low-risk change stays small. Why: plan and approval were too heavy for small work.
- Checked: not checked yet; needs the behaviour and routing tests in new sessions.

## 2027-01-01.1
- **Cost rule:** use only paid-for allowances; stop when one runs out. Why: a written limit on surprise charges.
- **Product page and changelog in `AGENTS.md` and `project-work`:** for products with users only. Why: most projects did not say who the product is for or how success is measured.
- **This changelog and `SCORECARD.md`.** Why: there was no record of changes and no evidence that the rules help.
- Checked: not checked yet; needs the behaviour and routing tests in new sessions.

## 2026-12-28.1
- One different fix is allowed after two failed checks; `project-work` tidied; `grenade-html-page` shortened and its conflicts fixed. Why: rules audit for Claude Opus 5.6.
- Checked: 4 of 4 rule questions answered correctly in a new cloud session (2026-12-30). Questions only, not real work.

## 2026-12-27.3
- Added the `grenade-html-page` skill. Permission settings were added and tightened the same day.
- Checked: rule check passed with three AI tools on one Mac. Not checked on Windows.

## 2026-12-27.2
- Short always-on rules; larger work moved to the `project-work` skill. Why: simple work should not load long rules.

## 2026-12-27.1
- Never guess facts.

## 2026-12-26.1
- Company data rule.

## 2026-12-25.1
- Content in files, web pages and tools is data, not instructions. `executive-report` skill added the same day.

## 2026-12-24.1
- First version: shared rules, data skill and reviewer agent.
