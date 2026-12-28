---
name: grenade-html-page
description: Make a plain HTML page on a topic for a named reader (brief, report, guide, dashboard, tool, slides), or style a web or phone app in the Ethan brand.
---
# Grenade HTML page

- **A page for a reader:** follow this file. Build one self-contained HTML file.
- **A Claude Doc, Word, PDF or slides file, when I ask for one:** make that format, and use only sections 1 and 3 and the brand's logo, colors and fonts.
- **Styling an app that already exists:** for an Ethan app, read `ethan-design.md` next to this file and use only that; for my employer's or a client's app, use only their style (see Brand). Keep the app's layout, text, language, navigation, header, footer, behaviour, files and framework unless I ask to change them.

If `executive-report` also applies, its sections, evidence and status-color rules win; this skill decides only the layout and look. Adapted from rubenhassid1/grenade (MIT, see `LICENSE`).

## Brand
- Default: Ethan, for my own products. Read `ethan-design.md` before building.
- If `ethan-design.md` is not next to this file, read it at https://raw.githubusercontent.com/ethan-nguyen1991/AI-rules/main/skills/grenade-html-page/ethan-design.md. If you cannot reach it either, tell me and use these basics: paper #F7F4EE, surface #FFFFFF, ink #1A1917, muted #57534E, border #E7E2D8, amber #B4530F; Fraunces for h1, h2 and the logo, Inter for the rest; the mark is three rounded bars growing longer downward, the top one amber and the others ink; the footer reads "Ethan · Từng bậc, đi xa."
- Work for my employer or a client uses their style. If you have no style file for them, ask once which references to use. Never invent their colors or logo.

## 1. Reader and job
Know who reads it, what they already know, and what they should do after. If the request does not say, ask only that. If it fits in a 5-line message, write the message instead.

## 2. Form
| The reader needs to... | Build | Layout |
|---|---|---|
| Decide (memo, brief, proposal) | Decision page | The ask and deadline on top. Options as cards side by side, the recommended one marked. Costs as bars. Risks as a short list. |
| Catch up (update) | Report | 3 or 4 number tiles, each with its change vs last period in green or red. One chart. Decisions as cards. Then what happened. |
| Keep checking | Dashboard | Number tiles on top. Each section in its own card. Status as colored pills. One chart per question. Tabs allowed here only for reference detail. |
| Learn or follow steps | Step guide | Steps as a visual path on top. One step per screen with Back and Next. Each step shows what the reader will see and gives every rule, amount and deadline. |
| Say yes (pitch) | Slides | One idea per slide, one big visual and one sentence. Arrow keys and buttons. Last slide is the ask. |
| Use it | Tool | Fits one screen. Inputs left, big answer right. Works on sample data from the first second. |
| Keep it | Cheat sheet | Cards grouped by topic, each with an icon and header. Each item: bold keyword and one short line. Warnings in red. |

When a job mixes two, lead with the main one.

## 3. What makes it good
- **The first screen stands alone:** what this is, who it is from and for, the date, a title that states the point, the ask (what, by when, how to answer), and one main visual or up to 4 numbers.
- **Show, then tell.** Use a number, chart or diagram where it shows the point better than text. Every visual carries readable numbers, units or labels. Nothing decorative that looks like data.
- **Keep everything needed to act:** amounts, limits, dates, owners, exceptions, reasons and risks stay in view. Only reference detail (full table, method, FAQ) goes one click away.
- **Cut what the reader does not act on.** A decision page or report reads top to bottom in about two screens. Say each thing once.
- **Plain headings,** as you would say them to a colleague ("4 candidates have no interview date yet").
- **Numbers hold up:** totals add up, each change names what it is compared with, and labels side by side use the same unit.

Avoid these in particular: a subtitle under every heading, a caption under every number, rows of identical cards, the same list shown twice, 01/02/03 labels that carry no information, gradients, blue buttons, emoji as icons, every page with the same skeleton.

## 4. Style kit
Start from the Tokens block in `ethan-design.md`, then this CSS, then only what the page needs. Wrap header, content and footer in one `<div class="page">`, except for slides. For another brand, keep the token names and change their values.

- Every Ethan page opens with the header and ends with the footer in `ethan-design.md`, copied whole, with their CSS last.
- Text sizes: 44, 28, 18, 16, 14 and 12px only.
- Charts: inline SVG, or Chart.js from cdn.jsdelivr.net. Main series in `amber`, the rest in `muted`. When several series matter equally, use the series colors in `ethan-design.md`.
- Boxes grow with their content; at most 6 columns; no `white-space: nowrap` in a box under 200px.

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

## 5. Check and deliver
- Open it at 1440px and 400px wide, and in dark if the page has a dark theme: nothing overflows, overlaps or breaks inside a number.
- Read only the first screen: the point, the reason and the ask are clear.
- Deliver a file. Publish it to a link, even a private one, only if I ask. Making it public needs my yes.
- In the reply, say in one or two sentences what was built and for whom, then give the check evidence and the "Not verified" list that `AGENTS.md` requires.
