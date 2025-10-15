"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface StockInfoProps {
  symbol: string
}

export function StockInfo({ symbol }: StockInfoProps) {
  // Mock data - in real app this would come from API
  const stockInfo = {
    marketCap: "2.7T",
    peRatio: 28.5,
    eps: 6.16,
    dividend: 0.96,
    dividendYield: 0.55,
    beta: 1.29,
    high52Week: 199.62,
    low52Week: 164.08,
    avgVolume: "57.5M",
    sharesOutstanding: "15.4B",
  }

  const infoItems = [
    { label: "Market Cap", value: stockInfo.marketCap },
    { label: "P/E Ratio", value: stockInfo.peRatio.toString() },
    { label: "EPS", value: `$${stockInfo.eps}` },
    { label: "Dividend", value: `$${stockInfo.dividend}` },
    { label: "Dividend Yield", value: `${stockInfo.dividendYield}%` },
    { label: "Beta", value: stockInfo.beta.toString() },
    { label: "52W High", value: `$${stockInfo.high52Week}` },
    { label: "52W Low", value: `$${stockInfo.low52Week}` },
    { label: "Avg Volume", value: stockInfo.avgVolume },
    { label: "Shares Outstanding", value: stockInfo.sharesOutstanding },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Key Statistics</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {infoItems.map((item, index) => (
            <div key={index} className="flex justify-between items-center py-3 border-b border-border last:border-b-0">
              <span className="text-sm text-muted-foreground">{item.label}</span>
              <span className="font-medium text-sm">{item.value}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
