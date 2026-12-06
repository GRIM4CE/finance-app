const MINUS = "−"

/** Formats integer minor units (cents) as currency, with a true minus sign. */
export function formatMoney(minor: number, currency: string): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency })
    .format(minor / 100)
    .replace("-", MINUS)
}

/** As `formatMoney`, with a leading plus on a gain. Zero carries no sign. */
export function formatSignedMoney(minor: number, currency: string): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency, signDisplay: "exceptZero" })
    .format(minor / 100)
    .replace("-", MINUS)
}

/** Formats a fraction (0.185) as a signed percentage to three significant digits (+18.5%). */
export function formatPercent(fraction: number): string {
  return new Intl.NumberFormat("en-US", { style: "percent", maximumSignificantDigits: 3, signDisplay: "exceptZero" })
    .format(fraction)
    .replace("-", MINUS)
}
