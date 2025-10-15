"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { TrendingUp, Bell, Menu, X } from "lucide-react"
import Link from "next/link"

export function DashboardHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <div className="hidden w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-primary-foreground" />
          </div>
          <h1 className="text-xl font-heading font-bold text-foreground">Pesabits</h1>
        </Link>

        <div className="flex items-center space-x-3">
          <Button variant="ghost" size="sm" className="relative">
            <Bell className="w-4 h-4" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-accent rounded-full"></span>
          </Button>

          <nav className="hidden md:flex items-center space-x-4">
            <Link href="/dashboard">
              <Button variant="ghost" size="sm">
                Portfolio
              </Button>
            </Link>
            <Link href="/stocks">
              <Button variant="ghost" size="sm">
                Stocks
              </Button>
            </Link>
            <Link href="/orders">
              <Button variant="ghost" size="sm">
                Orders
              </Button>
            </Link>
          </nav>

          <Button 
            variant="ghost" 
            size="sm" 
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </Button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-card/95 backdrop-blur-sm">
          <nav className="container mx-auto px-4 py-4 space-y-2">
            <Link href="/dashboard" onClick={() => setIsMobileMenuOpen(false)}>
              <Button variant="ghost" size="sm" className="w-full justify-start">
                Portfolio
              </Button>
            </Link>
            <Link href="/stocks" onClick={() => setIsMobileMenuOpen(false)}>
              <Button variant="ghost" size="sm" className="w-full justify-start">
                Stocks
              </Button>
            </Link>
            <Link href="/orders" onClick={() => setIsMobileMenuOpen(false)}>
              <Button variant="ghost" size="sm" className="w-full justify-start">
                Orders
              </Button>
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
