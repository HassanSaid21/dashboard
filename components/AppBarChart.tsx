'use client'
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"
import { Bar ,BarChart, CartesianGrid, XAxis } from "recharts"

const chartConfig = {
  total: {
    label: "Total",
    color: "var(--chart-1)",
  },
  successful: {
    label: "Successful",
    color: "var(--chart-3)",
  },
} satisfies ChartConfig

const chartData = [
  { month: "January", total: 186, successful: 80 },
  { month: "February", total: 305, successful: 200 },
  { month: "March", total: 237, successful: 120 },
  { month: "April", total: 73, successful: 190 },
  { month: "May", total: 209, successful: 130 },
  { month: "June", total: 214, successful: 140 },
]
const AppBarChart = () => {
  return (
    <div className="flex flex-col justify-between gap-8">
        <h1 className="font-medium text-lg mb-6">Total Revenu</h1>
        <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <BarChart accessibilityLayer data={chartData}>
      <CartesianGrid vertical={false}  />
      <XAxis
      tickLine={false}
      tickMargin={10}
      axisLine={false}
      // tickFormatter={(value) => value.slice(0, 3)}
    />
      <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="total" fill="var(--color-total)" radius={4} />
        <Bar dataKey="successful" fill="var(--color-successful)" radius={4} />
        <ChartLegend content={<ChartLegendContent />} />
      </BarChart>
    </ChartContainer>
    </div>
  );
}

export default AppBarChart;
