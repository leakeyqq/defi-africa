"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState } from "react"

interface StockChartProps {
  symbol: string
}

export function StockChart({ symbol }: StockChartProps) {
  const [timeframe, setTimeframe] = useState("1D")

  const timeframes = ["1D", "1W", "1M", "3M", "1Y", "5Y"]

  return (
    <Card>
      <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
        <CardTitle>Price Chart</CardTitle>
        <div className="flex space-x-1 overflow-x-auto pb-2 sm:pb-0">
          <div className="flex space-x-1 min-w-max">
            {timeframes.map((tf) => (
              <Button
                key={tf}
                variant={timeframe === tf ? "default" : "ghost"}
                size="sm"
                onClick={() => setTimeframe(tf)}
                className="flex-shrink-0"
              >
                {tf}
              </Button>
            ))}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-48 sm:h-64 lg:h-80 bg-muted/20 rounded-lg flex items-center justify-center">
          <div className="text-center px-4">
            <p className="text-muted-foreground mb-2 text-sm sm:text-base">Stock Chart for {symbol}</p>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Chart data would be displayed here using a charting library like Recharts
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
