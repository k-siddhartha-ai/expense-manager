import { formatCurrency } from '../utils/format'
import './Summary.css'

function MetricIcon({ type }) {
  const paths = {
    wallet: (
      <>
        <path d="M3 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />
        <path d="M16 11h5v4h-5a2 2 0 0 1 0-4Z" />
        <path d="M3 8h14" />
      </>
    ),
    filter: (
      <>
        <path d="M4 5h16l-6 7v6l-4 2v-8L4 5Z" />
      </>
    ),
    list: (
      <>
        <path d="M8 6h12" />
        <path d="M8 12h12" />
        <path d="M8 18h12" />
        <circle cx="4" cy="6" r="1" />
        <circle cx="4" cy="12" r="1" />
        <circle cx="4" cy="18" r="1" />
      </>
    ),
  }

  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[type]}
    </svg>
  )
}

export default function Summary({
  total,
  filteredTotal,
  count,
  totalCount,
  isFiltered,
}) {
  return (
    <section className="summary" aria-label="Expense summary" aria-live="polite">
      <article className="summary-card summary-card--primary">
        <div className="summary-card__top">
          <p className="summary-card__label">Total Expenses</p>
          <span className="summary-card__icon">
            <MetricIcon type="wallet" />
          </span>
        </div>
        <p className="summary-card__value">{formatCurrency(total)}</p>
        <p className="summary-card__hint">
          Across all {totalCount} recorded {totalCount === 1 ? 'entry' : 'entries'}
        </p>
      </article>

      <article className="summary-card">
        <div className="summary-card__top">
          <p className="summary-card__label">
            {isFiltered ? 'Filtered Total' : 'Visible Total'}
          </p>
          <span className="summary-card__icon summary-card__icon--soft">
            <MetricIcon type="filter" />
          </span>
        </div>
        <p className="summary-card__value">{formatCurrency(filteredTotal)}</p>
        <p className="summary-card__hint">Current view</p>
      </article>

      <article className="summary-card">
        <div className="summary-card__top">
          <p className="summary-card__label">Entries Shown</p>
          <span className="summary-card__icon summary-card__icon--soft">
            <MetricIcon type="list" />
          </span>
        </div>
        <p className="summary-card__value">{count}</p>
        <p className="summary-card__hint">
          of {totalCount} {totalCount === 1 ? 'expense' : 'expenses'}
        </p>
      </article>
    </section>
  )
}
