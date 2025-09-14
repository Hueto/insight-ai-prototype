'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { benchmarkAgainstCompetitorAction } from '@/app/actions';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { BarChart, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { PeerBenchmark, Competitor } from '@/lib/types';

interface PeerBenchmarkCardProps {
  benchmark: PeerBenchmark | null;
  startupData: string | null;
}

const manualCompetitorSchema = z.object({
  competitorName: z.string().min(1, "Please enter a competitor name."),
});

export default function PeerBenchmarkCard({ benchmark: initialBenchmark, startupData }: PeerBenchmarkCardProps) {
  const [benchmark, setBenchmark] = useState(initialBenchmark);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setBenchmark(initialBenchmark);
  }, [initialBenchmark]);

  const form = useForm<{ competitorName: string }>({
    resolver: zodResolver(manualCompetitorSchema),
    defaultValues: {
      competitorName: "",
    },
  });

  const handleManualSubmit = async (values: { competitorName: string }) => {
    if (!startupData) {
        toast({
            variant: "destructive",
            title: "Missing Data",
            description: "Startup data is not available for on-demand benchmarking.",
        });
        return;
    }

    setIsLoading(true);
    try {
      const result = await benchmarkAgainstCompetitorAction(startupData, values.competitorName);
      
      const newCompetitor: Competitor = {
        name: values.competitorName,
        analysis: result.analysis,
      };

      setBenchmark(prevBenchmark => {
        if (!prevBenchmark) return { introduction: `Analysis for ${values.competitorName}`, competitors: [newCompetitor] };
        return {
          ...prevBenchmark,
          competitors: [...prevBenchmark.competitors, newCompetitor]
        }
      });
      form.reset();
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Benchmarking Failed",
        description: "There was an error benchmarking against the competitor.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const { introduction, competitors } = benchmark || {};

  return (
    <Card className="flex flex-col relative overflow-hidden transition-all duration-300 hover:border-primary/20 hover:shadow-2xl hover:shadow-primary/10">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BarChart className="text-primary" />
          <span>Peer Benchmarking</span>
        </CardTitle>
        <CardDescription>A blunt comparison against key competitors.</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 space-y-6">
        {introduction && (
            <div className="prose prose-sm max-w-none dark:prose-invert">
              <h4 className="font-semibold text-foreground">Summary</h4>
              <p className="mt-2 whitespace-pre-wrap font-body text-foreground">
                {introduction}
              </p>
            </div>
        )}
        
        {competitors && competitors.length > 0 ? (
          <div>
            <h4 className="mb-4 font-semibold text-foreground">Competitor Analysis</h4>
            <div className="space-y-4">
              {competitors.map((competitor, index) => (
                <div key={index} className="rounded-lg border bg-secondary/30 p-4">
                  <h5 className="font-semibold text-foreground">{competitor.name}</h5>
                  <p className="mt-2 whitespace-pre-wrap font-body text-sm text-foreground/80">{competitor.analysis}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">
            <p>Benchmarking analysis will appear here.</p>
          </div>
        )}
      </CardContent>
      <CardFooter className="border-t pt-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleManualSubmit)} className="w-full space-y-2">
             <FormField
              control={form.control}
              name="competitorName"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <div className="relative">
                      <Input 
                        placeholder="Benchmark against another company..." 
                        {...field} 
                        disabled={isLoading}
                        className="pr-12"
                      />
                      <Button 
                        type="submit" 
                        size="icon"
                        className="absolute right-1 top-1/2 h-8 w-8 -translate-y-1/2"
                        disabled={isLoading || !field.value}
                      >
                        <Send className="h-4 w-4" />
                        <span className="sr-only">Benchmark Competitor</span>
                      </Button>
                    </div>
                  </FormControl>
                </FormItem>
              )}
            />
          </form>
        </Form>
      </CardFooter>
    </Card>
  );
}
