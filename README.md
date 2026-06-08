# MetPro · Mailchimp Automation Intelligence

An interactive, offline-capable dashboard for MetPro's Mailchimp automation flows. Built from the weekly **Mailchimp Automation Tracker** (Apr 22 – Jun 6, 2026 — 7 reporting periods plus the June daily log) into a single self-contained web app with trend analysis, gap/anomaly detection, day→week→month views, and a per-flow health scoring model.

![status](https://img.shields.io/badge/build-static%20html-6366f1) ![deps](https://img.shields.io/badge/runtime%20deps-none-10b981)

## Quick start

Just open **`index.html`** in any browser (double-click it). No build step, no server, no internet required — all charts are hand-rendered SVG and the data is bundled in `data.js`.

Optionally serve it locally:

```bash
npx http-server . -p 8777 -c-1
# then open http://localhost:8777
```

## Views

| View | What it shows |
|------|---------------|
| **Overview** | Six KPI cards with period-over-period deltas, a weighted Portfolio Health gauge, volume-vs-engagement charts, send mix, and an auto-generated written read. |
| **Trends** | Per-flow line charts for any metric (open rate, CTR, CTOR, new subs, completions, bounce) with a **Day / Week / Month** granularity toggle and clickable legend to isolate flows. |
| **Flow Scores** | Sortable scorecards with a 0–100 health score + A–F grade per flow and open-rate sparklines. Click a row for a slide-out deep-dive (score breakdown, trajectory, volatility, and the analyst-notes timeline). |
| **Gap Analysis** | Auto-detected issues bucketed into *Needs attention / Gaps / Bright spots*, a risk matrix (health × momentum, bubble size = volume), and a deliverability/bounce watch. |
| **Daily Pulse** | June day-by-day: stacked bars, an engagement heatmap, and daily trend lines. |
| **Data Explorer** | Every raw figure behind the dashboard, per period and as a monthly rollup. |

## The scoring model

Each flow gets a composite **health score (0–100)** for the latest period:

| Component | Weight | Target for full marks |
|-----------|-------:|-----------------------|
| Engagement (open rate) | 34 | 100% (capped) |
| Clicks (CTR) | 26 | 10% |
| Completion | 22 | 40% of sends |
| Deliverability | 18 | 0% bounce (zero at 3%) |

Open rates are **capped at 100%** inside the score so the repeat-open spikes on low-volume trigger flows don't distort grades. Grades: A ≥ 85, B ≥ 75, C ≥ 62, D ≥ 48, F below.

Everything is **normalized per day** because reporting periods run 4–8 days, so raw totals aren't directly comparable.

## Files

| File | Role |
|------|------|
| `index.html` | The entire application (UI, charts, scoring, all views). |
| `data.js` | Bundled dataset consumed by the app (`window.DATA`). |
| `gen_data.js` | Build script: turns `_data_raw.json` into `data.js`. |
| `_data_raw.json` | Structured extraction from the source spreadsheet. |
| `Mailchimp Automation Tracker.xlsx` | The original source workbook. |

## Updating the data

When a new weekly sheet is added to the workbook, re-extract and regenerate:

```bash
node gen_data.js   # rebuilds data.js from _data_raw.json
```

(The extraction step that produces `_data_raw.json` from the `.xlsx` uses the `xlsx` npm package.)
