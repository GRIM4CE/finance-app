/** Formats integer minor units (cents) as currency, with a true minus sign. */
export function formatMoney(minor: number, currency: string): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency })
    .format(minor / 100)
    .replace("-", "−")
}
