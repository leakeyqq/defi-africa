"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown } from "lucide-react"

interface MarketIndex {
  name: string
  symbol: string
  value: number
  change: number
  changePercent: number
}

export function MarketSummary() {
  // Mock data - in real app this would come from API
  const marketData: MarketIndex[] = [
    {
      name: "S&P 500",
      symbol: "SPX",
      value: 4783.45,
      change: 23.67,
      changePercent: 0.5,
    },
    {
      name: "Dow Jones",
      symbol: "DJI",
      value: 37863.8,
      change: -45.23,
      changePercent: -0.12,
    },
    {
      name: "NASDAQ",
      symbol: "IXIC",
      value: 15045.97,
      change: 78.45,
      changePercent: 0.52,
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Market Summary</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {marketData.map((index) => {
            const isPositive = index.change >= 0

            return (
              <div key={index.symbol} className="p-4 border border-border rounded-lg">
                {/* Mobile Layout */}
                <div className="block sm:hidden space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold">{index.name}</h4>
                    <div className={`flex items-center text-sm ${isPositive ? "text-green-600" : "text-red-600"}`}>
                      {isPositive ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                      {isPositive ? "+" : ""}{index.changePercent.toFixed(2)}%
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-xl font-bold">{index.value.toLocaleString()}</p>
                    <div className={`text-sm font-medium ${isPositive ? "text-green-600" : "text-red-600"}`}>
                      {isPositive ? "+" : ""}{index.change.toFixed(2)}
                    </div>
                  </div>
                </div>
                
                {/* Desktop Layout */}
                <div className="hidden sm:flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold">{index.name}</h4>
                    <p className="text-2xl font-bold">{index.value.toLocaleString()}</p>
                  </div>
                  <div className="text-right">
                    <div className={`flex items-center ${isPositive ? "text-green-600" : "text-red-600"}`}>
                      {isPositive ? <TrendingUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}
                      <span className="font-medium">
                        {isPositive ? "+" : ""}
                        {index.change.toFixed(2)}
                      </span>
                    </div>
                    <div className={`text-sm ${isPositive ? "text-green-600" : "text-red-600"}`}>
                      {isPositive ? "+" : ""}
                      {index.changePercent.toFixed(2)}%
                    </div>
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
