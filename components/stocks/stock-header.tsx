"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, ArrowLeft, Heart } from "lucide-react"
import { useRouter } from "next/navigation"
import { BuyStockModal } from "@/components/trading/buy-stock-modal"

interface StockHeaderProps {
  symbol: string
}

export function StockHeader({ symbol }: StockHeaderProps) {
  const router = useRouter()
  const [showBuyModal, setShowBuyModal] = useState(false)

  // Mock data - in real app this would come from API
  const stockData = {
    symbol: symbol.toUpperCase(),
    name: "Apple Inc.",
    price: 175.43,
    change: 2.15,
    changePercent: 1.24,
    marketCap: "2.7T",
    volume: "45.2M",
    pe: 28.5,
  }

  const isPositive = stockData.change >= 0

  return (
    <>
      <div className="space-y-4">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" size="sm" onClick={() => router.back()}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        </div>

        <div className="flex flex-col space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-primary/10 rounded-xl flex items-center justify-center">
                <span className="text-lg sm:text-xl font-bold text-primary">{stockData.symbol.charAt(0)}</span>
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-heading font-bold">{stockData.symbol}</h1>
                <p className="text-sm sm:text-lg text-muted-foreground truncate max-w-[200px] sm:max-w-none">{stockData.name}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <Button variant="outline" size="sm" className="flex-1 sm:flex-none">
              <Heart className="w-4 h-4 mr-2" />
              Watchlist
            </Button>
            <Button size="sm" className="flex-1 sm:flex-none" onClick={() => setShowBuyModal(true)}>
              Buy Stock
            </Button>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <span className="text-2xl sm:text-3xl font-bold">${stockData.price.toFixed(2)}</span>
            <div className={`flex items-center ${isPositive ? "text-green-600" : "text-red-600"}`}>
              {isPositive ? <TrendingUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}
              <span className="font-medium text-sm sm:text-base">
                {isPositive ? "+" : ""}${Math.abs(stockData.change).toFixed(2)} ({isPositive ? "+" : ""}
                {stockData.changePercent.toFixed(2)}%)
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary" className="text-xs">Cap: {stockData.marketCap}</Badge>
            <Badge variant="secondary" className="text-xs">Vol: {stockData.volume}</Badge>
            <Badge variant="secondary" className="text-xs">P/E: {stockData.pe}</Badge>
          </div>
        </div>
      </div>

      <BuyStockModal
        isOpen={showBuyModal}
        onClose={() => setShowBuyModal(false)}
        symbol={stockData.symbol}
        currentPrice={stockData.price}
        companyName={stockData.name}
      />
    </>
  )
}
