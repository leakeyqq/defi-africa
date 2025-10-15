"use client"

import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { PopularStocks } from "@/components/stocks/popular-stocks"

export default function StocksPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-6 space-y-6">
        <div className="flex flex-col space-y-2">
          <h1 className="text-2xl sm:text-3xl font-heading font-bold">Discover stocks</h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            Find dividend-paying stocks on the Nairobi Securities Exchange (NSE)
          </p>
        </div>

        <PopularStocks />
      </main>
    </div>
  )
}
