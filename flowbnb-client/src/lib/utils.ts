import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

// ─── shadcn/ui cn() helper ────────────────────────────────────────────────────
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// ─── Currency formatting ──────────────────────────────────────────────────────
/**
 * Format cents to a readable price string
 * e.g. 35000 → "$350"
 */
export function formatPrice(cents: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(cents / 100)
}

/**
 * Format price per night
 * e.g. 35000 → "$350 / night"
 */
export function formatPricePerNight(cents: number): string {
  return `${formatPrice(cents)} / night`
}

// ─── Date helpers ─────────────────────────────────────────────────────────────
/**
 * Format a date range for display
 * e.g. "Dec 20 – Jan 3"
 */
export function formatDateRange(checkIn: Date, checkOut: Date): string {
  const sameYear = checkIn.getFullYear() === checkOut.getFullYear()
  const opts: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' }

  if (!sameYear) {
    return `${checkIn.toLocaleDateString('en-US', { ...opts, year: 'numeric' })} – ${checkOut.toLocaleDateString('en-US', { ...opts, year: 'numeric' })}`
  }

  return `${checkIn.toLocaleDateString('en-US', opts)} – ${checkOut.toLocaleDateString('en-US', opts)}`
}

/**
 * Number of nights between two dates
 */
export function calcNights(checkIn: Date, checkOut: Date): number {
  const ms = checkOut.getTime() - checkIn.getTime()
  return Math.round(ms / (1000 * 60 * 60 * 24))
}

/**
 * Format a date to YYYY-MM-DD (used for API calls)
 */
export function toISODate(date: Date): string {
  return date.toISOString().split('T')[0]
}

// ─── String helpers ───────────────────────────────────────────────────────────
/**
 * Truncate long strings with ellipsis
 */
export function truncate(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str
  return str.slice(0, maxLength).trimEnd() + '…'
}

/**
 * Capitalize first letter of each word
 */
export function titleCase(str: string): string {
  return str.replace(/\b\w/g, (char) => char.toUpperCase())
}

/**
 * Convert snake_case or kebab-case to readable label
 * e.g. "amazing_views" → "Amazing Views"
 */
export function toLabel(str: string): string {
  return titleCase(str.replace(/[_-]/g, ' '))
}

// ─── Number helpers ───────────────────────────────────────────────────────────
/**
 * Calculate service fee (12%)
 */
export function calcServiceFee(subtotalCents: number): number {
  return Math.round(subtotalCents * 0.12)
}

/**
 * Format a rating number to 1 decimal place
 * e.g. 4.666 → "4.7"
 */
export function formatRating(rating: number): string {
  return rating.toFixed(1)
}

/**
 * Clamp a value between min and max
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}

// ─── URL / slug helpers ───────────────────────────────────────────────────────
/**
 * Build query string from an object, skipping undefined/null values
 */
export function buildQueryString(params: Record<string, unknown>): string {
  const searchParams = new URLSearchParams()
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.set(key, String(value))
    }
  }
  const qs = searchParams.toString()
  return qs ? `?${qs}` : ''
}