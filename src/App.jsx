import { useEffect, useMemo, useState } from 'react'
import CategoryBreakdown from './components/CategoryBreakdown'
import ExpenseForm from './components/ExpenseForm'
import ExpenseList from './components/ExpenseList'
import Summary from './components/Summary'
import { CATEGORIES, CATEGORY_META, getCategorySlug } from './data/categories'
import { createId } from './utils/format'
import './App.css'

const STORAGE_KEY = 'expense-manager:expenses'

function loadExpenses() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return []
    const parsed = JSON.parse(saved)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export default function App() {
  const [expenses, setExpenses] = useState(loadExpenses)
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [editingExpense, setEditingExpense] = useState(null)

  // Keeps expenses across refreshes using React state + browser storage (no backend).
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses))
    } catch {
      // Storage may be unavailable; the app still works in memory.
    }
  }, [expenses])

  const normalizedSearch = searchTerm.trim().toLowerCase()

  const visibleExpenses = useMemo(
    () =>
      expenses.filter(
        (expense) =>
          (categoryFilter === 'All' || expense.category === categoryFilter) &&
          expense.title.toLowerCase().includes(normalizedSearch)
      ),
    [expenses, categoryFilter, normalizedSearch]
  )

  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0)
  const filteredTotal = visibleExpenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  )
  const hasFilters = normalizedSearch !== '' || categoryFilter !== 'All'

  const categoryCounts = useMemo(
    () =>
      CATEGORY_META.map(({ name }) => ({
        name,
        count: expenses.filter((expense) => expense.category === name).length,
      })),
    [expenses]
  )

  const categoryBreakdown = useMemo(
    () =>
      CATEGORIES.map((name) => {
        const amount = expenses
          .filter((expense) => expense.category === name)
          .reduce((sum, expense) => sum + expense.amount, 0)
        return {
          name,
          amount,
          percent: total > 0 ? (amount / total) * 100 : 0,
        }
      })
        .filter((item) => item.amount > 0)
        .sort((a, b) => b.amount - a.amount),
    [expenses, total]
  )

  function handleSubmit(formValues) {
    if (editingExpense) {
      setExpenses((prev) =>
        prev.map((expense) =>
          expense.id === editingExpense.id
            ? { ...expense, ...formValues }
            : expense
        )
      )
      setEditingExpense(null)
    } else {
      setExpenses((prev) => [{ id: createId(), ...formValues }, ...prev])
    }
  }

  function handleDelete(id) {
    setExpenses((prev) => prev.filter((expense) => expense.id !== id))
    if (editingExpense?.id === id) {
      setEditingExpense(null)
    }
  }

  function handleClearFilters() {
    setSearchTerm('')
    setCategoryFilter('All')
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="container app-header__inner">
          <div>
            <p className="app-header__eyebrow">
              Personal Finance
              <span className="app-header__pill">PRIVATE · NO BACKEND</span>
            </p>
            <h1 className="app-header__title">Personal Expense Manager</h1>
            <p className="app-header__subtitle">
              Record daily spending, search and filter by category, and see your
              totals at a glance.
            </p>
          </div>
          <div className="app-header__mark" aria-hidden="true">
            ₹
          </div>
        </div>
      </header>

      <main className="container app-main">
        <Summary
          total={total}
          filteredTotal={filteredTotal}
          count={visibleExpenses.length}
          totalCount={expenses.length}
          isFiltered={hasFilters}
        />

        <CategoryBreakdown items={categoryBreakdown} />

        <div className="app-grid">
          <div className="app-grid__form">
            <ExpenseForm
              key={editingExpense ? editingExpense.id : 'new'}
              initialValues={editingExpense}
              onSubmit={handleSubmit}
              onCancel={() => setEditingExpense(null)}
            />
          </div>

          <div className="app-grid__list">
            <div className="toolbar card">
              <div className="toolbar__chips" role="group" aria-label="Quick category filter">
                <span className="toolbar__chips-label">Quick filter</span>
                <button
                  type="button"
                  className="chip"
                  aria-pressed={categoryFilter === 'All'}
                  onClick={() => setCategoryFilter('All')}
                >
                  <span className="chip__dot" />
                  All
                  <span className="chip__count">{expenses.length}</span>
                </button>
                {categoryCounts.map(({ name, count }) => (
                  <button
                    key={name}
                    type="button"
                    className="chip"
                    data-category={getCategorySlug(name)}
                    aria-pressed={categoryFilter === name}
                    onClick={() => setCategoryFilter(name)}
                  >
                    <span className="chip__dot" />
                    {name}
                    <span className="chip__count">{count}</span>
                  </button>
                ))}
              </div>

              <div className="toolbar__controls">
                <div className="field">
                  <label className="field__label" htmlFor="search-expenses">
                    Search by title
                  </label>
                  <input
                    id="search-expenses"
                    className="input"
                    type="search"
                    placeholder="e.g. Lunch, Metro..."
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                  />
                </div>

                <div className="field">
                  <label className="field__label" htmlFor="filter-category">
                    Filter by category
                  </label>
                  <select
                    id="filter-category"
                    className="input"
                    value={categoryFilter}
                    onChange={(event) => setCategoryFilter(event.target.value)}
                  >
                    <option value="All">All categories</option>
                    {CATEGORIES.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                {hasFilters && (
                  <button
                    type="button"
                    className="btn btn--secondary btn--sm toolbar__clear"
                    onClick={handleClearFilters}
                  >
                    Clear filters
                  </button>
                )}
              </div>
            </div>

            <ExpenseList
              expenses={visibleExpenses}
              onEdit={setEditingExpense}
              onDelete={handleDelete}
              hasFilters={hasFilters}
              onClearFilters={handleClearFilters}
            />
          </div>
        </div>
      </main>

      <footer className="app-footer">
        <div className="container">
          <p>React · CSS · Vite — your expenses stay in this browser (no backend).</p>
        </div>
      </footer>
    </div>
  )
}
