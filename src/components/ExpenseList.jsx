import ExpenseItem from './ExpenseItem'
import './ExpenseList.css'

export default function ExpenseList({
  expenses,
  onEdit,
  onDelete,
  hasFilters,
  onClearFilters,
}) {
  return (
    <section className="expense-list card" aria-labelledby="expense-list-heading">
      <div className="expense-list__header">
        <h2 id="expense-list-heading" className="section-title">
          Expenses
        </h2>
        <span className="expense-list__count">
          {expenses.length} {expenses.length === 1 ? 'entry' : 'entries'}
        </span>
      </div>

      {expenses.length === 0 ? (
        <div className="empty-state">
          <span className="empty-state__icon" aria-hidden="true">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7Z" />
              <path d="M16 11h5v4h-5a2 2 0 0 1 0-4Z" />
              <path d="M3 8h14" />
            </svg>
          </span>
          <p className="empty-state__title">
            {hasFilters ? 'No expenses match your filters' : 'No expenses yet'}
          </p>
          <p className="empty-state__text">
            {hasFilters
              ? 'Try a different search or category, or clear the filters.'
              : 'Add your first expense using the form to start tracking.'}
          </p>
          {hasFilters && (
            <button
              type="button"
              className="btn btn--secondary btn--sm"
              onClick={onClearFilters}
            >
              Clear filters
            </button>
          )}
        </div>
      ) : (
        <ul className="expense-list__items">
          {expenses.map((expense) => (
            <ExpenseItem
              key={expense.id}
              expense={expense}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </ul>
      )}
    </section>
  )
}
