'use client';

import { Bar, BarChart, CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, ComposedChart } from 'recharts';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import type { FinancialProjection } from '@/lib/types';

interface FinancialProjectionChartProps {
  projections: FinancialProjection[] | null;
}

export default function FinancialProjectionChart({ projections }: FinancialProjectionChartProps) {
  if (!projections || projections.length === 0) {
    return <div className="flex h-64 items-center justify-center text-sm text-muted-foreground">No projection data available</div>;
  }

  const chartConfig = {
    revenue: {
      label: 'Revenue',
      color: 'hsl(var(--chart-2))',
    },
    profit: {
      label: 'Profit/Loss',
      color: 'hsl(var(--chart-1))',
    },
  };

  return (
    <div className="h-64">
      <ChartContainer config={chartConfig} className="h-full w-full">
        <ComposedChart
          data={projections}
          margin={{
            top: 5,
            right: 20,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid vertical={false} />
          <XAxis dataKey="year" tickLine={false} axisLine={false} tickMargin={8} />
          <YAxis 
            tickFormatter={(value) => `$${value / 1000000}M`}
            tickLine={false}
            axisLine={false}
            tickMargin={8}
           />
          <Tooltip content={<ChartTooltipContent formatter={(value) => value.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 })} />} />
          <Legend />
          <Bar dataKey="revenue" fill={chartConfig.revenue.color} radius={4} />
          <Line type="monotone" dataKey="profit" stroke={chartConfig.profit.color} strokeWidth={2} dot={false} />
        </ComposedChart>
      </ChartContainer>
    </div>
  );
}
