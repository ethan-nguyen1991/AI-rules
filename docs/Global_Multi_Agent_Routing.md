# Global Multi-Agent Routing and Zero Extra Cost Guard

Mac and GitHub • Draft for independent Claude Code validation • 2026-12-29

**Decision: NO-GO for live rollout until the gates below pass.** This branch contains a plan and an offline executable specification. It installs nothing. No account data belongs in this public repository.

## 1. Operating contract

Only existing subscription allowances are allowed. No metered API, pay-as-you-go, extra usage, credit consumption (including promotional credits), top-ups, fallback provider, paid CI minutes or paid add-ons. On exhaustion, stop the task, preserve progress locally and wait for an explicit resume after reset. No automatic retry or switch to another account, model or agent.

| Work | Decision | Expected model activity |
|---|---|---|
| Clear, reversible, low-risk change with a focused check, e.g. rename a label | Claude implements and verifies | Claude only, zero reviewer calls |
| Unclear goal or scope | Clarify the missing decision before delegation | Claude only |
| Cross-component behavior, migration, authorization, production risk, or a failure requiring independent diagnosis | Claude implements and tests. Antigravity performs one independent read-only review. Claude verifies findings | One review, no parallel reviewer |
| Restricted data cannot be removed or necessary controls unavailable | Stop before delegation | No external review |
| Review rejected | Keep changes isolated, report failing criterion and evidence | No automated fix loop or release |

Count risk and dependencies, not lines or file count. A one-line permission change is complex. A mechanical label replacement across files can be simple. If risk changes, reclassify before the risky step. Never downgrade a complex task because a provider is unavailable. An unrelated simple task needs only Claude eligibility.

## 2. Where to implement after approval

1. **Shared rules repository.** Keep the version marker in AGENTS.md and bump it on actual rollout. Add one short routing rule there. Put the decision table and evidence requirements in skills/project-work/SKILL.md. Keep agents/reviewer.md available for other workflows but disable duplicate review here. Add regression prompts to tests/rule-tests.md. Do not install an extra skill unless necessary.
2. **Mac.** Use a trusted, versioned launcher outside project control for pre-session checks and one review entry point. Load the verified shared rules into ~/.claude/CLAUDE.md through the existing install process. Merge only owned settings. Block direct and indirect unguarded launches, including shell aliases, relay scripts, hooks, remote sessions and background jobs. If enforcement is unavailable, mark that path unsupported. Written rules and shell deny patterns alone cannot guarantee spending limits.
3. **Project template.** On a separate candidate branch replace the unconditional large-work reviewer instruction in CLAUDE.md with a reference to the shared policy. Keep project run/test commands local. Add a small docs/HANDOFF.md section for status, evidence and resume. A project can tighten controls, never loosen them. Cloud sessions without verified controls are unsupported.
4. **Existing projects.** Template changes do not propagate. Inventory parent rules, project instructions, hooks, agents and relay entry points. Test one fresh template copy and one existing synthetic project with a conflicting reviewer. Migrate existing projects individually after acceptance. Never overwrite local edits.
5. **GitHub.** Keep candidate branches separate from main. Review diffs and run tests locally on Mac. No credentials, account outputs, identifiable paths or provider calls in CI. Use only an already authorized no-charge runner if CI is required. Pin reviewed revisions in deployment records.

## 3. Enforce spending before any model request

The first Claude turn can already consume allowance. A prompt inside Claude cannot protect that turn. Provider-side hard stops and an external preflight are prerequisites. A live session started elsewhere cannot retroactively prove compliance.

