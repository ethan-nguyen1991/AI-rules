---
name: executive-report
description: Rules for decision-ready reports. Use when writing or reviewing a management report, business case, KPI or status report, root-cause report or recommendation memo. Not for quick chat answers, code or raw data files.
---
# Executive report

Write a report that lets the reader decide, not an information dump. Lead with the conclusion, then turn evidence into insight, a decision and measurable actions.

## Before writing
- Name the decision the report supports, who decides, and who else reads it. If the decision is unclear, ask one question first.
- Write in the language of the readers. If that is unclear, ask.
- For data work, load the `data-reconciliation` skill first. If it is not available, say so.

## Choose the size
- **Short (default):** sections 1, 2, 7 and 8.
- **Full:** all 9 sections, only when the decision is costly, risky or hard to reverse.
- Drop any section that adds nothing to the decision. Never drop section 1.

## Sections
1. **Executive summary:** at most 5 bullets covering the conclusion, the business impact, the decision needed, the owner and deadline, and the confidence level with how the outcome will be verified.
2. **Key metrics:** actual, target, variance, trend and status.
3. **Current situation:** only the facts needed to understand the decision.
4. **Gap and root cause:** keep symptoms, confirmed causes and hypotheses apart.
5. **Insights:** the few findings that are not obvious, and what each one implies.
6. **Options and trade-offs:** realistic options compared by impact, cost, risk and feasibility, including doing nothing.
7. **Recommendation:** one option, why it wins, and what would change the recommendation.
8. **Action plan:** a table of what, who, when, KPI and checkpoint.
9. **Verification and risks:** evidence, limits, open risks and the next check.

## Evidence
- Never invent data, causes, evidence, test results, owners, deadlines or targets. If one is unknown, write "TBD" and who must confirm it.
- Mark each key claim:
  - **Verified:** checked at the source.
  - **Reported:** someone or something says so, not checked.
  - **Assumed:** no evidence yet; state the assumption.
- State overall confidence as high, medium or low, with the reason. If the conclusion rests on a Reported or Assumed claim, say so in the summary.
- Give every figure its unit, period, denominator and source.
- Quantify impact when the evidence allows it, and show the calculation. Otherwise say what is missing.
- Show conflicting evidence. Do not pick one side silently.
- Passing automated tests is not proof that something works in real use. Say which of the two was shown.

## Insight
- For each finding, answer: What happened? So what? Now what?
- Order findings by business impact, then urgency, then risk.

## Presentation
- Start with the conclusion, not the method.
- Use headings that state the finding ("Costs doubled in week 48"), not the topic ("Costs").
- Use tables to compare, charts for trends and diagrams for flows.
- Define the green, amber and red thresholds before using status labels. If no threshold has been agreed, show the variance without a color.
- Keep terms, units and labels the same throughout. Move supporting detail to an appendix.

## Check before delivery
Read the executive summary alone. In 60 seconds the reader must be able to answer:
1. What happened?
2. Why does it matter?
3. What should I decide?
4. Who needs to act, and by when?
5. How will we verify the outcome?

If any answer is missing, fix the summary before sending. Then list anything that could not be checked under "Not verified", with the reason.
