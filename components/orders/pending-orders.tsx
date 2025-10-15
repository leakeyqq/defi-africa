"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { X, Clock } from "lucide-react"

interface PendingOrder {
  id: string
  symbol: string
  type: "buy" | "sell"
  orderType: "market" | "limit"
  shares: number
  price?: number
  status: "pending" | "partial"
  createdAt: string
}

export function PendingOrders() {
  // Mock data - in real app this would come from API
  const pendingOrders: PendingOrder[] = [
    {
      id: "1",
      symbol: "TSLA",
      type: "buy",
      orderType: "limit",
      shares: 3,
      price: 239.67,
      status: "pending",
      createdAt: "2024-01-15T09:15:00Z",
    },
    {
      id: "2",
      symbol: "AAPL",
      type: "sell",
      orderType: "limit",
      shares: 5,
      price: 180.0,
      status: "pending",
      createdAt: "2024-01-14T14:30:00Z",
    },
  ]

  const handleCancelOrder = (orderId: string) => {
    // In real app, would call API to cancel order
    console.log("Canceling order:", orderId)
  }

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp)
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  if (pendingOrders.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Pending Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <Clock className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No pending orders</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Pending Orders</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {pendingOrders.map((order) => (
            <div key={order.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-sm font-bold text-primary-foreground">{order.symbol.charAt(0)}</span>
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold">
                      {order.type === "buy" ? "Buy" : "Sell"} {order.symbol}
                    </span>
                    <Badge variant={order.type === "buy" ? "default" : "destructive"} className="text-xs">
                      {order.type.toUpperCase()}
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      {order.orderType.toUpperCase()}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {order.shares} shares {order.price && `@ $${order.price.toFixed(2)}`}
                  </p>
                  <p className="text-xs text-muted-foreground">{formatDate(order.createdAt)}</p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Badge variant={order.status === "pending" ? "secondary" : "default"} className="text-xs">
                  <Clock className="w-3 h-3 mr-1" />
                  {order.status}
                </Badge>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleCancelOrder(order.id)}
                  className="text-destructive hover:text-destructive"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
