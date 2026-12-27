import CategoryIcon from './CategoryIcon'
import { getCategorySlug } from '../data/categories'
import { formatCurrency } from '../utils/format'
import './CategoryBreakdown.css'

export default function CategoryBreakdown({ items }) {
  return (
    <section className="breakdown card" aria-labelledby="breakdown-heading">
      <div className="breakdown__header">
        <h2 id="breakdown-heading" className="section-title">
          Spending by Category
        </h2>
        <span className="breakdown__badge">
          {items.length} {items.length === 1 ? 'category' : 'categories'}
        </span>
      </div>

      {items.length === 0 ? (
        <p className="breakdown__empty">
          Add expenses to see how your spending is distributed across categories.
        </p>
      ) : (
        <>
          <div className="breakdown-bar" role="img" aria-label="Category spending distribution">
            {items.map((item) => (
              <span
                key={item.name}
                className="breakdown-bar__segment"
                data-category={getCategorySlug(item.name)}
                style={{ width: `${item.percent}%` }}
                title={`${item.name}: ${formatCurrency(item.amount)} (${item.percent.toFixed(1)}%)`}
              />
            ))}
          </div>

          <ul className="breakdown__list">
            {items.map((item) => (
              <li
                key={item.name}
                className="breakdown__item"
                data-category={getCategorySlug(item.name)}
              >
                <span className="breakdown__icon">
                  <CategoryIcon name={getCategorySlug(item.name)} size={15} />
                </span>
                <span className="breakdown__name">{item.name}</span>
                <span className="breakdown__amount">{formatCurrency(item.amount)}</span>
                <span className="breakdown__percent">
                  {item.percent.toFixed(1)}%
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  )
}
