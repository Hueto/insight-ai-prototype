'use client';
import { TrendingUp, Wallet } from 'lucide-react';
import { Scatter, ScatterChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { ChartTooltipContent } from '@/components/ui/chart';

interface MarketVsFinancialsChartProps {
  recommendationInput: {
    marketWeight: number;
    financialsWeight: number;
  } | null | undefined;
}

export default function MarketVsFinancialsChart({ recommendationInput }: MarketVsFinancialsChartProps) {
  if (!recommendationInput) return <div className="text-center text-sm text-muted-foreground">No data</div>;
  const data = [
      { 
          market: recommendationInput.marketWeight * 100, 
          financials: recommendationInput.financialsWeight * 100,
          name: "Weighting Focus" 
      }
    ];

  return (
    <div className="h-48">
      <ResponsiveContainer width="100%" height="100%">
        <ScatterChart
            margin={{
                top: 20,
                right: 20,
                bottom: 20,
                left: 20,
            }}
        >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="market" type="number" name="Market Weight" unit="%" domain={[0, 100]} label={{ value: 'Market', position: 'insideBottom', offset: -10 }} />
            <YAxis dataKey="financials" type="number" name="Financials Weight" unit="%" domain={[0, 100]} label={{ value: 'Financials', angle: -90, position: 'insideLeft' }} />
            <Tooltip content={<ChartTooltipContent />} cursor={{ strokeDasharray: '3 3' }} />
            <Scatter name="Weighting" data={data} fill="hsl(var(--primary))" />
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
}
