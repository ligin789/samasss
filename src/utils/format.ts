import type { CartItem, Currency } from '../types';

const SYMBOLS: Record<Currency, string> = { USD: '$', GBP: '£' };

/** "$12", "$36.80", "£95": whole amounts without decimals, others with two. */
export function formatPrice(
  amount: number,
  currency: Currency = 'USD',
): string {
  const symbol = SYMBOLS[currency];
  return Number.isInteger(amount)
    ? `${symbol}${amount}`
    : `${symbol}${amount.toFixed(2)}`;
}

/** Sums cart lines per currency, so pounds are never added to dollars. */
export function totalsByCurrency(items: CartItem[]) {
  const totals: Partial<Record<Currency, number>> = {};
  for (const item of items) {
    const currency = item.currency ?? 'USD';
    totals[currency] = (totals[currency] ?? 0) + item.unitTotal * item.quantity;
  }
  return totals;
}

/** "$147.20", "$147.20 + £95", or "$0" for an empty list. */
export function formatTotals(items: CartItem[]): string {
  const totals = totalsByCurrency(items);
  const parts = (Object.keys(totals) as Currency[]).map(currency =>
    formatPrice(totals[currency] ?? 0, currency),
  );
  return parts.length ? parts.join(' + ') : formatPrice(0);
}
