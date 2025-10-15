"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, XCircle } from "lucide-react"

interface HistoricalOrder {
  id: string
  symbol: string
  type: "buy" | "sell"
  shares: number
  price: number
  total: number
  status: "completed" | "cancelled"
  executedAt: string
}

export function OrderHistory() {
  // Mock data - in real app this would come from API
  const orderHistory: HistoricalOrder[] = [
    {
      id: "1",
      symbol: "AAPL",
      type: "buy",
      shares: 5,
      price: 173.28,
      total: 866.4,
      status: "completed",
      executedAt: "2024-01-15T10:30:00Z",
    },
    {
      id: "2",
      symbol: "MSFT",
      type: "sell",
      shares: 2,
      price: 380.1,
      total: 760.2,
      status: "completed",
      executedAt: "2024-01-14T15:45:00Z",
    },
    {
      id: "3",
      symbol: "GOOGL",
      type: "buy",
      shares: 4,
      price: 141.71,
      total: 566.84,
      status: "completed",
      executedAt: "2024-01-13T14:20:00Z",
    },
    {
      id: "4",
      symbol: "NVDA",
      type: "buy",
      shares: 1,
      price: 850.0,
      total: 850.0,
      status: "cancelled",
      executedAt: "2024-01-12T11:15:00Z",
    },
  ]

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp)
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Order History</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {orderHistory.map((order) => (
            <div key={order.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-sm font-bold text-primary-foreground">{order.symbol.charAt(0)}</span>
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold">
                      {order.type === "buy" ? "Bought" : "Sold"} {order.symbol}
                    </span>
                    <Badge variant={order.type === "buy" ? "default" : "destructive"} className="text-xs">
                      {order.type.toUpperCase()}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {order.shares} shares @ ${order.price.toFixed(2)}
                  </p>
                  <p className="text-xs text-muted-foreground">{formatDate(order.executedAt)}</p>
                </div>
              </div>

              <div className="text-right">
                <div className="flex items-center space-x-2 mb-1">
                  {order.status === "completed" ? (
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  ) : (
                    <XCircle className="w-4 h-4 text-red-600" />
                  )}
                  <Badge variant={order.status === "completed" ? "default" : "secondary"} className="text-xs">
                    {order.status}
                  </Badge>
                </div>
                <div className="font-semibold">${order.total.toFixed(2)}</div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
