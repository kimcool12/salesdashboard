# Sales Dashboard

Small dashboard I built with Next.js 15, TypeScript, Tailwind and Recharts to look at yearly sales for 2022, 2023 and 2024. The components are split up using atomic design.

## What it does

- Choose a year and see that year's monthly sales
- Switch between bar, line and pie charts
- Type in a minimum monthly sales amount and anything below it gets filtered out (charts, stats and table all update)
- Shows total sales, monthly average and best month, plus a table with the numbers per category
- Data comes from an API route (`/api/sales?year=2024`) instead of being imported straight into the page

## Running it

You need Node 18.18 or newer.

```bash
npm install
npm run dev
```

Then go to http://localhost:3000. It redirects to `/dashboard`.

Other commands: `npm run build`, `npm start`, `npm run typecheck`.

## How it's organised

```
src/
  app/
    api/sales/route.ts     API route
    dashboard/page.tsx     dashboard page
  components/
    atoms/                 Button, Input, Card
    molecules/             StatCard, YearTabs, ChartTypeSwitcher, ThresholdFilter
    organisms/             the charts, table, stats, controls, header, SalesDashboard
    templates/             DashboardTemplate (just layout)
  data/sales.ts            mock data
  hooks/useSalesData.ts    fetches from the API
  lib/                     helpers for grouping, formatting and colours
  types/sales.ts
```

The dashboard page itself is basically empty. It only renders the `SalesDashboard` component, which keeps the state and passes data down to everything else.

## About the data

The data is mock data. I copied the shape of the Kaggle Superstore Sales dataset (date, category, sales) but the numbers are generated in `src/data/sales.ts` with a seeded random function, so you get the same values every time. I didn't use a real Kaggle file because downloading one needs a Kaggle login.

If you want real data:

1. Download a sales CSV from Kaggle
2. Add up sales per year, month and category
3. Return those rows from `src/app/api/sales/route.ts` in the same format as `SalesRecord` in `src/types/sales.ts`

Nothing in the UI has to change.

## Extras I added

- Custom filter input for the sales threshold
- API route that the dashboard fetches from
- Bar, line and pie chart switcher

## Pushing to GitHub

Make a new empty repo on GitHub, then:

```bash
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/<your-username>/sales-dashboard.git
git push -u origin main
```
