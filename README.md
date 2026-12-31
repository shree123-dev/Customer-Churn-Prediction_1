# ChurnIQ – AI Customer Churn Prediction System

A modern, responsive SaaS dashboard built with **React**, **Vite**, **Tailwind CSS**, **Recharts**, and **Lucide React** to analyze customer retention, visualize churn trends, inspect customer risk profiles, and simulate churn predictions in the browser.

> **Note:** This is a frontend-only simulation using realistic mock customer data and weighted heuristic scoring in `localStorage`. No backend server or live ML model is connected.

## Features

- **Executive Dashboard:** KPI cards (7,043 total, 5,186 active, 1,857 churned, 26.5% churn rate), churn distribution donut chart, monthly churn trend line chart, customer segments, and contract vs. churn bar charts.
- **Customer Analytics:** Interactive cohort filters (contract type & internet tier), segmentation breakdown, tenure analysis, and monthly charges distribution.
- **Churn Prediction Simulator:** 13-attribute customer form with quick-fill presets, simulated churn probability bar, risk level badge (Low/Medium/High), risk/protective factors, retention recommendations, and `localStorage` simulation history.
- **Customer Database & Details:** Searchable, filterable, sortable, and paginated customer table linking to individual customer profile pages with activity logs and tailored retention actions.
- **Reports & CSV Exports:** Retention summary KPIs, high-risk watchlist, and one-click CSV downloads.
- **Settings:** Profile management, notification thresholds, and appearance preferences persisted in `localStorage`.

## Getting Started

```bash
npm install
npm run dev
```

## Production Build & Vercel Deployment

```bash
npm run build
```

Includes `vercel.json` for SPA client-side routing support.
