# CRM Sales Pipeline Dashboard

A front-end CRM sales pipeline demo — Kanban board, weighted forecast, and follow-up reminders — built with vanilla HTML, CSS, and JavaScript. No build step, no backend, no external APIs.

**Live demo:** https://beingcrazyasalways.github.io/crm-pipeline-dashboard/
**Portfolio:** https://beingcrazyasalways.github.io/Suryansh-Portfolio/

> Honest note: this is a front-end demo with fictional sample data. It is not connected to a real CRM, and all data is stored only in your browser's localStorage.

## Features

- **6-stage Kanban pipeline** — New → Contacted → Qualified → Proposal → Won → Lost, with per-column lead counts and deal-value totals
- **Lead cards** — company/deal, person, contact, value (₹), probability %, expected close date, source (Website, Instagram DM, Referral, Email Outreach, Walk-in), last activity note, follow-up date
- **Move leads** via HTML5 drag-and-drop, plus ◀ ▶ fallback buttons on every card for mobile and accessibility
- **Add / edit / delete leads** — click any card to open the detail/edit panel; probability is auto-suggested from the selected stage
- **Follow-up reminders** — "Due today / Overdue" panel for open leads whose follow-up date is today or earlier, with overdue items highlighted red
- **Stats header** — total pipeline value, weighted forecast (Σ value × probability for open stages), won revenue, win rate, conversion-by-stage bars, average deal size
- **Search & filter** by text and lead source
- **Persistence** — 12 realistic fictional Indian SMB sample leads seeded on first load, saved to localStorage, with a "Reset sample data" button

## Tech

- HTML5, CSS3 (dark glass theme, Space Grotesk + Inter), vanilla JavaScript
- Pure, testable logic functions (weighted forecast, win rate, stage conversion, due-follow-up detection, stage probability defaults) exported for Node tests
- Responsive layout — pipeline columns scroll horizontally on mobile

## Run locally

```bash
git clone https://github.com/beingcrazyasalways/crm-pipeline-dashboard.git
cd crm-pipeline-dashboard
# then open index.html in a browser, or serve it:
npx serve .
```

## Built by

Suryansh Thakur — web developer & tech support executive, Delhi NCR.
