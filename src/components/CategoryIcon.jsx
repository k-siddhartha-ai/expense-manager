const PATHS = {
  food: (
    <>
      <path d="M4 3v7a3 3 0 0 0 6 0V3" />
      <path d="M7 3v18" />
      <path d="M17 3c-1.5 2-2 4.5-2 8h4c0-3.5-.5-6-2-8Z" />
      <path d="M17 11v10" />
    </>
  ),
  transport: (
    <>
      <path d="M5 16h14l-1.5-6.5A2 2 0 0 0 15.6 8H8.4a2 2 0 0 0-1.9 1.5L5 16Z" />
      <path d="M5 16v3h14v-3" />
      <circle cx="8" cy="19" r="1.5" />
      <circle cx="16" cy="19" r="1.5" />
      <path d="M7 12h10" />
    </>
  ),
  shopping: (
    <>
      <path d="M5 8h14l-1 12H6L5 8Z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </>
  ),
  bills: (
    <>
      <path d="M6 3h12v18l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5L6 21V3Z" />
      <path d="M9 8h6" />
      <path d="M9 12h6" />
      <path d="M9 16h3" />
    </>
  ),
  health: (
    <>
      <path d="M20 8.5c0 4.5-8 10.5-8 10.5S4 13 4 8.5A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 8 2.5Z" />
      <path d="M7.5 11h2l1-2 1.5 4 1-2h2" />
    </>
  ),
  entertainment: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M10 9l5 3-5 3V9Z" />
      <path d="M7 5v14" />
      <path d="M17 5v14" />
    </>
  ),
  education: (
    <>
      <path d="M12 6c-2.5-1.5-5.5-1.7-8-1v12c2.5-.7 5.5-.5 8 1 2.5-1.5 5.5-1.7 8-1V5c-2.5-.7-5.5-.5-8 1Z" />
      <path d="M12 6v12" />
    </>
  ),
  other: (
    <>
      <circle cx="6" cy="6" r="1.5" />
      <circle cx="12" cy="6" r="1.5" />
      <circle cx="18" cy="6" r="1.5" />
      <circle cx="6" cy="12" r="1.5" />
      <circle cx="12" cy="12" r="1.5" />
      <circle cx="18" cy="12" r="1.5" />
      <circle cx="6" cy="18" r="1.5" />
      <circle cx="12" cy="18" r="1.5" />
      <circle cx="18" cy="18" r="1.5" />
    </>
  ),
}

export default function CategoryIcon({ name, size = 18, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {PATHS[name] ?? PATHS.other}
    </svg>
  )
}
