"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowUpRight, ArrowDownLeft, Clock } from "lucide-react"

interface Activity {
  id: string
  type: "buy" | "sell"
  symbol: string
  shares: number
  price: number
  timestamp: string
  status: "completed" | "pending"
}

export function RecentActivity() {
  // Mock data - in real app this would come from API
  const activities: Activity[] = [
    {
      id: "1",
      type: "buy",
      symbol: "AAPL",
      shares: 5,
      price: 173.28,
      timestamp: "2024-01-15T10:30:00Z",
      status: "completed",
    },
    {
      id: "2",
      type: "sell",
      symbol: "MSFT",
      shares: 2,
      price: 380.1,
      timestamp: "2024-01-14T15:45:00Z",
      status: "completed",
    },
    {
      id: "3",
      type: "buy",
      symbol: "TSLA",
      shares: 3,
      price: 239.67,
      timestamp: "2024-01-14T09:15:00Z",
      status: "pending",
    },
    {
      id: "4",
      type: "buy",
      symbol: "GOOGL",
      shares: 4,
      price: 141.71,
      timestamp: "2024-01-13T14:20:00Z",
      status: "completed",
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
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="p-3 border border-border rounded-lg">
              {/* Mobile Layout */}
              <div className="block sm:hidden space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        activity.type === "buy" ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
                      }`}
                    >
                      {activity.type === "buy" ? (
                        <ArrowUpRight className="w-4 h-4" />
                      ) : (
                        <ArrowDownLeft className="w-4 h-4" />
                      )}
                    </div>
                    <div>
                      <span className="font-medium">
                        {activity.type === "buy" ? "Bought" : "Sold"} {activity.symbol}
                      </span>
                    </div>
                  </div>
                  <Badge variant={activity.status === "completed" ? "default" : "secondary"} className="text-xs">
                    {activity.status === "pending" && <Clock className="w-3 h-3 mr-1" />}
                    {activity.status}
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <p className="text-muted-foreground">
                    {activity.shares} @ ${activity.price.toFixed(2)}
                  </p>
                  <div className="text-right">
                    <div className="font-medium">${(activity.shares * activity.price).toFixed(2)}</div>
                    <p className="text-xs text-muted-foreground">{formatDate(activity.timestamp)}</p>
                  </div>
                </div>
              </div>

              {/* Desktop Layout */}
              <div className="hidden sm:flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      activity.type === "buy" ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
                    }`}
                  >
                    {activity.type === "buy" ? (
                      <ArrowUpRight className="w-4 h-4" />
                    ) : (
                      <ArrowDownLeft className="w-4 h-4" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-medium">
                        {activity.type === "buy" ? "Bought" : "Sold"} {activity.symbol}
                      </span>
                      <Badge variant={activity.status === "completed" ? "default" : "secondary"} className="text-xs">
                        {activity.status === "pending" && <Clock className="w-3 h-3 mr-1" />}
                        {activity.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {activity.shares} shares @ ${activity.price.toFixed(2)}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-medium">${(activity.shares * activity.price).toFixed(2)}</div>
                  <p className="text-xs text-muted-foreground">{formatDate(activity.timestamp)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
