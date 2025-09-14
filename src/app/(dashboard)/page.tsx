'use client';

import { useState } from 'react';
import { analyzeStartupData, validateClaims } from '@/app/actions';
import { extractTextFromDocument } from '@/ai/flows/extract-text-from-document';
import { extractUrls } from '@/ai/flows/extract-urls';
import DataIngestionForm from '@/components/dashboard/data-ingestion-form';
import DealNoteCard from '@/components/dashboard/deal-note-card';
import RiskIndicatorCard from '@/components/dashboard/risk-indicator-card';
import PeerBenchmarkCard from '@/components/dashboard/peer-benchmark-card';
import RecommendationEngine from '@/components/dashboard/recommendation-engine';
import ClaimValidationCard from '@/components/dashboard/claim-validation-card';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import type { AnalysisState } from '@/lib/types';
import type { IngestionInput } from '@/components/dashboard/data-ingestion-form';

export default function DashboardPage() {
  const [analysisState, setAnalysisState] = useState<AnalysisState>({
    startupData: null,
    dealNote: null,
    riskIndicators: null,
    benchmark: null,
    recommendation: null,
    claimValidation: null,
  });

  const [isLoading, setIsLoading] = useState(false);

  const { toast } = useToast();

  const handleAnalysis = async (ingestionData: IngestionInput) => {
    setIsLoading(true);
    setAnalysisState({ startupData: null, dealNote: null, riskIndicators: null, benchmark: null, recommendation: null, claimValidation: null });
    
    try {
      const dataParts: string[] = [];
      if (ingestionData.text && ingestionData.text.trim()) {
        dataParts.push(ingestionData.text);
      }

      if (ingestionData.files && ingestionData.files.length > 0) {
        for (const file of ingestionData.files) {
          const dataUri = `data:${file.type};base64,${file.data}`;
          try {
            const extracted = await extractTextFromDocument({ docDataUri: dataUri });
            dataParts.push(extracted.text);
          } catch (error) {
            console.error(`Error extracting text from ${file.name}:`, error);
            toast({
              variant: "destructive",
              title: `Failed to process ${file.name}`,
              description: `Could not extract text from the file. It may be an unsupported format. Error: ${error instanceof Error ? error.message : String(error)}`,
            });
          }
        }
      }
      
      let combinedData = dataParts.join('\n\n').trim();

      if (!combinedData) {
        toast({
          variant: "destructive",
          title: "No data to analyze",
          description: "Please provide text or upload a file.",
        });
        setIsLoading(false);
        return;
      }
      
      // Extract URLs and crawl them
      try {
        const { urls } = await extractUrls({ text: combinedData });
        // This is a placeholder for crawling. For a real implementation, you'd fetch
        // each URL and add its content. We will simulate this by adding a note.
        if (urls.length > 0) {
            const crawledDataNote = `\n\n---
[System Note]: The following URLs were found and would be crawled for additional context:
${urls.join('\n')}
---`;
            combinedData += crawledDataNote;
        }
      } catch (error) {
        console.error("Error extracting or crawling URLs:", error);
        // We can continue without the crawled data
      }

      setAnalysisState((prevState) => ({
        ...prevState,
        startupData: combinedData,
      }));

      const [analysisResult, validationResult] = await Promise.all([
        analyzeStartupData(combinedData),
        validateClaims(combinedData)
      ]);
      
      if (analysisResult) {
        setAnalysisState((prevState) => ({
          ...prevState,
          dealNote: analysisResult.dealNote,
          riskIndicators: analysisResult.riskIndicators,
          benchmark: analysisResult.benchmarkingAnalysis,
        }));
      }

      if (validationResult) {
         setAnalysisState((prevState) => ({
          ...prevState,
          claimValidation: validationResult.claims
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

  const showResults = !isLoading && (analysisState.dealNote || analysisState.claimValidation);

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
              <Skeleton className="h-[500px] w-full" />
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
              <PeerBenchmarkCard benchmark={analysisState.benchmark} startupData={analysisState.startupData} />
              <ClaimValidationCard claims={analysisState.claimValidation} />
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
