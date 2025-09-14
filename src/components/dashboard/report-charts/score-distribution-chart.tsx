'use client';

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import type { RiskIndicator } from '@/lib/types';

interface ScoreDistributionChartProps {
  riskIndicators: RiskIndicator[] | null;
}

export default function ScoreDistributionChart({ riskIndicators }: ScoreDistributionChartProps) {
  if (!riskIndicators || riskIndicators.length === 0) {
    return <div className="flex h-48 items-center justify-center text-sm text-muted-foreground">No risk data available</div>;
  }
  
  const data = riskIndicators.map(r => ({ name: r.indicator.substring(0, 15) + '...', score: r.confidenceScore * 100 }));
  
  const chartConfig = {
    score: {
      label: "Confidence Score",
      color: "hsl(var(--primary))",
    },
  };

  return (
    <div className="h-64">
        <ChartContainer config={chartConfig} className="h-full w-full">
            <BarChart accessibilityLayer data={data}>
                <XAxis
                dataKey="name"
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                />
                <YAxis
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `${value}%`}
                />
                <ChartTooltip content={<ChartTooltipContent />} cursor="default" />
                <Bar dataKey="score" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
        </ChartContainer>
    </div>
  );
}
