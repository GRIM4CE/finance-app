const MINUS = "−"

export function formatMoney(minor: number, currency: string): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency })
    .format(minor / 100)
    .replace("-", MINUS)
}

export function formatSignedMoney(minor: number, currency: string): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency, signDisplay: "exceptZero" })
    .format(minor / 100)
    .replace("-", MINUS)
}

export function formatPercent(fraction: number): string {
  return new Intl.NumberFormat("en-US", { style: "percent", maximumSignificantDigits: 3, signDisplay: "exceptZero" })
    .format(fraction)
    .replace("-", MINUS)
}

export function formatShare(fraction: number): string {
  if (fraction > 0 && fraction < 0.005) return "<1%"
  return new Intl.NumberFormat("en-US", { style: "percent", maximumFractionDigits: 0 }).format(fraction)
}
