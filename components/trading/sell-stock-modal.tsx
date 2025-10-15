"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DollarSign, TrendingDown } from "lucide-react"

interface SellStockModalProps {
  isOpen: boolean
  onClose: () => void
  symbol: string
  currentPrice: number
  companyName: string
  ownedShares: number
  avgCost: number
}

export function SellStockModal({
  isOpen,
  onClose,
  symbol,
  currentPrice,
  companyName,
  ownedShares,
  avgCost,
}: SellStockModalProps) {
  const [orderType, setOrderType] = useState<"market" | "limit">("market")
  const [shares, setShares] = useState("")
  const [limitPrice, setLimitPrice] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)

  const handleSell = async () => {
    setIsProcessing(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Mock success
    setIsProcessing(false)
    onClose()

    // In real app, would update portfolio and show success message
  }

  const sharesToSell = Number.parseFloat(shares) || 0
  const estimatedProceeds = sharesToSell * currentPrice
  const gainLoss = sharesToSell * (currentPrice - avgCost)
  const isGain = gainLoss >= 0

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="w-[95vw] max-w-[425px] max-h-[90vh] overflow-y-auto p-4 sm:p-6">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2 text-lg">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-sm font-bold text-primary-foreground">{symbol.charAt(0)}</span>
            </div>
            <span>Sell {symbol}</span>
          </DialogTitle>
          <DialogDescription className="text-sm">{companyName}</DialogDescription>
        </DialogHeader>

        <div className="space-y-3 sm:space-y-4">
          <Card>
            <CardContent className="p-3 sm:p-4">
              <div className="flex justify-between items-center">
                <span className="text-xs sm:text-sm text-muted-foreground">Current Price</span>
                <span className="font-semibold text-sm sm:text-base">${currentPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center mt-2">
                <span className="text-xs sm:text-sm text-muted-foreground">Shares Owned</span>
                <span className="font-semibold text-sm sm:text-base">{ownedShares}</span>
              </div>
              <div className="flex justify-between items-center mt-2">
                <span className="text-xs sm:text-sm text-muted-foreground">Avg Cost</span>
                <span className="font-semibold text-sm sm:text-base">${avgCost.toFixed(2)}</span>
              </div>
            </CardContent>
          </Card>

          <Tabs value={orderType} onValueChange={(value) => setOrderType(value as "market" | "limit")}>
            <TabsList className="grid w-full grid-cols-2 h-9">
              <TabsTrigger value="market" className="text-xs sm:text-sm">Market Order</TabsTrigger>
              <TabsTrigger value="limit" className="text-xs sm:text-sm">Limit Order</TabsTrigger>
            </TabsList>

            <TabsContent value="market" className="space-y-3 sm:space-y-4">
              <div className="space-y-2">
                <Label htmlFor="shares" className="text-sm">Shares to Sell</Label>
                <Input
                  id="shares"
                  type="number"
                  placeholder="0"
                  max={ownedShares}
                  value={shares}
                  onChange={(e) => setShares(e.target.value)}
                  className="h-10"
                />
                <div className="flex justify-between text-xs sm:text-sm">
                  <button
                    type="button"
                    onClick={() => setShares((ownedShares * 0.25).toString())}
                    className="text-primary hover:underline"
                  >
                    25%
                  </button>
                  <button
                    type="button"
                    onClick={() => setShares((ownedShares * 0.5).toString())}
                    className="text-primary hover:underline"
                  >
                    50%
                  </button>
                  <button
                    type="button"
                    onClick={() => setShares((ownedShares * 0.75).toString())}
                    className="text-primary hover:underline"
                  >
                    75%
                  </button>
                  <button
                    type="button"
                    onClick={() => setShares(ownedShares.toString())}
                    className="text-primary hover:underline"
                  >
                    All
                  </button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="limit" className="space-y-3 sm:space-y-4">
              <div className="space-y-2">
                <Label htmlFor="limit-price" className="text-sm">Limit Price</Label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="limit-price"
                    type="number"
                    placeholder={currentPrice.toFixed(2)}
                    value={limitPrice}
                    onChange={(e) => setLimitPrice(e.target.value)}
                    className="pl-10 h-10"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="limit-shares" className="text-sm">Shares to Sell</Label>
                <Input
                  id="limit-shares"
                  type="number"
                  placeholder="0"
                  max={ownedShares}
                  value={shares}
                  onChange={(e) => setShares(e.target.value)}
                  className="h-10"
                />
              </div>
            </TabsContent>
          </Tabs>

          {shares && (
            <Card>
              <CardContent className="p-3 sm:p-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-xs sm:text-sm">Estimated Proceeds</span>
                    <span className="font-medium text-xs sm:text-sm">${estimatedProceeds.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs sm:text-sm">Estimated Gain/Loss</span>
                    <span className={`font-medium text-xs sm:text-sm ${isGain ? "text-green-600" : "text-red-600"}`}>
                      {isGain ? "+" : ""}${gainLoss.toFixed(2)}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="flex flex-col sm:flex-row gap-2">
            <Button variant="outline" onClick={onClose} className="flex-1 bg-transparent h-9 sm:h-10 text-sm">
              Cancel
            </Button>
            <Button
              onClick={handleSell}
              disabled={!shares || sharesToSell > ownedShares || isProcessing}
              className="flex-1 h-9 sm:h-10 text-sm"
              variant="destructive"
            >
              {isProcessing ? (
                <>
                  <div className="w-3 h-3 sm:w-4 sm:h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                  Processing...
                </>
              ) : (
                <>
                  <TrendingDown className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
                  Sell {symbol}
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
