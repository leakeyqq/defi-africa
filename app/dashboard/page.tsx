"use client"

import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { PortfolioOverview } from "@/components/dashboard/portfolio-overview"
import { StockHoldings } from "@/components/dashboard/stock-holdings"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { MarketSummary } from "@/components/dashboard/market-summary"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Portfolio Overview */}
        <PortfolioOverview />

        {/* Market Summary */}
        <MarketSummary />

        {/* Holdings and Activity Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2">
            <StockHoldings />
          </div>
          <div>
            <RecentActivity />
          </div>
        </div>
      </main>
    </div>
  )
}
