import type React from "react"

const EXCHANGE_RATE = 130 // 1 USD = 130 KES

export function formatCurrencyStyled(kesAmount: number): React.JSX.Element {
  const usdAmount = kesAmount / EXCHANGE_RATE

  return (
    <span className="space-x-2">
      <span className="font-bold">${usdAmount.toFixed(2)}</span>
      <span className="text-muted-foreground text-sm">(KES {kesAmount.toFixed(2)})</span>
    </span>
  )
}

export function formatCurrency(kesAmount: number): string {
  const usdAmount = kesAmount / EXCHANGE_RATE
  return `$${usdAmount.toFixed(2)} (KES ${kesAmount.toFixed(2)})`
}
