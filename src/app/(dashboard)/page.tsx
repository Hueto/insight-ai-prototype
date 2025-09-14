'use client';

import { useState } from 'react';
import { analyzeStartupData } from '@/app/actions';
import DataIngestionForm from '@/components/dashboard/data-ingestion-form';
import DealNoteCard from '@/components/dashboard/deal-note-card';
import RiskIndicatorCard from '@/components/dashboard/risk-indicator-card';
import PeerBenchmarkCard from '@/components/dashboard/peer-benchmark-card';
import RecommendationEngine from '@/components/dashboard/recommendation-engine';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import type { AnalysisState } from '@/lib/types';
import type { IngestionInput } from '@/components/dashboard/data-ingestion-form';

export default function DashboardPage() {
  const [analysisState, setAnalysisState] = useState<AnalysisState>({
    dealNote: null,
    riskIndicators: null,
    benchmark: null,
    recommendation: null,
  });

  const [isLoading, setIsLoading] = useState(false);

  const { toast } = useToast();

  const handleAnalysis = async (ingestionData: IngestionInput) => {
    setIsLoading(true);
    console.log("Analysis triggered with data:", ingestionData);
    setAnalysisState({ dealNote: null, riskIndicators: null, benchmark: null, recommendation: null });
    console.log("After setting analysis State");
    try {
      const analysisResult = await analyzeStartupData(ingestionData.text, ingestionData.files);
      if (analysisResult) {
        setAnalysisState((prevState) => ({
          ...prevState,
          dealNote: analysisResult.dealNote,
          riskIndicators: analysisResult.riskIndicators,
          benchmark: analysisResult.benchmarkingAnalysis,
        }));
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: "There was an error processing your request. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const showResults = !isLoading && analysisState.dealNote;

  return (
    <main className="flex-1 overflow-auto p-4 md:p-8">
      <div className="mx-auto grid max-w-7xl gap-8">
        <div className="flex flex-col gap-2">
          <h1 className="font-headline text-3xl font-semibold">AI Deal Analysis</h1>
          <p className="text-muted-foreground">
            Ingest startup data to generate deal notes, benchmarks, risk flags, and recommendations.
          </p>
        </div>
        <DataIngestionForm onAnalyze={handleAnalysis} isLoading={isLoading} />

        {isLoading && (
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="flex flex-col gap-8">
              <Skeleton className="h-96 w-full" />
              <Skeleton className="h-96 w-full" />
            </div>
            <div className="flex flex-col gap-8">
              <Skeleton className="h-96 w-full" />
              <Skeleton className="h-96 w-full" />
            </div>
          </div>
        )}

        {showResults && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="flex flex-col gap-8">
              <DealNoteCard dealNote={analysisState.dealNote} />
              {analysisState.dealNote && <RecommendationEngine dealNote={analysisState.dealNote} />}
            </div>
            <div className="flex flex-col gap-8">
              <RiskIndicatorCard riskIndicators={analysisState.riskIndicators} />
              <PeerBenchmarkCard benchmark={analysisState.benchmark} />
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
