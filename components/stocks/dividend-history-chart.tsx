"use client"

import { Bar, BarChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

interface DividendHistoryChartProps {
  symbol: string
}

const getDividendData = (symbol: string) => {
  const dividendData: Record<string, any[]> = {
    SCOM: [
      { year: "2020", dividend: 3.2 },
      { year: "2021", dividend: 3.8 },
      { year: "2022", dividend: 3.5 },
      { year: "2023", dividend: 4.1 },
      { year: "2024", dividend: 4.5 },
      { year: "2025", dividend: 4.8 },
    ],
    EQTY: [
      { year: "2020", dividend: 5.1 },
      { year: "2021", dividend: 5.8 },
      { year: "2022", dividend: 5.3 },
      { year: "2023", dividend: 6.2 },
      { year: "2024", dividend: 6.8 },
      { year: "2025", dividend: 7.1 },
    ],
    KCB: [
      { year: "2020", dividend: 2.8 },
      { year: "2021", dividend: 3.4 },
      { year: "2022", dividend: 4.1 },
      { year: "2023", dividend: 4.7 },
      { year: "2024", dividend: 5.2 },
      { year: "2025", dividend: 5.8 },
    ],
    COOP: [
      { year: "2020", dividend: 2.1 },
      { year: "2021", dividend: 2.7 },
      { year: "2022", dividend: 3.3 },
      { year: "2023", dividend: 3.9 },
      { year: "2024", dividend: 4.2 },
      { year: "2025", dividend: 4.6 },
    ],
    ABSA: [
      { year: "2020", dividend: 3.7 },
      { year: "2021", dividend: 4.2 },
      { year: "2022", dividend: 4.8 },
      { year: "2023", dividend: 5.1 },
      { year: "2024", dividend: 5.5 },
      { year: "2025", dividend: 5.9 },
    ],
  }

  return dividendData[symbol] || dividendData.SCOM
}

export function DividendHistoryChart({ symbol }: DividendHistoryChartProps) {
  const data = getDividendData(symbol)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Dividend History</CardTitle>
        <CardDescription>Annual dividend yield percentage</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            dividend: {
              label: "Dividend Yield (%)",
              color: "hsl(var(--primary))",
            },
          }}
          className="h-[250px] sm:h-[300px] lg:h-[350px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{
                top: 20,
                right: 10,
                left: 10,
                bottom: 5,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="year"
                tick={{ fontSize: 10 }}
                tickLine={{ stroke: "hsl(var(--muted-foreground))" }}
                interval={0}
              />
              <YAxis
                tick={{ fontSize: 10 }}
                tickLine={{ stroke: "hsl(var(--muted-foreground))" }}
                label={{
                  value: "%",
                  angle: -90,
                  position: "insideLeft",
                  style: { textAnchor: "middle" },
                }}
                width={30}
              />
              <ChartTooltip content={<ChartTooltipContent />} formatter={(value) => [`${value}%`, "Dividend Yield"]} />
              <Bar dataKey="dividend" fill="var(--color-dividend)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
