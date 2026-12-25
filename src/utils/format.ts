import { CountryInfo } from '../types/store'

const priceFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

export function formatPrice(amount: number): string {
  return priceFormatter.format(amount)
}

export function formatLocalPrice(
  amountUsd: number,
  country?: CountryInfo | null,
): string | null {
  if (!country || country.currencyCode === 'USD') return null
  const converted = Math.round(amountUsd * country.rateFromUsd)
  return `${country.currencySymbol}${converted.toLocaleString('en-US')}`
}

export function formatDualPrice(
  amountUsd: number,
  country?: CountryInfo | null,
): { usd: string; local: string | null } {
  return {
    usd: formatPrice(amountUsd),
    local: formatLocalPrice(amountUsd, country),
  }
}

export function generateOrderId(): string {
  const num = Math.floor(1000 + Math.random() * 9000)
  return `JC-${num}`
}

export function generateOtpCode(): string {
  return String(Math.floor(100000 + Math.random() * 900000))
}

export function parseSpecsInput(raw: string): string[] {
  return raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 4)
}
