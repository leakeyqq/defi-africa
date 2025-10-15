"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Banknote } from "lucide-react"
import { useRouter } from "next/navigation"
import { formatCurrencyStyled } from "@/lib/currency"

interface PopularStock {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  volume: string
  dividendYield: number
}

export function PopularStocks() {
  const router = useRouter()

  const popularStocks: PopularStock[] = [
    {
      symbol: "SCOM",
      name: "Safaricom PLC",
      price: 28.5,
      change: 0.25,
      changePercent: 0.88,
      volume: "2.1M",
      dividendYield: 8.5,
    },
    {
      symbol: "EQTY",
      name: "Equity Group Holdings",
      price: 65.75,
      change: -0.5,
      changePercent: -0.75,
      volume: "850K",
      dividendYield: 12.2,
    },
    {
      symbol: "KCB",
      name: "KCB Group PLC",
      price: 42.25,
      change: 0.75,
      changePercent: 1.81,
      volume: "1.2M",
      dividendYield: 10.8,
    },
    {
      symbol: "EABL",
      name: "East African Breweries",
      price: 185.0,
      change: 2.5,
      changePercent: 1.37,
      volume: "450K",
      dividendYield: 6.8,
    },
    {
      symbol: "COOP",
      name: "Co-operative Bank",
      price: 15.85,
      change: -0.15,
      changePercent: -0.94,
      volume: "980K",
      dividendYield: 11.5,
    },
    {
      symbol: "BAMB",
      name: "Bamburi Cement",
      price: 45.2,
      change: 1.2,
      changePercent: 2.73,
      volume: "320K",
      dividendYield: 9.2,
    },
  ]

  const handleStockClick = (symbol: string) => {
    router.push(`/stocks/${symbol}`)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Top dividend stocks</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {popularStocks.map((stock) => {
            const isPositive = stock.change >= 0

            return (
              <div
                key={stock.symbol}
                onClick={() => handleStockClick(stock.symbol)}
                className="p-4 border border-border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
              >
                {/* Mobile Layout */}
                <div className="block sm:hidden space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                        <span className="text-xs font-bold text-primary-foreground">{stock.symbol.charAt(0)}</span>
                      </div>
                      <div>
                        <span className="font-semibold">{stock.symbol}</span>
                        <p className="text-xs text-muted-foreground truncate max-w-[120px]">{stock.name}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold">{formatCurrencyStyled(stock.price)}</div>
                      <div className={`flex items-center text-xs ${isPositive ? "text-green-600" : "text-red-600"}`}>
                        {isPositive ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                        {isPositive ? "+" : ""}{stock.changePercent.toFixed(2)}%
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-green-600 text-sm font-medium">
                      <Banknote className="w-3 h-3 mr-1" />
                      {stock.dividendYield}% dividend
                    </div>
                    <span className="text-xs text-muted-foreground">Vol: {stock.volume}</span>
                  </div>
                </div>

                {/* Desktop Layout */}
                <div className="hidden sm:block">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                        <span className="text-xs font-bold text-primary-foreground">{stock.symbol.charAt(0)}</span>
                      </div>
                      <span className="font-semibold">{stock.symbol}</span>
                    </div>
                    <div className={`flex items-center text-sm ${isPositive ? "text-green-600" : "text-red-600"}`}>
                      {isPositive ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                      {isPositive ? "+" : ""}
                      {stock.changePercent.toFixed(2)}%
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2 truncate">{stock.name}</p>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold">{formatCurrencyStyled(stock.price)}</span>
                    <span className="text-xs text-muted-foreground">Vol: {stock.volume}</span>
                  </div>
                  <div className="flex items-center text-green-600 text-sm font-medium">
                    <Banknote className="w-3 h-3 mr-1" />
                    {stock.dividendYield}% dividend
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
