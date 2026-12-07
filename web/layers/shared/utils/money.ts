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

/** Formats a fraction (0.287) as a whole-number share of a total (29%). Anything under half a percent reads "<1%". */
export function formatShare(fraction: number): string {
  if (fraction > 0 && fraction < 0.005) return "<1%"
  return new Intl.NumberFormat("en-US", { style: "percent", maximumFractionDigits: 0 }).format(fraction)
}
