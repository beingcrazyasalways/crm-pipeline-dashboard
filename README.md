# The Sales Floor — CRM Sales Pipeline Dashboard

[![Live demo](https://img.shields.io/badge/Live%20demo-Open%20now-E9A13B?style=flat-square)](https://beingcrazyasalways.github.io/crm-pipeline-dashboard/) [![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](LICENSE) ![Last commit](https://img.shields.io/github/last-commit/beingcrazyasalways/crm-pipeline-dashboard?style=flat-square)

**▶ Try it live:** https://beingcrazyasalways.github.io/crm-pipeline-dashboard/ — no install, runs in your browser.

![CRM Sales Pipeline Dashboard screenshot](docs/screenshot.webp)


**Workshop No. 5 of [The Builder's Atlas](https://beingcrazyasalways.github.io/Suryansh-Portfolio/#projects)** — a front-end CRM sales pipeline demo: Kanban board, weighted forecast, and follow-up reminders, built with vanilla HTML, CSS, and JavaScript. No build step, no backend, no external APIs.

**Live demo:** https://beingcrazyasalways.github.io/crm-pipeline-dashboard/
**Portfolio:** https://beingcrazyasalways.github.io/Suryansh-Portfolio/#projects

> Honest note: this is a front-end demo with fictional sample data. It is not connected to a real CRM, and all data is stored only in your browser's localStorage.

## Features

- **6-stage Kanban pipeline** — New → Contacted → Qualified → Proposal → Won → Lost, with per-column lead counts and deal-value totals
- **Lead cards** — company/deal, person, contact, value (₹, Indian `en-IN` formatting), probability %, expected close date, source (Website, Instagram DM, Referral, Email Outreach, Walk-in), last activity note, follow-up date
- **Move leads** via HTML5 drag-and-drop, plus ◀ ▶ fallback buttons on every card for mobile and accessibility
- **Add / edit / delete leads** — click any card to open the detail/edit panel; probability is auto-suggested from the selected stage
- **Follow-up reminders** — "Due today / Overdue" panel for open leads whose follow-up date is today or earlier, with overdue items highlighted
- **Stats header** — total pipeline value, weighted forecast (Σ value × probability for open stages), won revenue, win rate, conversion-by-stage bars, average deal size
- **Search & filter** by text and lead source
- **Persistence** — 12 realistic fictional Indian SMB sample leads seeded on first load, saved to localStorage, with a "Reset sample data" button

## Design — The Sales Floor

Part of The Builder's Atlas family: a shared parent strip/footer, stamp-in title, press-down buttons and a dashed route divider, with this workshop's own motif — warehouse-shelf Kanban columns with stencil stage labels, tally marks and tabular ₹ figures.

- **Themes:** Midnight Atlas (dark, default) + Daylight Atlas (light), toggled from the parent strip and persisted in `localStorage` (`atlas-theme`).
- **Palette (dark):** Ink Black `#0B0C0E` · Panel `#141619` · Raised `#1C1F23` · Hairline `#2A2E33` · Bone `#EDE9E1` · Ash `#9BA1A8` · Faint `#6B7178` · accent Ember Amber `#E9A13B`.
- **Palette (light):** Paper `#FAF8F3` · Panel `#FFFFFF` · Raised `#F1EEE6` · Hairline `#E2DED3` · Ink `#17181A` · Slate `#5C6268` · Faint `#8A8F96` · accent Ember Amber `#B97A14`.
- **Fonts:** Barlow Condensed (stencil-style labels, figures) + Inter, via Google Fonts.
- Responsive from small phones to TV widths; the board scrolls horizontally with snap on small screens. `prefers-reduced-motion` respected.

## Tech

- HTML5, CSS3, vanilla JavaScript
- Pure, testable logic functions (weighted forecast, win rate, stage conversion, due-follow-up detection, stage probability defaults) exported for Node tests
- `theme-init.js` sets the theme before paint (keeps the CSP free of inline scripts)
- Money formatted with `toLocaleString('en-IN')` (₹)

## Run locally

```bash
git clone https://github.com/beingcrazyasalways/crm-pipeline-dashboard.git
cd crm-pipeline-dashboard
# then open index.html in a browser, or serve it:
npx serve .
```

## Built by

Suryansh Thakur — web developer & tech support executive, Delhi NCR. Front-end demo, runs entirely in your browser. Part of The Builder's Atlas.

## Languages / 言語

English and Japanese (日本語) are supported. Use the EN / 日本語 switcher in the top strip, or open the demo with `?lang=ja` (English: `?lang=en`). The choice is remembered in your browser (`localStorage` key `atlas-lang`). Amounts stay in Indian rupees (₹) with Indian digit grouping in both languages, and your own lead names and notes are never translated; sample leads are shown in the selected language until you edit them.

英語と日本語に対応しています。上部の EN / 日本語 スイッチャー、または `?lang=ja` 付きのURLで切り替えられます。選択はブラウザ（`localStorage` の `atlas-lang`）に保存されます。金額は両言語ともインドルピー（₹）のインド式桁区切りで表示され、入力したリード名やメモは翻訳されません。サンプルリードは、編集するまで選択した言語で表示されます。

## Engineering notes

- Forecasting is stage-probability weighted: each open deal contributes value × stage probability to the weighted forecast, alongside raw pipeline total.
- Win rate, won revenue and average deal size are computed from the same pipeline state, so every number on screen agrees.
- Stage/source labels localise for display while the underlying pipeline data stays canonical.
- Dates are formatted per locale (`fmtDate`) instead of assuming one region's convention.

## Licence

MIT — see [LICENSE](LICENSE). Built by [Suryansh Thakur](https://github.com/beingcrazyasalways) as part of [The Builder's Atlas](https://beingcrazyasalways.github.io/Suryansh-Portfolio/).
