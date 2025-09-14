'use client';

import { PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer } from 'recharts';

interface TeamAndProductChartProps {
    recommendationInput: {
        teamWeight: number;
        productWeight: number;
    } | null | undefined;
}

export default function TeamAndProductChart({ recommendationInput }: TeamAndProductChartProps) {
  if (!recommendationInput) return <div className="text-center text-sm text-muted-foreground">No data</div>;

  const data = [
    { subject: 'Team', A: recommendationInput.teamWeight * 100, fullMark: 100 },
    { subject: 'Product', A: recommendationInput.productWeight * 100, fullMark: 100 },
  ];

  return (
    <div className="h-48">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
          <PolarGrid />
          <PolarAngleAxis dataKey="subject" />
          <Radar name="Weighting" dataKey="A" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.6} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
