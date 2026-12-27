# Personal Expense Manager

<div align="center">

  <img src="assets/karne-siddhartha.png" alt="Karne Siddhartha - AI and Full Stack Developer, Creator of Personal Expense Manager" width="170" height="170" />

  <h2>KARNE SIDDHARTHA</h2>
  <h3>Personal Expense Manager — Offline-First Personal Finance Dashboard</h3>

  <p><strong>Record daily spending. Filter by category. Understand your totals. Keep your data on your device.</strong></p>

  <p>
    <a href="https://github.com/k-siddhartha-ai">GitHub</a> ·
    <a href="https://www.linkedin.com/in/karne-siddhartha-163bb1369/">LinkedIn</a> ·
    <a href="https://k-siddhartha-ai.github.io/portfolio/">Portfolio</a> ·
    <a href="https://huggingface.co/Siddhartha001">Hugging Face</a> ·
    <a href="mailto:karnesiddhartha04@gmail.com">Email</a>
  </p>

  ![React 19](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
  ![Vite 8](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
  ![CSS3](https://img.shields.io/badge/CSS-Custom%20Properties-1572B6?style=for-the-badge&logo=css3&logoColor=white)
  ![JavaScript](https://img.shields.io/badge/JavaScript-ES2024-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
  ![Vercel](https://img.shields.io/badge/Vercel-Production-000000?style=for-the-badge&logo=vercel&logoColor=white)
  ![Lighthouse](https://img.shields.io/badge/Lighthouse-100%2F100%2F100-16A34A?style=for-the-badge&logo=lighthouse&logoColor=white)

  ---
  > 🌐 **Live Demo:** [**https://expense-manager-one-chi.vercel.app**](https://expense-manager-one-chi.vercel.app)
  >
  > 💻 **Source Code:** [**https://github.com/k-siddhartha-ai/expense-manager**](https://github.com/k-siddhartha-ai/expense-manager)
  ---
</div>

## 🌟 Overview

**Personal Expense Manager**, developed by **Karne Siddhartha**, is a clean, responsive React application for recording daily expenses and making sense of them instantly. Add an expense with title, amount, category, and date — then search, filter, edit, delete, and view exact totals in a modern finance-style dashboard.

It is intentionally **100% client-side (no backend, no database, no login)**. Your financial data never leaves your browser: expenses are managed in React state and persisted locally with `localStorage`. For a personal finance tool, that is a **privacy feature**, not a compromise — and the app still installs cleanly as a fast static deployment on Vercel.

The project demonstrates what separates a well-engineered frontend from a tutorial: **single-source-of-truth state, pure array-method calculations, a reusable component hierarchy, typed-by-design validation, a CSS custom-property design system with category identities, WCAG AA contrast, and a polished responsive UI.**

## 🎯 Engineering Highlights

| Area | Implementation | Engineering Focus |
|---|---|---|
| State Architecture | One `useState` source of truth in `App.jsx`; derived views computed on demand | No duplicated/stale derived state; predictable unidirectional data flow |
| Data Operations | `map`, `filter`, `reduce` for rendering, search, category filtering, and totals | Pure, testable transformations with no side effects |
| Money Handling | Native `Intl.NumberFormat` (`en-IN`, INR), exact numeric sums | Consistent currency formatting; no float display errors |
| Date Handling | Local `YYYY-MM-DD` ISO strings + `Intl` display formatting | No UTC/timezone day-shift bugs |
| Design System | CSS custom properties for colors, spacing, radii, shadows, and focus rings | Consistent visual language without any UI framework |
| Category Identity | 8 categories, each with a color palette, inline SVG icon, and `--cat-text` AA-safe text shade | Distinct, accessible visual coding across badges, chips, stripes, and charts |
| Form UX | Controlled inputs, inline validation, add/edit modes with `key`-based reset | No invalid records; no `setState`-in-effect anti-patterns |
| Persistence | `localStorage` sync via `useState` initializer + `useEffect` with failure guard | Refresh-safe with graceful fallback if storage is blocked |
| Accessibility | Semantic landmarks, labelled controls, `aria-pressed`, `aria-live`, `aria-invalid`, visible focus | Lighthouse Accessibility **100/100** |
| Performance | Zero runtime dependencies beyond React; CSS ~4 KB gzipped, JS ~73 KB gzipped | Fast load on any device and connection |

## ✨ Features

- **Add expenses** with title, amount (₹), category, and date
- **Edit and delete** records with instant recalculation of all totals
- **Search by title** (case-insensitive, whitespace-tolerant) combined with **category filtering**
- **Quick-filter chips** with live per-category counts and active category colors
- **Category breakdown**: proportional stacked spending bar + per-category amount and percentage tiles
- **Summary metrics**: overall total, filtered total, and visible entry count
- **8 distinct category identities** — Food, Transport, Shopping, Bills, Health, Entertainment, Education, Other — each with its own icon and color system
- **Inline form validation** for title, positive amount (up to 2 decimals), category, and valid date
- **Refresh-safe local persistence** using browser `localStorage` — no backend, no account, no tracking
- **Responsive, mobile-first layout** from 320px to desktop, with a sticky form sidebar on wide screens
- **Lightweight and dependency-free**: React + CSS + Vite only

## 📸 Real Application Screenshots

> Captured directly from the running application — **no mockups, no designs, real working software**.

### Dashboard — summary, category breakdown, form, and expense list

![Personal Expense Manager dashboard built by Karne Siddhartha](assets/app-dashboard.jpeg)

### Category filter in action — Health filter with filtered total and category breakdown

![Category filtering and spending breakdown in Personal Expense Manager](assets/app-category-filter.jpeg)

## 🧠 Architecture & State Flow

```text
                    App.jsx  (single source of truth)
      useState: expenses | searchTerm | categoryFilter | editingExpense
                     │
     ┌───────────────┼────────────────┬──────────────────────┐
     ▼               ▼                ▼                      ▼
 <Summary>   <CategoryBreakdown>  <ExpenseForm>       Toolbar + <ExpenseList>
 metrics       spend by category   controlled form     search/chips  │
     ▲               ▲                │                              ▼
     └───────────────┴────────────────┴──────── <ExpenseItem> (Edit / Delete)
              derived via filter(), map(), reduce()
```

**Component responsibilities**

| Component | Responsibility |
|---|---|
| `App.jsx` | Owns all state, persistence sync, add/edit/delete handlers, search/filter/breakdown calculations |
| `Summary` | Presentational metric cards (total, filtered total, entries shown) |
| `CategoryBreakdown` | Proportional spending bar and per-category stat tiles |
| `ExpenseForm` | Controlled inputs, validation, Add/Edit modes, category icon preview |
| `ExpenseList` | Maps visible expenses to `ExpenseItem`; renders empty state |
| `ExpenseItem` | Renders one expense with category icon/badge and Edit/Delete actions |
| `CategoryIcon` | Reusable inline SVG icon set for all 8 categories |

**Expense model**

```js
{
  id: 'crypto.randomUUID()',
  title: 'Hospital spent',
  amount: 5000,          // Number, exact sum via reduce()
  category: 'Health',
  date: '2026-12-20'     // Local ISO date string
}
```

## 📁 Project Structure

```text
expense-manager/
├── index.html                       # page title, metadata, favicon
├── package.json                     # React 19 + Vite 8; scripts: dev, build, lint, preview
├── vercel.json                      # Vite framework config for Vercel deployment
├── public/
│   ├── favicon.svg                  # custom ₹ brand icon
│   └── robots.txt
├── assets/                          # author photo + real app screenshots
│   ├── karne-siddhartha.png
│   ├── app-dashboard.jpeg
│   └── app-category-filter.jpeg
└── src/
    ├── main.jsx                     # React root
    ├── App.jsx                      # useState, CRUD handlers, filtering, totals, persistence
    ├── App.css                      # hero, responsive grid, filter chips, toolbar
    ├── index.css                    # design tokens + 8 category color palettes
    ├── data/categories.js           # category metadata and currency config
    ├── utils/format.js              # Intl currency/date formatting, ID generation
    └── components/
        ├── CategoryIcon.jsx / .css  # inline SVG category icons
        ├── CategoryBreakdown.jsx / .css
        ├── ExpenseForm.jsx / .css   # controlled form + validation
        ├── ExpenseItem.jsx / .css   # single expense row
        ├── ExpenseList.jsx / .css   # list + empty state
        └── Summary.jsx / .css       # metric cards
```

## ⚙️ Getting Started

**Prerequisites:** Node.js 20+ and npm

```bash
# 1. Clone
git clone https://github.com/k-siddhartha-ai/expense-manager.git
cd expense-manager

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open the `Local:` URL printed by Vite (typically `http://localhost:5173/` — or the next free port if 5173 is in use).

**Production build & local preview**

```bash
npm run lint        # oxlint static analysis
npm run build       # generates optimized dist/
npm run preview     # serves the production build locally
```

## 🚀 Deployment — Vercel

This project is deployed on **Vercel** with `vercel.json` (framework `vite`, build command `npm run build`, output directory `dist`, SPA rewrite to `index.html`).

- **Live URL:** https://expense-manager-one-chi.vercel.app
- **Vercel project:** `karnesiddhartha04-6103/expense-manager` — connected to GitHub `k-siddhartha-ai/expense-manager` for automatic production deployments on every push to `main`.

Redeploy manually at any time:

```bash
npm run build
vercel --prod
```

## ✅ Quality Verification

- `npm run lint` — **0 errors, 0 warnings**
- `npm run build` — clean production bundle (CSS 3.97 KB gzipped · JS 73.18 KB gzipped)
- **Lighthouse:** Accessibility **100** · Best Practices **100** · SEO **100**
- Browser-verified flows: add, validation, search, category filter chips, edit, delete, totals, refresh persistence, responsive layout — **0 console errors**

## 🎓 Skills Demonstrated

React 19 · Vite 8 · Component composition · Props & callback flow · `useState` · Controlled forms · Form validation · Array methods (`map`, `filter`, `reduce`) · Derived state · `localStorage` persistence · CSS custom properties / design tokens · Category-based design system · Inline SVG icons · Responsive CSS · WCAG AA accessibility · `Intl` currency & date formatting · Production build · Vercel deployment

---

## 👤 Author

<div align="center">

  <img src="assets/karne-siddhartha.png" alt="Karne Siddhartha" width="130" height="130" />

  ### Karne Siddhartha
  **AI & Full Stack Developer · Frontend Engineering · React & TypeScript**

  Building production-grade web applications with clean architecture, thoughtful UX, and measurable quality.

  [GitHub](https://github.com/k-siddhartha-ai) ·
  [LinkedIn](https://www.linkedin.com/in/karne-siddhartha-163bb1369/) ·
  [Portfolio](https://k-siddhartha-ai.github.io/portfolio/) ·
  [Hugging Face](https://huggingface.co/Siddhartha001) ·
  [Email](mailto:karnesiddhartha04@gmail.com)

  **Also by Karne Siddhartha:** [TeamFlow — AI-Powered Project Management & Real-Time Collaboration Platform](https://github.com/k-siddhartha-ai/teamflow) · [Live Demo](https://teamflow-sepia.vercel.app)

</div>

---

<p align="center">Developed by <strong>Karne Siddhartha</strong> · Personal Expense Manager · React | CSS | Vite | Vercel</p>
