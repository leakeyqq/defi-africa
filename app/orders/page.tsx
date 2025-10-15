"use client"

import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { OrderHistory } from "@/components/orders/order-history"
import { PendingOrders } from "@/components/orders/pending-orders"

export default function OrdersPage() {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />

      <main className="container mx-auto px-4 py-6 space-y-6">
        <div className="flex flex-col space-y-2">
          <h1 className="text-3xl font-heading font-bold">Orders</h1>
          <p className="text-muted-foreground">Manage your pending orders and view order history</p>
        </div>

        <PendingOrders />
        <OrderHistory />
      </main>
    </div>
  )
}
