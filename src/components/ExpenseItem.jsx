import CategoryIcon from './CategoryIcon'
import { getCategorySlug } from '../data/categories'
import { formatCurrency, formatDisplayDate } from '../utils/format'
import './ExpenseItem.css'

export default function ExpenseItem({ expense, onEdit, onDelete }) {
  const categorySlug = getCategorySlug(expense.category)

  return (
    <li className="expense-item" data-category={categorySlug}>
      <span className="expense-item__stripe" aria-hidden="true" />

      <span className="expense-item__icon" aria-hidden="true">
        <CategoryIcon name={categorySlug} size={19} />
      </span>

      <div className="expense-item__main">
        <div className="expense-item__top">
          <h3 className="expense-item__title">{expense.title}</h3>
          <span className="expense-item__badge">{expense.category}</span>
        </div>
        <time className="expense-item__date" dateTime={expense.date}>
          {formatDisplayDate(expense.date)}
        </time>
      </div>

      <div className="expense-item__side">
        <span className="expense-item__amount">{formatCurrency(expense.amount)}</span>
        <div className="expense-item__actions">
          <button
            type="button"
            className="btn btn--ghost btn--sm expense-item__btn"
            onClick={() => onEdit(expense)}
            aria-label={`Edit ${expense.title}`}
            title="Edit expense"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5Z" />
            </svg>
            <span>Edit</span>
          </button>
          <button
            type="button"
            className="btn btn--danger-ghost btn--sm expense-item__btn"
            onClick={() => onDelete(expense.id)}
            aria-label={`Delete ${expense.title}`}
            title="Delete expense"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 6h18" />
              <path d="M8 6V4h8v2" />
              <path d="M6 6l1 14h10l1-14" />
              <path d="M10 11v6" />
              <path d="M14 11v6" />
            </svg>
            <span>Delete</span>
          </button>
        </div>
      </div>
    </li>
  )
}
