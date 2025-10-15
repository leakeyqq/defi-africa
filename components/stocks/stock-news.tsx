"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock } from "lucide-react"

interface StockNewsProps {
  symbol: string
}

interface NewsItem {
  id: string
  title: string
  summary: string
  source: string
  publishedAt: string
  sentiment: "positive" | "negative" | "neutral"
}

export function StockNews({ symbol }: StockNewsProps) {
  // Mock data - in real app this would come from API
  const news: NewsItem[] = [
    {
      id: "1",
      title: "Apple Reports Strong Q4 Earnings, Beats Expectations",
      summary:
        "Apple Inc. reported quarterly earnings that exceeded analyst expectations, driven by strong iPhone sales and services revenue growth.",
      source: "Financial Times",
      publishedAt: "2024-01-15T10:30:00Z",
      sentiment: "positive",
    },
    {
      id: "2",
      title: "New iPhone Features Drive Consumer Interest",
      summary:
        "The latest iPhone models are seeing strong consumer adoption, particularly in international markets, boosting Apple's market position.",
      source: "Reuters",
      publishedAt: "2024-01-14T15:45:00Z",
      sentiment: "positive",
    },
    {
      id: "3",
      title: "Supply Chain Concerns Impact Tech Sector",
      summary:
        "Ongoing supply chain challenges continue to affect major tech companies, including Apple, with potential impacts on production schedules.",
      source: "Bloomberg",
      publishedAt: "2024-01-13T09:15:00Z",
      sentiment: "negative",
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

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case "positive":
        return "bg-green-100 text-green-800"
      case "negative":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Latest News</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {news.map((item) => (
            <div key={item.id} className="p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors">
              {/* Mobile Layout */}
              <div className="block sm:hidden space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-semibold text-sm leading-tight flex-1">{item.title}</h4>
                  <Badge className={`text-xs flex-shrink-0 ${getSentimentColor(item.sentiment)}`}>{item.sentiment}</Badge>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.summary}</p>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="font-medium truncate flex-1 mr-2">{item.source}</span>
                  <div className="flex items-center flex-shrink-0">
                    <Clock className="w-3 h-3 mr-1" />
                    {formatDate(item.publishedAt)}
                  </div>
                </div>
              </div>

              {/* Desktop Layout */}
              <div className="hidden sm:block">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-semibold text-sm leading-tight flex-1 mr-2">{item.title}</h4>
                  <Badge className={`text-xs ${getSentimentColor(item.sentiment)}`}>{item.sentiment}</Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-3 leading-relaxed">{item.summary}</p>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="font-medium">{item.source}</span>
                  <div className="flex items-center">
                    <Clock className="w-3 h-3 mr-1" />
                    {formatDate(item.publishedAt)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
