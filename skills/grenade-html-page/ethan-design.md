# Ethan design system

Brand reference for pages and apps. Tagline, exactly so: **"Từng bậc, đi xa."** The look: warm paper, deep ink, one amber accent, a serif display face over a clean sans. Calm, editorial, confident.

## Rules
- **Restyling an existing app:** change only colors, fonts, radii, borders, shadows and icon style. Keep its layout, text, language, navigation, header and footer, behaviour, files and framework. This beats every other rule in this file.
- New UI text is in the reader's language, Vietnamese by default; diacritics must render. Direct, warm, short sentences. Sentence case, numbers as digits, no hype words, no emoji.
- `amber` is an accent for the mark and the one thing to look at: under about 10% of a layout, never the primary button. The primary button is `ink` with `paper` text, one per view.
- Fraunces for the logo, h1 and h2. Inter for h3, body, UI, tables and data. No other fonts.
- Web cards: `surface`, 1px `border`, `radius-lg`, no shadow. Only floating layers use a shadow, and then no border.
- Icons: 1.75px stroke line icons with round caps, in `ink` or `muted`; `amber` only for the active state.
- Charts: the main series in `amber`, the rest in `muted`. When several series matter equally: `amber`, `labs`, `learn`, `capital`, in that order.
- Never: gradients, neon colors, clip-art, another company's logo.

## Tokens
Define these once. If the app follows the system theme, set the dark values on `:root` inside `@media (prefers-color-scheme: dark)` as well. Fonts: `https://fonts.googleapis.com/css2?family=Fraunces:wght@400;500&family=Inter:wght@400;500;600&display=swap`

```css
:root {
  color-scheme: light;
  --paper: #F7F4EE;
  --surface: #FFFFFF;
  --surface-2: #F1EDE6;
  --ink: #1A1917;
  --muted: #57534E;
  --border: #E7E2D8;
  --amber: #B4530F;
  --on-amber: #FFFFFF;
  --ops: #B4530F;
  --labs: #0F766E;
  --learn: #4338CA;
  --capital: #9F1239;
  --good: #006C10; --good-bg: #E0F1DF;
  --bad: #A42528; --bad-bg: #F9E2E1;
  --watch: #794C02; --watch-bg: #FCEFD6;
  --shadow-float: 0 4px 16px rgba(26,25,23,0.08);
  --shadow-raised: 0 8px 28px rgba(26,25,23,0.10);
  --space-2: 8px; --space-4: 16px; --space-6: 24px; --space-10: 40px; --space-16: 64px; --tap-min: 44px;
  --radius-sm: 6px; --radius-md: 12px; --radius-lg: 20px; --radius-xl: 28px; --radius-pill: 999px;
  --font-serif: "Fraunces", Georgia, serif; --font-sans: "Inter", system-ui, sans-serif;
}
[data-theme="dark"] {
  color-scheme: dark;
  --paper: #1A1917;
  --surface: #262421;
  --surface-2: #302D29;
  --ink: #F7F4EE;
  --muted: #A8A29E;
  --border: #3A3733;
  --amber: #E0823F;
  --on-amber: #1A1917;
  --ops: #E0823F;
  --labs: #2DBFAE;
  --learn: #8B85F0;
  --capital: #F0708F;
  --good: #6FD08C; --good-bg: #1F3A27;
  --bad: #FF9A94; --bad-bg: #472523;
  --watch: #F2C14E; --watch-bg: #40321A;
  --shadow-float: 0 4px 16px rgba(0,0,0,0.40);
  --shadow-raised: 0 8px 28px rgba(0,0,0,0.50);
}
```

| Token | Use |
|---|---|
| `paper` | Page background (Paper). In dark theme it becomes Ink. |
| `surface` | Cards and panels on paper. |
| `surface-2` | Inset fill: a block inside a card, an incoming chat bubble, the selected tab. Text on it is ink or muted. |
| `ink` | Primary text, the two lower bars of the mark, and the primary button fill (text on it uses paper). |
| `muted` | Secondary text, captions, labels. Passes 4.5:1 on paper and surface. |
| `border` | Hairline borders of cards and dividers. |
| `amber` | Brand accent (Amber): top bar of the mark, highlights, the one thing to look at. Not the primary button fill. Use sparingly. |
| `on-amber` | Text on amber fills (badges, highlights). |
| `ops` | Sub-brand Ethan Ops: operations, warehouse, supply chain. |
| `labs` | Sub-brand Ethan Labs: web apps, tools, automation. |
| `learn` | Sub-brand Ethan Learn: learning, languages, skills. |
| `capital` | Sub-brand Ethan Capital: personal finance and investing. |
| `good`, `bad`, `watch` | Status only: text in this color on the matching `-bg` fill, or on `surface`. |

