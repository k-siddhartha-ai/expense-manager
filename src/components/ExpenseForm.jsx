import { useState } from 'react'
import { CATEGORIES, getCategorySlug } from '../data/categories'
import { getTodayISODate } from '../utils/format'
import CategoryIcon from './CategoryIcon'
import './ExpenseForm.css'

function createEmptyForm() {
  return {
    title: '',
    amount: '',
    category: CATEGORIES[0],
    date: getTodayISODate(),
  }
}

function validate(values) {
  const errors = {}

  const title = values.title.trim()
  if (!title) {
    errors.title = 'Please enter a title.'
  } else if (title.length > 80) {
    errors.title = 'Title must be 80 characters or fewer.'
  }

  const amountText = String(values.amount).trim()
  if (!amountText) {
    errors.amount = 'Please enter an amount.'
  } else if (!/^\d+(\.\d{1,2})?$/.test(amountText) || Number(amountText) <= 0) {
    errors.amount = 'Enter a positive amount (up to 2 decimals).'
  }

  if (!CATEGORIES.includes(values.category)) {
    errors.category = 'Please choose a category.'
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(values.date)) {
    errors.date = 'Please choose a date.'
  } else {
    const [year, month, day] = values.date.split('-').map(Number)
    const parsed = new Date(year, month - 1, day)
    if (
      parsed.getFullYear() !== year ||
      parsed.getMonth() !== month - 1 ||
      parsed.getDate() !== day
    ) {
      errors.date = 'Please choose a valid date.'
    }
  }

  return errors
}

export default function ExpenseForm({ initialValues, onSubmit, onCancel }) {
  const isEditing = Boolean(initialValues)
  const [values, setValues] = useState(() =>
    initialValues
      ? {
          title: initialValues.title,
          amount: String(initialValues.amount),
          category: initialValues.category,
          date: initialValues.date,
        }
      : createEmptyForm()
  )
  const [errors, setErrors] = useState({})

  function handleChange(event) {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  function handleSubmit(event) {
    event.preventDefault()

    const nextErrors = validate(values)
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    onSubmit({
      title: values.title.trim(),
      amount: Number(values.amount),
      category: values.category,
      date: values.date,
    })

    if (!isEditing) {
      setValues(createEmptyForm())
    }
    setErrors({})
  }

  return (
    <section
      className={`form-card card${isEditing ? ' form-card--editing' : ''}`}
      aria-labelledby="expense-form-heading"
    >
      <div className="form-card__header">
        <div className="form-card__heading">
          <span className="form-card__icon" aria-hidden="true">
            <CategoryIcon name={isEditing ? 'bills' : 'shopping'} size={18} />
          </span>
          <h2 id="expense-form-heading" className="section-title">
            {isEditing ? 'Edit Expense' : 'Add Expense'}
          </h2>
        </div>
        {isEditing && (
          <button type="button" className="btn btn--ghost btn--sm" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>

      {isEditing && (
        <p className="form-card__edit-note">
          Updating <strong>{initialValues.title}</strong> — changes apply when you save.
        </p>
      )}

      <form className="form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label className="field__label" htmlFor="expense-title">
            Title
          </label>
          <input
            id="expense-title"
            name="title"
            type="text"
            className="input"
            placeholder="e.g. Lunch, Metro ticket"
            maxLength={80}
            value={values.title}
            onChange={handleChange}
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? 'expense-title-error' : undefined}
          />
          {errors.title && (
            <p id="expense-title-error" className="field__error" role="alert">
              {errors.title}
            </p>
          )}
        </div>

        <div className="form__row">
          <div className="field">
            <label className="field__label" htmlFor="expense-amount">
              Amount
            </label>
            <div className="input-prefix">
              <span className="input-prefix__symbol" aria-hidden="true">
                ₹
              </span>
              <input
                id="expense-amount"
                name="amount"
                type="number"
                className="input input-prefix__input"
                placeholder="0.00"
                min="0.01"
                step="0.01"
                inputMode="decimal"
                value={values.amount}
                onChange={handleChange}
                aria-invalid={Boolean(errors.amount)}
                aria-describedby={errors.amount ? 'expense-amount-error' : undefined}
              />
            </div>
            {errors.amount && (
              <p id="expense-amount-error" className="field__error" role="alert">
                {errors.amount}
              </p>
            )}
          </div>

          <div className="field">
            <label className="field__label" htmlFor="expense-date">
              Date
            </label>
            <input
              id="expense-date"
              name="date"
              type="date"
              className="input"
              value={values.date}
              onChange={handleChange}
              aria-invalid={Boolean(errors.date)}
              aria-describedby={errors.date ? 'expense-date-error' : undefined}
            />
            {errors.date && (
              <p id="expense-date-error" className="field__error" role="alert">
                {errors.date}
              </p>
            )}
          </div>
        </div>

        <div className="field">
          <label className="field__label" htmlFor="expense-category">
            Category
          </label>
          <div className="category-select" data-category={getCategorySlug(values.category)}>
            <span className="category-select__icon" aria-hidden="true">
              <CategoryIcon name={getCategorySlug(values.category)} size={17} />
            </span>
            <select
              id="expense-category"
              name="category"
              className="input category-select__input"
              value={values.category}
              onChange={handleChange}
              aria-invalid={Boolean(errors.category)}
              aria-describedby={errors.category ? 'expense-category-error' : undefined}
            >
              {CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
          {errors.category && (
            <p id="expense-category-error" className="field__error" role="alert">
              {errors.category}
            </p>
          )}
        </div>

        <button type="submit" className="btn btn--primary btn--full">
          {isEditing ? 'Update Expense' : 'Add Expense'}
        </button>
      </form>
    </section>
  )
}
