"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, Shield, Globe, Smartphone, ArrowRight, Star } from "lucide-react"
import { useRouter } from "next/navigation"

export default function HomePage() {
  const router = useRouter()

  const handleGetStarted = () => {
    router.push("/dashboard")
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-primary text-primary-foreground py-2 px-4">
        <div className="container mx-auto text-center">
          <p className="text-sm flex items-center justify-center gap-2">
            <Star className="w-4 h-4" />
            <span>Now serving global investors and African diaspora</span>
            <ArrowRight className="w-4 h-4" />
          </p>
        </div>
      </div>

      <header className="border-b border-border bg-card/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="hidden w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-heading font-bold text-foreground">Pesabits</h1>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" onClick={() => router.push("/stocks")}>
              Browse Stocks
            </Button>
            <Button size="sm" className="rounded-full px-6" onClick={() => router.push("/dashboard")}>
              Get Started
            </Button>
          </div>
        </div>
      </header>

      <section className="py-24 px-6">
        <div className="container mx-auto max-w-5xl text-center">
          <h2 className="text-5xl md:text-7xl font-heading font-black text-foreground mb-8 text-balance leading-tight">
            Invest in{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Africa Blue-chip stocks
            </span>
          </h2>
          <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto text-pretty leading-relaxed">
            Tap into high-growth markets with high dividends. Perfect for global investors seeking emerging market
            opportunities and Africans in diaspora investing back home.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button size="lg" className="text-lg px-10 py-6 rounded-full" onClick={handleGetStarted}>
              View Dashboard
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-lg px-10 py-6 rounded-full border-2 bg-transparent"
              onClick={() => router.push("/stocks")}
            >
              Browse Stocks
            </Button>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-muted/50">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h3 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-foreground">Why Choose Pesabits?</h3>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Built for the modern investor seeking African market opportunities
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardHeader className="pb-4">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                  <Smartphone className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="font-heading text-2xl mb-3">Global Access</CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  Invest in African markets from anywhere in the world with our mobile-first platform designed for
                  global accessibility.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <CardHeader className="pb-4">
                <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mb-6">
                  <Globe className="w-8 h-8 text-accent" />
                </div>
                <CardTitle className="font-heading text-2xl mb-3">African Market Focus</CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  Access Africa's fastest-growing companies and dividend-paying stocks across the continent's emerging
                  markets.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 md:col-span-2 lg:col-span-1">
              <CardHeader className="pb-4">
                <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center mb-6">
                  <Shield className="w-8 h-8 text-secondary" />
                </div>
                <CardTitle className="font-heading text-2xl mb-3">Diaspora-Friendly</CardTitle>
                <CardDescription className="text-base leading-relaxed">
                  Built for Africans abroad who want to invest back home and global investors seeking African market
                  exposure.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="container mx-auto max-w-5xl">
          <Card className="bg-gradient-to-br from-primary via-primary to-accent border-0 shadow-2xl overflow-hidden relative">
            <div className="absolute inset-0 bg-black/10"></div>
            <CardContent className="py-16 px-8 relative z-10">
              <div className="text-center text-primary-foreground">
                <h3 className="text-4xl md:text-5xl font-heading font-bold mb-6">
                  Ready to Invest in Africa's Growth?
                </h3>
                <p className="text-xl mb-10 text-primary-foreground/90 max-w-2xl mx-auto leading-relaxed">
                  Join global investors and diaspora Africans building wealth through Africa's dividend-paying stocks.
                </p>
                <Button
                  size="lg"
                  variant="secondary"
                  className="text-lg px-10 py-6 rounded-full font-semibold"
                  onClick={handleGetStarted}
                >
                  Explore Portfolio
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <footer className="border-t border-border py-12 px-6 bg-card">
        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-6 md:mb-0">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-heading font-bold text-xl text-foreground">Pesabits</span>
            </div>
            <p className="text-muted-foreground">© 2025 Pesabits. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
