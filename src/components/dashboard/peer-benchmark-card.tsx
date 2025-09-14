'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { BarChart } from 'lucide-react';
import type { PeerBenchmark } from '@/lib/types';

interface PeerBenchmarkCardProps {
  benchmark: PeerBenchmark | null;
}

export default function PeerBenchmarkCard({ benchmark }: PeerBenchmarkCardProps) {

  if (!benchmark) {
    return (
       <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart className="text-primary" />
            <span>Peer Benchmarking</span>
          </CardTitle>
          <CardDescription>Compare the startup against its top 5 competitors.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="flex items-center justify-center p-8 text-center text-sm text-muted-foreground">
                <p>Analysis not yet generated.</p>
            </div>
        </CardContent>
      </Card>
    );
  }
  
  const { introduction, competitors } = benchmark;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BarChart className="text-primary" />
          <span>Peer Benchmarking</span>
        </CardTitle>
        <CardDescription>A blunt comparison against the top 5 competitors.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h4 className="font-semibold text-foreground">Summary</h4>
          <p className="mt-2 whitespace-pre-wrap font-body text-sm text-foreground">
            {introduction}
          </p>
        </div>
        <div>
           <h4 className="mb-4 font-semibold text-foreground">Top 5 Competitors</h4>
            <div className="space-y-4">
            {competitors.map((competitor, index) => (
                <div key={index} className="rounded-lg border bg-secondary/30 p-4">
                    <h5 className="font-semibold text-foreground">{competitor.name}</h5>
                    <p className="mt-2 whitespace-pre-wrap font-body text-sm text-foreground">{competitor.analysis}</p>
                </div>
            ))}
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
