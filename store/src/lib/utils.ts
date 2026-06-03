import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * BRL -> EUR display conversion rate.
 *
 * Product data comes from Yampi priced in Brazilian Real, but the Portugal
 * store displays everything in euros. We convert at display time and keep the
 * underlying numbers in BRL (the Yampi checkout still settles in BRL).
 *
 * To retune the exchange rate, change this single constant.
 * Current: 1 R$ = 1/6 € (~0,167), i.e. divide BRL by 6.
 */
export const BRL_TO_EUR = 1 / 6

/**
 * Convert a BRL amount to EUR and format it as European-Portuguese currency.
 * e.g. 147 -> "24,50 €"
 */
export function formatEUR(valueBRL: number): string {
  return new Intl.NumberFormat('pt-PT', {
    style: 'currency',
    currency: 'EUR',
  }).format(valueBRL * BRL_TO_EUR)
}
