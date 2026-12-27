---
name: grenade-html-page
description: Make a plain HTML page on a topic for a named reader (brief, report, guide, dashboard, tool, slides), or style a web or phone app in the Ethan brand.
---

# Grenade HTML page

Two jobs:
- **A page on a topic for a reader** (brief, report, guide, dashboard, tool, slides): follow every section below. Build ONE self-contained HTML file, never a plain document or a long chat reply.
- **Styling an app that already exists**: read `ethan-design.md` next to this file and use only that. Keep the app's layout, text, language, navigation, header and footer, behaviour, files and framework unless I ask to change them. This beats section 0. From section 0, use only the choice of brand. Skip sections 1 to 7.

Adapted from rubenhassid1/grenade (MIT, see `LICENSE`). Everything needed is in this folder: do not fetch that repo. These rules beat your design defaults. If `executive-report` also applies, its content, evidence and status-color rules win; this skill decides only the layout and look.

## 0. Brand (mandatory)

- Default: the Ethan brand, for my own products. Read `ethan-design.md` before building. New pages use its logo, colors, fonts, header and footer; restyling an existing app follows its restyling rule instead.
- Exception: work for my employer or a client uses their style. If you have no style file for them, ask once which references to use. Never invent their colors or logo.
- The layout rules below apply under any brand. The brand changes only the logo, colors, fonts, header and footer.

## 1. Know the reader and the job

Before building, you need:
1. Who reads it and what they already know. Assume nothing.
2. What they should do after: decide, catch up, keep checking, learn, say yes, or use it.
3. Whether they read once or come back.

If the request does not answer these, ask those questions only, as clickable choices if you can. If it all fits in a 5-line message, write the message instead of a page.

## 2. Pick the form from the job

| The reader needs to... | Build | Layout |
|---|---|---|
| Decide (memo, brief, proposal) | Decision page | The ask and deadline on top. Options as cards side by side, the recommended one marked. Costs as bars. Risks as a short list. |
| Catch up (update) | Report | 3 or 4 number tiles, each with its change vs last period in green or red. One chart. Decisions as cards. Then what happened. |
| Keep checking | Dashboard | Number tiles on top. Each section in its own card. Status as colored pills. One chart per question. Tabs allowed here only for reference detail. |
| Learn or follow steps | Step guide | Steps as a visual path on top. One step per screen with Back and Next. Each step shows what the reader will see and gives every rule, amount and deadline. |
| Say yes (pitch) | Slides | One idea per slide, one big visual and one sentence. Arrow keys and buttons. Last slide is the ask. |
| Use it | Tool | Fits one screen. Inputs left, big answer right. Works on sample data from the first second. |
| Keep it | Cheat sheet | Cards grouped by topic, each with an icon and header. Each item: bold keyword and one short line. Warnings in red. |

When a job mixes two, lead with the main one. Never give every page the same skeleton.

## 3. Design rules

1. **Show it, don't write it.** Visuals carry the message; words only label them. Every visual shows readable numbers, units or axis labels. No decoration posing as a visual (fake app windows, unlabeled bars, icons standing in for data, dead buttons). Every section starts with a visual. Test: hide every paragraph; the page must still make sense.
2. **The top says what this is.** First line: the brand page header, whose meta line is 15 words or fewer with what it is, who it is from, who it is for, the date, and the ask in 3 words. Example: `Monthly update · October 2026 · From Sam to Dana · 3 decisions before Monday`. Then a title that states the point. Then the ask, large: what, from whom, by when, how to answer ("Reply to Marco by Wed 5 Nov"). State the ask once. Never a paragraph under the title.
3. **Normal sentences.** Headings and labels read like you would say them to a colleague ("4 candidates have no interview date yet"). No clever headings. No subtitle under each heading.
4. **Simple is not empty.** Keep every detail needed to act: amounts, limits, dates, names, approver, exceptions, examples, links. Every changed number gets a comparison tag: "+$1,043 vs September", never "+$1,043". Reference detail may sit one click away (a row that opens, a tab on a dashboard), but never the reasons, risks, owner or next step.
5. **No walls of text.** Max 2 lines per paragraph. Max 10 words per table cell. Bold the key word in each line. One label per thing: no caption under a number, no helper line under a card title. Keep only what the reader acts on.
6. **Look like the brand.** One accent color, used only for the one thing to look at. The main button is ink, not the accent. Green, red and yellow mean only good, bad and watch.
7. **One place to start.** The biggest element is the most important. A report, decision page or proposal fits about 2 screens and reads top to bottom. Hard limits: at most 4 sections below the first screen, at most 5 items per card or list, at most 1 table. Cut to fit.
8. **The first screen stands alone.** It holds the header line, title, ask, and one main visual or at most 4 numbers with short labeled reasons. Aim for 50 to 120 words, header not counted. It ends where its content ends; no padding to window height.
9. **Cut, don't hide.** Moving text into a tab is not cutting. Only reference detail (full table, FAQ, method) goes one click away.
10. **Say each thing once.** Each number appears once in view. Each list appears once. Totals add up. Labels that sit together use the same unit (58%, 9%, 33%, not "a third").

## 4. Slop signs: never ship these

