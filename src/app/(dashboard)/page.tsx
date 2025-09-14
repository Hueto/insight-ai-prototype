'use client';

import { useState } from 'react';
import { analyzeStartupData } from '@/app/actions';
import { extractTextFromDocument } from '@/ai/flows/extract-text-from-document';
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
      const dataParts: string[] = [];
      if (ingestionData.text && ingestionData.text.trim()) {
        dataParts.push(ingestionData.text);
      }

      if (ingestionData.files && ingestionData.files.length > 0) {
        for (const file of ingestionData.files) {
          const dataUri = `data:${file.type};base64,${file.data}`;
          try {
            console.log("Extracting text from:", file.name);
            const extracted = await extractTextFromDocument({ docDataUri: dataUri });
            dataParts.push(extracted.text);
            console.log("Successfully extracted text from:", file.name);
          } catch (error) {
            console.error(`Error extracting text from ${file.name}:`, error);
            toast({
              variant: "destructive",
              title: `Failed to process ${file.name}`,
              description: "Could not extract text from the file. Please check the console.",
            });
          }
        }
      }
      
      const combinedData = dataParts.join('\n\n').trim();

      if (!combinedData) {
        toast({
          variant: "destructive",
          title: "No data to analyze",
          description: "Please provide text or upload a file.",
        });
        setIsLoading(false);
        return;
      }

      const analysisResult = await analyzeStartupData(combinedData);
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
