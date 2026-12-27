export const CATEGORY_META = [
  { name: 'Food', icon: 'food', color: '#ea580c' },
  { name: 'Transport', icon: 'transport', color: '#2563eb' },
  { name: 'Shopping', icon: 'shopping', color: '#db2777' },
  { name: 'Bills', icon: 'bills', color: '#d97706' },
  { name: 'Health', icon: 'health', color: '#059669' },
  { name: 'Entertainment', icon: 'entertainment', color: '#7c3aed' },
  { name: 'Education', icon: 'education', color: '#0891b2' },
  { name: 'Other', icon: 'other', color: '#475569' },
]

export const CATEGORIES = CATEGORY_META.map((category) => category.name)

export function getCategorySlug(name) {
  return name.toLowerCase().replace(/\s+/g, '-')
}

export const CURRENCY = 'INR'
export const LOCALE = 'en-IN'
