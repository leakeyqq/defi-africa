"use client"

import { useParams } from "next/navigation"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { StockHeader } from "@/components/stocks/stock-header"
import { StockChart } from "@/components/stocks/stock-chart"
import { StockInfo } from "@/components/stocks/stock-info"
import { StockNews } from "@/components/stocks/stock-news"
import { DividendHistoryChart } from "@/components/stocks/dividend-history-chart"

export default function StockDetailPage() {
  const params = useParams()
  const symbol = params.symbol as string

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-6 space-y-6">
        <StockHeader symbol={symbol} />

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2 space-y-6">
            <StockChart symbol={symbol} />
            <DividendHistoryChart symbol={symbol} />
            <StockNews symbol={symbol} />
          </div>
          <div>
            <StockInfo symbol={symbol} />
          </div>
        </div>
      </main>
    </div>
  )
}
