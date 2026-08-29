# Ledger — Expense Tracker

A clean, responsive expense tracker built with React. Log daily expenses, browse spending by category and by month, and keep an eye on your habits with a small dashboard of charts and stats. All data is saved to your browser's local storage, so it's still there when you refresh the page.

> Live demo: *add your deployed link here (e.g. Vercel/Netlify) once you deploy it.*

## Screenshots

*Add screenshots here after running the app locally — see [Adding your own screenshots](#adding-your-own-screenshots) below.*

| Overview | All expenses |
|---|---|
| `screenshots/overview.png` | `screenshots/expenses.png` |

| Add expense | Mobile view |
|---|---|
| `screenshots/add-expense.png` | `screenshots/mobile.png` |

## Features

- **Add, edit, and delete expenses** — each with a title, amount, category, date, and an optional description
- **Automatic totals** — total spent, this month's spend, top category, and daily average, calculated live as you add data
- **Spending by category** — a donut chart and legend covering food, transportation, shopping, bills, entertainment, and other
- **Monthly overview** — a bar chart of total spending across the last 6 months
- **Receipt-style summary** — a running total for the current month, itemized by category
- **Search and filter** — find expenses by title/description or filter the list by category
- **Data persistence** — expenses are saved to `localStorage`, so your data survives a page refresh
- **Responsive design** — a clean layout that adapts from desktop down to mobile
- **Seed data on first run** — a handful of sample expenses so the dashboard isn't empty on first load (safe to edit or delete)

## Technologies used

- [React 18](https://react.dev/) — UI and component state
- [Vite](https://vitejs.dev/) — build tool and dev server
- [Recharts](https://recharts.org/) — the pie and bar charts on the dashboard
- [Lucide React](https://lucide.dev/) — icon set
- Plain CSS (no framework) — a small custom design system defined in `src/index.css`
- Browser `localStorage` — client-side persistence, no backend required

## Project structure

```
expense-tracker/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx              # React entry point
│   ├── App.jsx                # top-level layout and state wiring
│   ├── index.css              # design system / global styles
│   ├── data/
│   │   ├── categories.js      # category definitions (id, label, color, icon)
│   │   └── seed.js            # sample expenses shown on first run
│   ├── hooks/
│   │   └── useExpenses.js     # localStorage-backed state for expenses
│   ├── utils/
│   │   └── format.js          # currency/date formatting helpers
│   └── components/
│       ├── Header.jsx
│       ├── Tabs.jsx
│       ├── StatCard.jsx
│       ├── ReceiptSummary.jsx
│       ├── CategoryChart.jsx
│       ├── MonthlyChart.jsx
│       ├── Toolbar.jsx
│       ├── ExpenseList.jsx
│       ├── ExpenseRow.jsx
│       ├── ExpenseForm.jsx
│       ├── ExpenseModal.jsx
│       ├── Modal.jsx
│       └── CategoryPill.jsx
└── README.md
```

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- npm (comes with Node.js)

### Setup

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/expense-tracker.git
cd expense-tracker

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be running at `http://localhost:5173`.

### Other scripts

```bash
npm run build     # Build a production bundle into dist/
npm run preview   # Preview the production build locally
npm run lint      # Run ESLint
```

## How data is stored

Expenses are stored in the browser's `localStorage` under the key `ledger.expenses.v1`, as a JSON array. There's no backend or database — everything lives in the browser, per device. If you want to sync data across devices or add multi-user support, the `useExpenses` hook in `src/hooks/useExpenses.js` is the one place to swap `localStorage` for a real API call.

## Adding your own screenshots

1. Run `npm run dev` and open the app in your browser.
2. Add a few expenses so the dashboard has content, then use your OS/browser screenshot tool (or your browser's device toolbar for a mobile view) to capture:
   - the Overview dashboard
   - the All expenses list
   - the Add/Edit expense modal
   - a narrow/mobile view
3. Save the images into a `screenshots/` folder at the project root and update the table at the top of this README to point to them.

## Deploying

This is a static site once built, so it deploys well to [Vercel](https://vercel.com/), [Netlify](https://www.netlify.com/), or GitHub Pages:

```bash
npm run build
```

Deploy the resulting `dist/` folder to your host of choice.

## Possible next steps

- Export expenses to CSV
- Multi-currency support
- Budgets per category with progress indicators
- A real backend (e.g. Supabase/Firebase) for multi-device sync

## License

This project is open source and available under the [MIT License](LICENSE).