| Text style | Size / line height / weight |
|---|---|
| h1, h2 (Fraunces) | 44px / 1.1 / 500 and 28px / 1.2 / 500 |
| h3, body, small (Inter) | 18px / 1.4 / 600, 16px / 1.55 / 400, 14px / 1.5 / 400 |
| label (Inter) | 12px / 1.4 / 600, uppercase, 0.12em tracking |
| Phone title (Fraunces) | 28px / 1.2 / 500 |
| Phone body and buttons, phone meta (Inter) | 17px / 1.45 / 400 and 13px / 1.4 / 400 |

## Logo
The mark is three rounded bars, left-aligned, growing longer downward. ViewBox `0 0 64 64`:

```html
<svg width="32" height="32" viewBox="0 0 64 64" role="img" aria-label="Ethan"><rect x="6" y="10" width="26" height="10" rx="5" fill="var(--amber)"/><rect x="6" y="27" width="40" height="10" rx="5" fill="var(--ink)"/><rect x="6" y="44" width="54" height="10" rx="5" fill="var(--ink)"/></svg>
```

- Wordmark: "Ethan" in Fraunces 500, letter-spacing -0.03em, beside or below the mark. On a dark ground the lower bars are `paper` #F7F4EE.
- Mark at least 16px, full logo at least 80px wide. Clear space = the height of the "E".
- Never rotate, stretch, reorder, resize or outline the bars. No shadow, gradient or busy photo behind them.
- Sub-brands (Ethan Ops, Labs, Learn, Capital) recolor only the top bar with the token of that name. Use one only when I name it.

## Web pages: header and footer
Every new web page or web app has one of each. Phone app screens use TopBar instead. Copy the markup and CSS whole, put the CSS last, and do not restyle it. The page's sources go in `<div class="enote">` before `.esig`. Set `color-scheme` on the page so that `light-dark()` works.

```html
<header class="ehead"><span class="elogo" role="img" aria-label="Ethan"><svg class="emark" viewBox="0 0 64 64" aria-hidden="true"><rect class="t" x="6" y="10" width="26" height="10" rx="5"/><rect class="b" x="6" y="27" width="40" height="10" rx="5"/><rect class="b" x="6" y="44" width="54" height="10" rx="5"/></svg><span class="ewm" aria-hidden="true">Ethan</span></span><span class="emeta">What this is · Date · For whom</span></header>
<footer class="efoot"><div class="esig"><span><span class="ebrand">Ethan</span> · <span class="etag">Từng bậc, đi xa.</span></span></div></footer>
```

```css
/* Ethan chrome v1 · canonical header and footer, same on every Ethan page (Ethan design system tokens) */
:root{--e-ink:light-dark(#1A1917,#F7F4EE);--e-muted:light-dark(#57534E,#A8A29E);--e-border:light-dark(#E7E2D8,#3A3733);--e-amber:light-dark(#B4530F,#E0823F);--e-ops:light-dark(#B4530F,#E0823F);--e-labs:light-dark(#0F766E,#2DBFAE);--e-learn:light-dark(#4338CA,#8B85F0);--e-capital:light-dark(#9F1239,#F0708F);--e-serif:"Fraunces",Georgia,"Times New Roman",serif;--e-sans:"Inter",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
.ehead,.efoot{--e-sub:var(--e-amber)}
.ehead[data-sub=ops],.efoot[data-sub=ops]{--e-sub:var(--e-ops)}
.ehead[data-sub=labs],.efoot[data-sub=labs]{--e-sub:var(--e-labs)}
.ehead[data-sub=learn],.efoot[data-sub=learn]{--e-sub:var(--e-learn)}
.ehead[data-sub=capital],.efoot[data-sub=capital]{--e-sub:var(--e-capital)}
.ehead{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 24px;margin:0 0 24px;padding:16px 0;border:0;border-bottom:1px solid var(--e-border);background:none;font:400 14px/1.5 var(--e-sans);color:var(--e-muted);text-align:left}
.ehead .elogo{display:inline-flex;align-items:center;gap:4px;color:var(--e-ink);text-decoration:none}
.ehead .elogo:focus-visible{outline:2px solid var(--e-amber);outline-offset:4px;border-radius:6px}
.ehead .emark{width:28px;height:28px;flex:none;display:block}
.ehead .emark .t{fill:var(--e-sub)}
.ehead .emark .b{fill:var(--e-ink)}
.ehead .ewm,.efoot .ebrand{font-family:var(--e-serif);font-weight:500;letter-spacing:-.03em;color:var(--e-ink);white-space:nowrap}
.ehead .ewm{font-size:18px;line-height:1}
.ehead .ewm em,.efoot .ebrand em{font-style:normal;font-weight:400;color:var(--e-sub)}
.ehead .emeta{flex:0 1 auto;max-width:62ch;font-size:14px;color:var(--e-muted);text-align:left}
.efoot{display:block;margin:40px 0 0;padding:16px 0 24px;border:0;border-top:1px solid var(--e-border);background:none;font:400 14px/1.5 var(--e-sans);color:var(--e-muted);text-align:left}
.efoot .enote{margin:0 0 12px}
.efoot .enote a{color:inherit;text-decoration:underline;text-underline-offset:3px}
.efoot .esig{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 16px}
.efoot .etag{color:var(--e-muted)}
```