- Paragraphs or bullet lists where a number, chart or diagram would show the point.
- No header saying what, who, why.
- Clever headings; a subtitle under every heading; a caption under every number.
- More than 4 numbers competing at the top; a half-empty first screen.
- The ask only in the small header, or repeated in 3 places.
- Text hidden in tabs instead of cut. Every page in the same skeleton.
- Numbers shown 3 times, or numbers that do not add up.
- Changes with nothing to compare to. Stripped bare, with no amounts, rules or examples.
- Row after row of identical cards, each with its own mini chart.
- Blue buttons, gradients, emoji as icons, many text sizes, new fonts.
- One long scroll. Badges or 01/02/03 numbers that carry no information.
- Text or pills spilling out of boxes; a big number broken onto 2 lines; grids of 10 narrow columns.
- The same list shown twice (a calendar and a table). More than 4 sections, 6+ items per card, or 2+ tables.

## 5. Style kit

Start from the Tokens block in `ethan-design.md`, then add this CSS, then only what the page needs. Wrap the header, content and footer in one `<div class="page">`, except for slides. For another brand, keep the token names and change their values.

- Fonts: serif (Fraunces, fallback Georgia) for title and section headings; sans (Inter, fallback system-ui) for everything else. Load them with one Google Fonts link (`https://fonts.googleapis.com/css2?family=Fraunces:wght@400;500&family=Inter:wght@400;500;600&display=swap`); the page must still read with fallbacks.
- Sizes (Ethan type scale): only 44px (title and big numbers), 28px (section headings), 18px (card titles, Inter 600), 16px (text), 14px (small text, meta line), 12px (labels, uppercase, 0.12em tracking).
- Cards: `surface` white with a 1px `border` line and 20px radius. Borders, never shadows.
- Header and footer: every Ethan page opens with the header and ends with the footer in `ethan-design.md`. Copy its markup and CSS whole, put the CSS last, and don't restyle it. The footer's last line carries the tagline "Từng bậc, đi xa."
- Charts: inline SVG (or Chart.js from cdn.jsdelivr.net). Main bar or line in `amber`, the rest in `muted`. Use the series colors in `ethan-design.md` only when several series matter equally.
- Icons: simple line SVG only. Never emoji.
- Grids: at most 6 columns. Never `white-space: nowrap` in a box under 200px. Every box grows with its content.
- Check at 1440px and 400px wide: nothing overflows, overlaps or breaks mid-number.

```css
body { margin: 0; background: var(--paper); color: var(--ink); font: 16px/1.55 var(--font-sans); }
.page { max-width: 1120px; margin: 0 auto; padding: 0 clamp(16px, 4vw, 24px); }
h1, h2 { font-family: var(--font-serif); font-weight: 500; margin: 0; text-wrap: balance; }
h1 { font-size: 44px; line-height: 1.1; letter-spacing: -0.02em; } h2 { font-size: 28px; line-height: 1.2; letter-spacing: -0.01em; }
h3 { font: 600 18px/1.4 var(--font-sans); margin: 0; }
.small { font-size: 14px; line-height: 1.5; color: var(--muted); }
.label { font-size: 12px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted); }
.card { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 24px; }
.num { font-family: var(--font-serif); font-size: 44px; font-weight: 500; line-height: 1; }
.pill { display: inline-block; border-radius: var(--radius-pill); padding: 2px 10px; font-size: 12px; font-weight: 600; }
.good { color: var(--good); background: var(--good-bg); }
.bad { color: var(--bad); background: var(--bad-bg); }
.watch { color: var(--watch); background: var(--watch-bg); }
button { font: 500 16px var(--font-sans); border-radius: var(--radius-md); padding: 10px 16px; cursor: pointer; background: var(--surface); color: var(--ink); border: 1px solid var(--border); }
button.main { background: var(--ink); color: var(--paper); border-color: var(--ink); }
```

## 6. Check before you deliver

Read it as the reader with zero context:
- Hide the paragraphs. Do the visuals alone tell the story?
- Read only the first screen. Do you know the point, the reasons, and what to do? Is it 50 to 120 words?
- Does every visual show readable numbers or labels?
- Does every number appear once, and do totals add up? Does every change have a comparison?
- Any note under a number, heading or card title? Cut it.
- At most 4 sections, 5 items per card, 1 table? Any list shown twice?
- At 1440px and 400px, does anything spill or break?
- Does the top say what this is and who it is from, and does the ask stand out (what, by when, how to answer)?
- Is every heading a normal sentence?
- Does it read in light, and in dark if the page has a dark theme?
- Does the brand match (Ethan by default; the employer or client style for their work)? Does an Ethan page open with the Ethan header and end with its footer and the tagline "Từng bậc, đi xa."?
- Only the sizes 44/28/18/16/14/12, cards with 20px radius and borders, and no shadows?
- Could the reader forward it to their boss without explaining anything?

If any answer is no, fix it first.

## 7. Deliver

- Deliver the single HTML file. Publish it to a link only if I ask.
- Final chat reply: one or two sentences saying what was built and for whom, then the check evidence and the "Not verified" list that `AGENTS.md` requires. Do not recap the other steps.