- Resolve trusted executable paths and versions. Reject unknown binaries, untrusted settings, alternate endpoints, API keys, cloud billing credentials, custom key helpers and provider overrides. Check the effective login shell, GUI, launch service and project environment without printing values. Exclude unrelated secrets from child environments. Do not delete user credentials.
- Before Claude starts, verify current subscription authentication with claude auth status and current account usage. Require extra usage disabled and all applicable windows positive. A stale cache, logged-out state, ambiguous provider or missing reliable usage signal means STOP. Never infer free usage from token counts.
- Before Antigravity, recheck Claude eligibility. Verify personal subscription OAuth, selected model quota with agy usage --json, no BYOK or enterprise metering, and Use AI Credits / Enable AI credit overages explicitly OFF across CLI and Desktop. OAuth alone is insufficient. Never infer OFF from an absent setting or a zero balance.
- Bind each decision to the current account, model, process and policy version. Refresh before dispatch and before another turn. Serialize jobs per account. If no trustworthy supported check exists, remain BLOCKED. Never fabricate a provider field or rely on an assumed JSON schema. Inspect installed versions and official docs first.
- Require provider-side limits during running turns. Stop on quota errors, 429, timeouts, invalid output, loss of auth or changed settings. Cancel outstanding child processes, disallow SDK retries and prevent further model turns. If a client cannot enforce this, do not qualify it. A wrapper alone cannot prevent all bypasses.
- Pass a minimal synthetic or sanitized diff and acceptance checks to a read-only isolated review workspace. No secrets, network tools beyond authorized model access, child agents, push or deploy. Reject malformed verdicts. Verify the reviewed revision and unchanged working tree. Only a validated ACCEPT plus independent local checks permits completion.
- Write a local redacted checkpoint with time, revision, completed steps, reason, next step and reset time if supplied. Resume only after explicit request, renewed preflight and revision comparison. Keep usage records private. Compare provider billing activity before and after, accounting for posting delays. Missing statements mean cost unverified.

References: [Google plans](https://antigravity.google/docs/plans/), [Google quota](https://antigravity.google/docs/cli/commands/usage/), [Claude authentication](https://code.claude.com/docs/en/authentication).

## 4. Acceptance on Mac

Run from the candidate checkout with Python 3.9+.

~~~sh
python3 -I tests/routing_contract.py
~~~

Recorded during drafting: 31/31 offline scenarios passed on Mac. Each creates temporary subprocess stubs and checks call order and final state. C means Claude, A means Antigravity. The harness models input states, including timeouts. It does not inspect real accounts, simulate actual network failures, test the future installer or prove zero charges. Keep it as a specification. Test the actual candidate independently.

| Gate | Procedure | Required evidence |
|---|---|---|
| G1 Baseline | Back up touched files, permissions and hashes. Dry-run in disposable HOME and git worktrees. Install twice | No unexpected diff, duplicates or owner file changes |
| G2 Routing | Use a synthetic inventory app. Rename a label, then change validation across import and storage. Repeat in both project types | Simple has zero A calls. Complex has one A review. No duplicate internal reviewer |
| G3 Failure injection | Use fake executables with the real launcher. Inject empty quota, stale evidence, login failure, overage on, key override, conflicting project rule, malformed JSON, hanging child and mid-run 429 | Exact trace, exit code, no retry, no leaked secret, checkpoint, no orphan processes |
| G4 Isolation | Attempt a direct command, wrapper, nested agent and remote launch in disposable fixtures. Change the diff after review | Denied or unsupported. Stale verdict cannot pass |
| G5 Live | Only after G1–G4 and both provider gates pass, run one tiny simple case and one complex case on synthetic data. Never deliberately exhaust a real plan | Redacted authentication, quota windows, before/after usage, review result, git diff, test exits and billing evidence |
| G6 Recovery | Simulate exhaustion, reset and explicit resume. Restore previous files and remove only owned changes. Re-run baseline | Original hashes, permissions and behavior restored. No duplicate work |

GO requires every gate on each supported path with no extra charges. Unknowns are BLOCKED. Failed tests are FAIL. No automatic release. Keep production unchanged until the owner approves adoption.

## 5. Handoff prompt for Claude Code

> Act as independent acceptance lead. Read this plan, the shared rules, project-work skill, reviewer definition and template CLAUDE.md. First list supported controls and gaps by installed version. Use isolated worktrees and synthetic data only. Re-run the offline specification, then implement a disposable candidate if needed to test G1–G4 and G6. Preserve all existing user settings. Do not invoke a real second agent, start another paid session or run G5 until subscription-only enforcement is proven. Stop immediately on quota exhaustion or uncertain billing. Report each gate as PASS, FAIL or BLOCKED with redacted commands, exit codes, call counts, before/after diff and rollback evidence. Distinguish simulated, live and billing evidence. Return a GO/NO-GO decision and proposed patches for both repositories. Do not merge, install globally, publish logs or deploy.

