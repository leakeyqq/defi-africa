"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Search, TrendingUp, TrendingDown } from "lucide-react"
import { useRouter } from "next/navigation"

interface SearchResult {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  marketCap: string
}

export function StockSearch() {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<SearchResult[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const router = useRouter()

  // Mock search function - in real app this would call an API
  const handleSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([])
      return
    }

    setIsSearching(true)

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    // Mock search results
    const mockResults: SearchResult[] = [
      {
        symbol: "AAPL",
        name: "Apple Inc.",
        price: 175.43,
        change: 2.15,
        changePercent: 1.24,
        marketCap: "2.7T",
      },
      {
        symbol: "MSFT",
        name: "Microsoft Corporation",
        price: 378.85,
        change: -1.25,
        changePercent: -0.33,
        marketCap: "2.8T",
      },
      {
        symbol: "GOOGL",
        name: "Alphabet Inc.",
        price: 142.56,
        change: 0.85,
        changePercent: 0.6,
        marketCap: "1.8T",
      },
    ].filter(
      (stock) =>
        stock.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
        stock.name.toLowerCase().includes(searchQuery.toLowerCase()),
    )

    setResults(mockResults)
    setIsSearching(false)
  }

  const handleInputChange = (value: string) => {
    setQuery(value)
    handleSearch(value)
  }

  const handleStockClick = (symbol: string) => {
    router.push(`/stocks/${symbol}`)
  }

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search stocks by symbol or company name..."
          value={query}
          onChange={(e) => handleInputChange(e.target.value)}
          className="pl-10"
        />
      </div>

      {isSearching && (
        <div className="flex items-center justify-center py-8">
          <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}

      {results.length > 0 && (
        <Card>
          <CardContent className="p-0">
            <div className="divide-y divide-border">
              {results.map((stock) => {
                const isPositive = stock.change >= 0

                return (
                  <div
                    key={stock.symbol}
                    onClick={() => handleStockClick(stock.symbol)}
                    className="flex items-center justify-between p-4 hover:bg-muted/50 cursor-pointer transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                        <span className="text-sm font-bold text-primary-foreground">{stock.symbol.charAt(0)}</span>
                      </div>
                      <div>
                        <h4 className="font-semibold">{stock.symbol}</h4>
                        <p className="text-sm text-muted-foreground">{stock.name}</p>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="font-semibold">${stock.price.toFixed(2)}</div>
                      <div className="text-sm text-muted-foreground">Cap: {stock.marketCap}</div>
                    </div>

                    <div className="text-right min-w-[80px]">
                      <div
                        className={`flex items-center justify-end text-sm ${
                          isPositive ? "text-green-600" : "text-red-600"
                        }`}
                      >
                        {isPositive ? (
                          <TrendingUp className="w-3 h-3 mr-1" />
                        ) : (
                          <TrendingDown className="w-3 h-3 mr-1" />
                        )}
                        {isPositive ? "+" : ""}${Math.abs(stock.change).toFixed(2)}
                      </div>
                      <div className={`text-xs ${isPositive ? "text-green-600" : "text-red-600"}`}>
                        {isPositive ? "+" : ""}
                        {stock.changePercent.toFixed(2)}%
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
