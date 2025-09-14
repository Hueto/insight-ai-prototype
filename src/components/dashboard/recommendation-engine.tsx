'use client';

import * as React from 'react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { getRecommendation } from '@/app/actions';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel } from '@/components/ui/form';
import { Slider } from '@/components/ui/slider';
import { BrainCircuit, Lightbulb, Users, Wallet, TrendingUp, Wand2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { GenerateInvestorRecommendationsInputSchema, type GenerateInvestorRecommendationsInput } from '@/lib/types';
import { useAnalysis } from '@/context/analysis-context';
import { Badge } from '../ui/badge';

interface RecommendationEngineProps {
  dealNote: string;
}

export default function RecommendationEngine({ dealNote }: RecommendationEngineProps) {
  const [isLoading, setIsLoading] = useState(false);
  const { analysisState, setAnalysisState } = useAnalysis();
  const { toast } = useToast();

  const form = useForm<Omit<GenerateInvestorRecommendationsInput, 'dealNotes'>>({
    resolver: zodResolver(GenerateInvestorRecommendationsInputSchema.omit({dealNotes: true})),
    defaultValues: {
      teamWeight: 0.25,
      marketWeight: 0.25,
      productWeight: 0.25,
      financialsWeight: 0.25,
    },
  });

  async function onSubmit(values: Omit<GenerateInvestorRecommendationsInput, 'dealNotes'>) {
    setIsLoading(true);
     setAnalysisState(prev => ({...prev, recommendation: null}));
    try {
      const result = await getRecommendation({ ...values, dealNotes: dealNote });
      setAnalysisState(prev => ({...prev, recommendation: {...result, weights: values}}));
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Recommendation Failed",
        description: "There was an error generating the recommendation.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  const recommendation = analysisState.recommendation;

  const getRecommendationVariant = (rec: string | undefined) => {
    switch (rec) {
      case 'Strong Pass':
        return 'default';
      case 'Leaning Pass':
        return 'secondary';
      case 'Leaning No':
        return 'outline';
      case 'Hard No':
        return 'destructive';
      default:
        return 'secondary';
    }
  };

  return (
    <Card className="relative overflow-hidden transition-all duration-300 hover:border-primary/20 hover:shadow-2xl hover:shadow-primary/10">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BrainCircuit className="text-primary" />
          <span>Recommendation Engine</span>
        </CardTitle>
        <CardDescription>Customize weights to generate an investor-ready recommendation.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <WeightSlider name="teamWeight" label="Team" icon={<Users />} control={form.control} />
              <WeightSlider name="marketWeight" label="Market" icon={<TrendingUp />} control={form.control} />
              <WeightSlider name="productWeight" label="Product" icon={<Lightbulb />} control={form.control} />
              <WeightSlider name="financialsWeight" label="Financials" icon={<Wallet />} control={form.control} />
            </div>
            
            <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
              {isLoading ? 'Generating...' : <><Wand2 className="mr-2 h-4 w-4" /> Generate Recommendation</>}
            </Button>
          </form>
        </Form>
        {isLoading && <Skeleton className="mt-4 h-32 w-full" />}
        {recommendation && (
          <div className="mt-6 rounded-lg border bg-secondary/30 p-4 space-y-4">
            <div>
              <h4 className="font-semibold text-foreground">Recommendation</h4>
               <Badge variant={getRecommendationVariant(recommendation.recommendation)} className="mt-2 text-base">
                {recommendation.recommendation}
              </Badge>
            </div>
            <div>
              <h4 className="font-semibold text-foreground">Reasoning</h4>
              <p className="mt-1 whitespace-pre-wrap font-body text-sm text-foreground/80">{recommendation.reasoning}</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function WeightSlider({ name, label, icon, control }: { name: keyof Omit<GenerateInvestorRecommendationsInput, 'dealNotes'>, label: string, icon: React.ReactNode, control: any }) {
  return (
     <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <div className="flex items-center justify-between">
            <FormLabel className="flex items-center gap-2">
              {React.cloneElement(icon as React.ReactElement, { className: 'h-4 w-4 text-muted-foreground' })}
              {label}
            </FormLabel>
            <span className="text-sm font-medium text-primary">{(field.value * 100).toFixed(0)}%</span>
          </div>
          <FormControl>
            <Slider
              min={0}
              max={1}
              step={0.05}
              value={[field.value]}
              onValueChange={(vals) => field.onChange(vals[0])}
            />
          </FormControl>
        </FormItem>
      )}
    />
  );
}
