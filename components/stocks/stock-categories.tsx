"use client"

import type React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Cpu, Zap, Building2, Heart, Car, Gamepad2 } from "lucide-react"

interface Category {
  id: string
  name: string
  description: string
  icon: React.ReactNode
  stockCount: number
  topStocks: string[]
}

export function StockCategories() {
  const categories: Category[] = [
    {
      id: "technology",
      name: "Technology",
      description: "Leading tech companies and innovation",
      icon: <Cpu className="w-5 h-5" />,
      stockCount: 156,
      topStocks: ["AAPL", "MSFT", "GOOGL"],
    },
    {
      id: "energy",
      name: "Energy",
      description: "Oil, gas, and renewable energy",
      icon: <Zap className="w-5 h-5" />,
      stockCount: 89,
      topStocks: ["XOM", "CVX", "COP"],
    },
    {
      id: "finance",
      name: "Financial Services",
      description: "Banks, insurance, and fintech",
      icon: <Building2 className="w-5 h-5" />,
      stockCount: 124,
      topStocks: ["JPM", "BAC", "WFC"],
    },
    {
      id: "healthcare",
      name: "Healthcare",
      description: "Pharmaceuticals and medical devices",
      icon: <Heart className="w-5 h-5" />,
      stockCount: 98,
      topStocks: ["JNJ", "PFE", "UNH"],
    },
    {
      id: "automotive",
      name: "Automotive",
      description: "Car manufacturers and EV companies",
      icon: <Car className="w-5 h-5" />,
      stockCount: 45,
      topStocks: ["TSLA", "F", "GM"],
    },
    {
      id: "entertainment",
      name: "Entertainment",
      description: "Media, gaming, and streaming",
      icon: <Gamepad2 className="w-5 h-5" />,
      stockCount: 67,
      topStocks: ["DIS", "NFLX", "EA"],
    },
  ]

  return (
    <Card className="hidden">
      <CardHeader>
        <CardTitle>Browse by Category</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((category) => (
            <div
              key={category.id}
              className="p-4 border border-border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
            >
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                  {category.icon}
                </div>
                <div>
                  <h4 className="font-semibold">{category.name}</h4>
                  <Badge variant="secondary" className="text-xs">
                    {category.stockCount} stocks
                  </Badge>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-3">{category.description}</p>
              <div className="flex flex-wrap gap-1">
                {category.topStocks.map((stock) => (
                  <Badge key={stock} variant="outline" className="text-xs">
                    {stock}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
