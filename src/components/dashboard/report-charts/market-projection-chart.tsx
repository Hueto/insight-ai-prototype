'use client';

import { Area, AreaChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import type { MarketProjection } from '@/lib/types';

interface MarketProjectionChartProps {
  projections: MarketProjection[] | null;
}

export default function MarketProjectionChart({ projections }: MarketProjectionChartProps) {
  if (!projections || projections.length === 0) {
    return <div className="flex h-64 items-center justify-center text-sm text-muted-foreground">No projection data available</div>;
  }
  
  const chartConfig = {
    marketSize: {
      label: 'Market Size (TAM)',
      color: 'hsl(var(--chart-2))',
    },
  };

  return (
    <div className="h-64">
      <ChartContainer config={chartConfig} className="h-full w-full">
        <AreaChart
          data={projections}
          margin={{
            top: 5,
            right: 20,
            left: 10,
            bottom: 5,
          }}
        >
          <CartesianGrid vertical={false} />
          <XAxis dataKey="year" tickLine={false} axisLine={false} tickMargin={8} />
          <YAxis
            tickFormatter={(value) => `$${value}B`}
            tickLine={false}
            axisLine={false}
            tickMargin={8}
          />
          <Tooltip content={<ChartTooltipContent formatter={(value) => `$${value} Billion`} />} />
          <defs>
            <linearGradient id="fillMarket" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor={chartConfig.marketSize.color} stopOpacity={0.8} />
              <stop offset="95%" stopColor={chartConfig.marketSize.color} stopOpacity={0.1} />
            </linearGradient>
          </defs>
          <Area
            type="monotone"
            dataKey="marketSize"
            stroke={chartConfig.marketSize.color}
            fillOpacity={1}
            fill="url(#fillMarket)"
            strokeWidth={2}
          />
        </AreaChart>
      </ChartContainer>
    </div>
  );
}
