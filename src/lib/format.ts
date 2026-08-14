/**
 * Central place for currency formatting.
 * Change this once and every price on the site updates.
 */
export function formatPrice(amount: number): string {
  return `${amount.toLocaleString("en-EG")} EGP`;
}
