"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DollarSign, TrendingUp } from "lucide-react"

interface BuyStockModalProps {
  isOpen: boolean
  onClose: () => void
  symbol: string
  currentPrice: number
  companyName: string
}

export function BuyStockModal({ isOpen, onClose, symbol, currentPrice, companyName }: BuyStockModalProps) {
  const [orderType, setOrderType] = useState<"market" | "limit">("market")
  const [shares, setShares] = useState("")
  const [dollarAmount, setDollarAmount] = useState("")
  const [limitPrice, setLimitPrice] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)

  // Mock available cash
  const availableCash = 2340.25

  const calculateShares = (amount: string) => {
    const numAmount = Number.parseFloat(amount)
    if (isNaN(numAmount)) return 0
    return Math.floor(numAmount / currentPrice)
  }

  const calculateTotal = (numShares: string) => {
    const shares = Number.parseFloat(numShares)
    if (isNaN(shares)) return 0
    return shares * currentPrice
  }

  const handleBuy = async () => {
    setIsProcessing(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Mock success
    setIsProcessing(false)
    onClose()

    // In real app, would update portfolio and show success message
  }

  const totalCost = shares ? calculateTotal(shares) : dollarAmount ? Number.parseFloat(dollarAmount) : 0
  const estimatedShares = dollarAmount ? calculateShares(dollarAmount) : shares ? Number.parseFloat(shares) : 0

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="w-[95vw] max-w-[425px] max-h-[90vh] overflow-y-auto p-4 sm:p-6">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2 text-lg">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-sm font-bold text-primary-foreground">{symbol.charAt(0)}</span>
            </div>
            <span>Buy {symbol}</span>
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
                <span className="text-xs sm:text-sm text-muted-foreground">Available Cash</span>
                <span className="font-semibold text-green-600 text-sm sm:text-base">${availableCash.toLocaleString()}</span>
              </div>
            </CardContent>
          </Card>

          <Tabs value={orderType} onValueChange={(value) => setOrderType(value as "market" | "limit")}>
            <TabsList className="grid w-full grid-cols-2 h-9">
              <TabsTrigger value="market" className="text-xs sm:text-sm">Market Order</TabsTrigger>
              <TabsTrigger value="limit" className="text-xs sm:text-sm">Limit Order</TabsTrigger>
            </TabsList>

            <TabsContent value="market" className="space-y-3 sm:space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="space-y-2">
                  <Label htmlFor="shares" className="text-sm">Shares</Label>
                  <Input
                    id="shares"
                    type="number"
                    placeholder="0"
                    value={shares}
                    onChange={(e) => {
                      setShares(e.target.value)
                      setDollarAmount("")
                    }}
                    className="h-10"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="amount" className="text-sm">Dollar Amount</Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="amount"
                      type="number"
                      placeholder="0.00"
                      value={dollarAmount}
                      onChange={(e) => {
                        setDollarAmount(e.target.value)
                        setShares("")
                      }}
                      className="pl-10 h-10"
                    />
                  </div>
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
                <Label htmlFor="limit-shares" className="text-sm">Shares</Label>
                <Input
                  id="limit-shares"
                  type="number"
                  placeholder="0"
                  value={shares}
                  onChange={(e) => setShares(e.target.value)}
                  className="h-10"
                />
              </div>
            </TabsContent>
          </Tabs>

          {(shares || dollarAmount) && (
            <Card>
              <CardContent className="p-3 sm:p-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-xs sm:text-sm">Estimated Shares</span>
                    <span className="font-medium text-xs sm:text-sm">{estimatedShares.toFixed(6)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-xs sm:text-sm">Estimated Total</span>
                    <span className="font-medium text-xs sm:text-sm">${totalCost.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t">
                    <span className="text-xs sm:text-sm font-medium">Remaining Cash</span>
                    <span
                      className={`font-medium text-xs sm:text-sm ${availableCash - totalCost >= 0 ? "text-green-600" : "text-red-600"}`}
                    >
                      ${(availableCash - totalCost).toFixed(2)}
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
              onClick={handleBuy}
              disabled={(!shares && !dollarAmount) || totalCost > availableCash || isProcessing}
              className="flex-1 h-9 sm:h-10 text-sm"
            >
              {isProcessing ? (
                <>
                  <div className="w-3 h-3 sm:w-4 sm:h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                  Processing...
                </>
              ) : (
                <>
                  <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
                  Buy {symbol}
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
