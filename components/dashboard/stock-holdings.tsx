"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { TrendingUp, TrendingDown, Plus, Banknote } from "lucide-react"
import { useRouter } from "next/navigation"
import { BuyStockModal } from "@/components/trading/buy-stock-modal"
import { SellStockModal } from "@/components/trading/sell-stock-modal"

interface Holding {
  symbol: string
  name: string
  shares: number
  currentPrice: number
  dayChange: number
  dayChangePercent: number
  totalValue: number
  totalGain: number
  totalGainPercent: number
  avgCost: number
  dividendYield: number
  lastDividend: number
  nextDividendDate: string
}

export function StockHoldings() {
  const router = useRouter()
  const [showBuyModal, setShowBuyModal] = useState(false)
  const [showSellModal, setShowSellModal] = useState(false)
  const [selectedStock, setSelectedStock] = useState<Holding | null>(null)

  const holdings: Holding[] = [
    {
      symbol: "SCOM",
      name: "Safaricom PLC",
      shares: 500,
      currentPrice: 28.5,
      dayChange: 0.25,
      dayChangePercent: 0.88,
      totalValue: 14250,
      totalGain: 2250,
      totalGainPercent: 18.75,
      avgCost: 24.0,
      dividendYield: 8.5,
      lastDividend: 1.4,
      nextDividendDate: "Mar 2025",
    },
    {
      symbol: "EQTY",
      name: "Equity Group Holdings",
      shares: 200,
      currentPrice: 65.75,
      dayChange: -0.5,
      dayChangePercent: -0.75,
      totalValue: 13150,
      totalGain: 1150,
      totalGainPercent: 9.58,
      avgCost: 60.0,
      dividendYield: 12.2,
      lastDividend: 8.0,
      nextDividendDate: "Apr 2025",
    },
    {
      symbol: "KCB",
      name: "KCB Group PLC",
      shares: 300,
      currentPrice: 42.25,
      dayChange: 0.75,
      dayChangePercent: 1.81,
      totalValue: 12675,
      totalGain: 675,
      totalGainPercent: 5.62,
      avgCost: 40.0,
      dividendYield: 10.8,
      lastDividend: 4.5,
      nextDividendDate: "May 2025",
    },
    {
      symbol: "EABL",
      name: "East African Breweries",
      shares: 150,
      currentPrice: 185.0,
      dayChange: 2.5,
      dayChangePercent: 1.37,
      totalValue: 27750,
      totalGain: 3750,
      totalGainPercent: 15.63,
      avgCost: 160.0,
      dividendYield: 6.8,
      lastDividend: 12.5,
      nextDividendDate: "Jun 2025",
    },
  ]

  const handleBuyStock = (holding: Holding) => {
    setSelectedStock(holding)
    setShowBuyModal(true)
  }

  const handleSellStock = (holding: Holding) => {
    setSelectedStock(holding)
    setShowSellModal(true)
  }

  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Your Holdings</CardTitle>
          <Button size="sm" onClick={() => router.push("/stocks")}>
            <Plus className="w-4 h-4 mr-2" />
            Buy Stock
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {holdings.map((holding) => {
              const isDayPositive = holding.dayChange >= 0
              const isTotalPositive = holding.totalGain >= 0

              return (
                <div
                  key={holding.symbol}
                  className="p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  {/* Mobile Layout */}
                  <div className="block md:hidden space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                          <span className="text-sm font-bold text-primary-foreground">{holding.symbol.charAt(0)}</span>
                        </div>
                        <div>
                          <h4 className="font-semibold">{holding.symbol}</h4>
                          <p className="text-sm text-muted-foreground truncate max-w-[150px]">{holding.name}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold">KES {holding.totalValue.toLocaleString()}</div>
                        <div className="text-xs text-muted-foreground">
                          {holding.shares} @ KES {holding.currentPrice}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-4">
                        <div className={`flex items-center ${isDayPositive ? "text-green-600" : "text-red-600"}`}>
                          {isDayPositive ? (
                            <TrendingUp className="w-3 h-3 mr-1" />
                          ) : (
                            <TrendingDown className="w-3 h-3 mr-1" />
                          )}
                          {isDayPositive ? "+" : ""}KES {Math.abs(holding.dayChange).toFixed(2)}
                        </div>
                        <div className={`${isTotalPositive ? "text-green-600" : "text-red-600"}`}>
                          Total: {isTotalPositive ? "+" : ""}KES {Math.abs(holding.totalGain).toFixed(2)}
                        </div>
                      </div>
                      <div className="flex items-center text-xs text-green-600">
                        <Banknote className="w-3 h-3 mr-1" />
                        {holding.dividendYield}%
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline" className="flex-1" onClick={() => handleBuyStock(holding)}>
                        Buy
                      </Button>
                      <Button size="sm" variant="destructive" className="flex-1" onClick={() => handleSellStock(holding)}>
                        Sell
                      </Button>
                    </div>
                  </div>

                  {/* Desktop Layout */}
                  <div className="hidden md:flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                          <span className="text-sm font-bold text-primary-foreground">{holding.symbol.charAt(0)}</span>
                        </div>
                        <div>
                          <h4 className="font-semibold">{holding.symbol}</h4>
                          <p className="text-sm text-muted-foreground">{holding.name}</p>
                          <div className="flex items-center text-xs text-green-600 mt-1">
                            <Banknote className="w-3 h-3 mr-1" />
                            {holding.dividendYield}% yield
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="font-semibold">KES {holding.totalValue.toLocaleString()}</div>
                      <div className="text-sm text-muted-foreground">
                        {holding.shares} shares @ KES {holding.currentPrice}
                      </div>
                      <div className="text-xs text-green-600">Next div: {holding.nextDividendDate}</div>
                    </div>

                    <div className="text-right min-w-[100px]">
                      <div
                        className={`flex items-center justify-end text-sm ${isDayPositive ? "text-green-600" : "text-red-600"}`}
                      >
                        {isDayPositive ? (
                          <TrendingUp className="w-3 h-3 mr-1" />
                        ) : (
                          <TrendingDown className="w-3 h-3 mr-1" />
                        )}
                        {isDayPositive ? "+" : ""}KES {Math.abs(holding.dayChange).toFixed(2)}
                      </div>
                      <div className={`text-xs ${isDayPositive ? "text-green-600" : "text-red-600"}`}>
                        {isDayPositive ? "+" : ""}
                        {holding.dayChangePercent.toFixed(2)}%
                      </div>
                    </div>

                    <div className="text-right min-w-[100px]">
                      <div className={`text-sm font-medium ${isTotalPositive ? "text-green-600" : "text-red-600"}`}>
                        {isTotalPositive ? "+" : ""}KES {Math.abs(holding.totalGain).toFixed(2)}
                      </div>
                      <div className={`text-xs ${isTotalPositive ? "text-green-600" : "text-red-600"}`}>
                        {isTotalPositive ? "+" : ""}
                        {holding.totalGainPercent.toFixed(2)}%
                      </div>
                    </div>

                    <div className="flex space-x-2 ml-4">
                      <Button size="sm" variant="outline" onClick={() => handleBuyStock(holding)}>
                        Buy
                      </Button>
                      <Button size="sm" variant="destructive" onClick={() => handleSellStock(holding)}>
                        Sell
                      </Button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {selectedStock && (
        <>
          <BuyStockModal
            isOpen={showBuyModal}
            onClose={() => {
              setShowBuyModal(false)
              setSelectedStock(null)
            }}
            symbol={selectedStock.symbol}
            currentPrice={selectedStock.currentPrice}
            companyName={selectedStock.name}
          />
          <SellStockModal
            isOpen={showSellModal}
            onClose={() => {
              setShowSellModal(false)
              setSelectedStock(null)
            }}
            symbol={selectedStock.symbol}
            currentPrice={selectedStock.currentPrice}
            companyName={selectedStock.name}
            ownedShares={selectedStock.shares}
            avgCost={selectedStock.avgCost}
          />
        </>
      )}
    </>
  )
}
