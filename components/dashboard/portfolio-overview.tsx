"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, DollarSign, Banknote, Calendar } from "lucide-react"
import { formatCurrencyStyled } from "@/lib/currency"

export function PortfolioOverview() {
  const portfolioData = {
    totalValue: 485750, // KES
    dayChange: 2340,
    dayChangePercent: 0.48,
    totalDividends: 45600, // Annual dividends received
    dividendYield: 9.4, // Average portfolio dividend yield
    cash: 125000, // KES
    nextDividendAmount: 12500,
    nextDividendDate: "15 Dec 2024",
  }

  const isPositiveDay = portfolioData.dayChange >= 0

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Portfolio</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatCurrencyStyled(portfolioData.totalValue)}</div>
          <div className={`flex items-center text-xs ${isPositiveDay ? "text-green-600" : "text-red-600"}`}>
            {isPositiveDay ? <TrendingUp className="mr-1 h-3 w-3" /> : <TrendingDown className="mr-1 h-3 w-3" />}
            {isPositiveDay ? "+" : ""}
            {formatCurrencyStyled(Math.abs(portfolioData.dayChange))} ({isPositiveDay ? "+" : ""}
            {portfolioData.dayChangePercent}%)
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Annual Dividends</CardTitle>
          <Banknote className="h-4 w-4 text-green-600" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-green-600">{formatCurrencyStyled(portfolioData.totalDividends)}</div>
          <div className="text-xs text-green-600">{portfolioData.dividendYield}% average yield</div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Available Cash</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatCurrencyStyled(portfolioData.cash)}</div>
          <p className="text-xs text-muted-foreground">Ready to invest</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Next Dividend</CardTitle>
          <Calendar className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{formatCurrencyStyled(portfolioData.nextDividendAmount)}</div>
          <p className="text-xs text-muted-foreground">{portfolioData.nextDividendDate}</p>
        </CardContent>
      </Card>
    </div>
  )
}
