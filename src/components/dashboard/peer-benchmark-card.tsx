'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { getPeerBenchmark } from '@/app/actions';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { BarChart, Wand2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { CompareStartupToPeersInputSchema, type CompareStartupToPeersInput } from '@/lib/types';


export default function PeerBenchmarkCard() {
  const [isLoading, setIsLoading] = useState(false);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<CompareStartupToPeersInput>({
    resolver: zodResolver(CompareStartupToPeersInputSchema),
    defaultValues: {
      companyDescription: '',
      sector: '',
      financialData: '',
      tractionData: '',
    },
  });

  async function onSubmit(values: CompareStartupToPeersInput) {
    setIsLoading(true);
    setAnalysis(null);
    try {
      const result = await getPeerBenchmark(values);
      setAnalysis(result.benchmarkingAnalysis);
    } catch (error) {
       toast({
        variant: "destructive",
        title: "Benchmarking Failed",
        description: "There was an error generating the peer benchmark.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BarChart className="text-primary" />
          <span>Peer Benchmarking</span>
        </CardTitle>
        <CardDescription>Compare the startup against sector peers on key metrics.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="companyDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Company Description</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., A B2B SaaS platform for project management..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="sector"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Sector</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Fintech" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="financialData"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Financials</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., $1M ARR, 20% MoM growth" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
             <FormField
                control={form.control}
                name="tractionData"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Traction</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., 10k users, 500 paying customers" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            <Button type="submit" disabled={isLoading}>
              {isLoading ? 'Generating...' : <><Wand2 className="mr-2 h-4 w-4" /> Benchmark</>}
            </Button>
          </form>
        </Form>
        {isLoading && <Skeleton className="mt-4 h-48 w-full" />}
        {analysis && (
          <div className="mt-4 rounded-lg border bg-secondary/50 p-4">
            <h4 className="font-semibold text-foreground">Benchmarking Analysis</h4>
            <p className="mt-2 whitespace-pre-wrap font-body text-sm text-foreground">
              {analysis}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