## Phone apps
- Order: TopBar, scrolling content, Composer (if the app takes text), TabBar with 3 or 4 tabs. Keep clear of the safe areas.
- `paper` screen, `surface` card, `surface-2` inset inside the card. Everything tappable is at least `tap-min`.
- ButtonPair: secondary left, primary right. One floating ActionCard at a time.
- The tagline appears only on an About screen, with the mark.
- These are patterns for new screens, not for restyling an existing app.

```html
<!-- TopBar -->
<header class="bar"><button class="r" aria-label="Menu"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16M4 12h12M4 17h8"/></svg></button><span class="r"><svg class="mk" viewBox="0 0 64 64" role="img" aria-label="Ethan"><rect x="6" y="10" width="26" height="10" rx="5" fill="var(--amber)"/><rect x="6" y="27" width="40" height="10" rx="5" fill="var(--ink)"/><rect x="6" y="44" width="54" height="10" rx="5" fill="var(--ink)"/></svg></span><button class="r" aria-label="Tài khoản">ET</button></header>
<!-- ActionCard with ButtonPair -->
<div class="card"><p class="meta">Email · ví dụ</p><h3>Báo cáo tuần</h3><div class="inset"><p class="meta">Gửi: Nhóm kho</p><b>Đã xong</b><br>Kiểm kê khu A<br><b>Đang soát</b><br>Lịch nhận hàng tuần sau</div><div class="pair"><button>Sửa</button><button class="pri">Gửi</button></div></div>
<!-- Composer -->
<div class="comp"><button aria-label="Đính kèm"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button><input aria-label="Trả lời" placeholder="Trả lời…"><button aria-label="Ghi âm"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button></div>
<!-- TabBar -->
<nav class="tabs"><button aria-current="page">Chat</button><button>Việc</button><button>Tạo</button></nav>
```

```css
* { box-sizing: border-box; }
body { margin: 0; background: var(--paper); color: var(--ink); font: 400 17px/1.45 var(--font-sans); }
button { font: 500 17px var(--font-sans); min-height: var(--tap-min); color: var(--ink); cursor: pointer; }
button:focus-visible, input:focus-visible { outline: 2px solid var(--ink); outline-offset: 2px; }
/* TopBar */
.bar{display:flex;justify-content:space-between;align-items:center}.bar .r{width:var(--tap-min);height:var(--tap-min);border-radius:50%;border:0;background:var(--surface);box-shadow:var(--shadow-float);display:grid;place-items:center;padding:0;font-size:13px;font-weight:600}.mk{width:26px;height:26px}
/* ActionCard with ButtonPair */
.card{background:var(--surface);border-radius:var(--radius-xl);box-shadow:var(--shadow-raised);padding:var(--space-4)}.meta{font-size:13px;color:var(--muted);margin:0}.card h3{font-size:18px;margin:4px 0 var(--space-2)}.inset{background:var(--surface-2);border-radius:var(--radius-md);padding:12px;margin:0 0 12px}.pair{display:flex;gap:var(--space-2)}.pair button{flex:1;border-radius:var(--radius-pill);border:1px solid var(--border);background:var(--surface);padding:0 var(--space-4)}.pair button.pri{background:var(--ink);border-color:var(--ink);color:var(--paper)}
/* Composer */
.comp{display:flex;align-items:center;gap:4px;padding:4px;background:var(--surface);border-radius:var(--radius-pill);box-shadow:var(--shadow-float)}.comp button{width:var(--tap-min);border:0;border-radius:50%;background:none;display:grid;place-items:center;padding:0}.comp input{flex:1;min-width:0;min-height:var(--tap-min);border:0;background:none;font:400 17px var(--font-sans);color:var(--ink)}.comp input::placeholder{color:var(--muted)}
/* TabBar */
.tabs{display:flex;gap:4px;padding:4px;background:var(--surface);border-radius:var(--radius-pill);box-shadow:var(--shadow-float)}.tabs button{flex:1;border:0;border-radius:var(--radius-pill);background:none;font-size:13px;color:var(--muted)}.tabs button[aria-current=page]{background:var(--surface-2);color:var(--ink);font-weight:600}
```
