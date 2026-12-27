# Personal Expense Manager

A small React application for recording daily expenses and viewing useful totals, search results, and category-based filtering. Built with **React + CSS + Vite** — no backend required.

## Features

- Add an expense with title, amount, category, and date
- Display expenses in reusable React components (`ExpenseForm`, `ExpenseList`, `ExpenseItem`, `Summary`)
- Edit and delete expense records
- Search expenses by title and filter by category
- Calculate and display the total expense amount (overall and for the current filtered view)
- Manage application data with React `useState` and JavaScript array methods (`filter`, `map`, `reduce`)
- Controlled form inputs with inline validation
- Expenses persist across page refreshes using browser `localStorage` (still no backend)

## Getting started

```bash
npm install
npm run dev
```

Open the local URL shown by Vite.

## Production build

```bash
npm run build
npm run preview
```

The production output is generated in `dist/`.

## Live Demo

**Vercel:** https://expense-manager-one-chi.vercel.app

## Deployment — Vercel

`vercel.json` is included with framework `vite`, build command `npm run build`, and output directory `dist`.

```bash
npm run build
vercel --prod
```

Or import the GitHub repository in the Vercel dashboard (auto-detects Vite). Verify the form, filters, totals, refresh behavior, and responsive layout from the live URL.

## Deployment — Netlify

1. Run `npm run build` locally and verify the production build succeeds.
2. Push this project to GitHub.
3. In Netlify, choose **Add new site → Import an existing project** and select the GitHub repository.
4. Build command: `npm run build` · Publish directory: `dist`
5. Deploy, then verify the form, filters, totals, refresh behavior, and responsive layout from the live URL.

## Project structure

```text
src/
├── App.jsx                 # useState for data/search/filter/edit + array-method calculations
├── App.css                 # page layout and responsive grid
├── index.css               # design tokens, reset, shared buttons/fields/cards
├── data/categories.js      # category list and currency settings
├── utils/format.js         # currency/date formatting and ID generation
└── components/
    ├── ExpenseForm.jsx     # controlled form (add + edit) and validation
    ├── ExpenseList.jsx     # renders the list or empty state
    ├── ExpenseItem.jsx     # single expense row with Edit / Delete
    └── Summary.jsx         # total, filtered total, and entry count
```

## Skills demonstrated

React, Vite, components, props, `useState`, controlled forms, array methods, state management basics, validation, production build, Netlify deployment.
