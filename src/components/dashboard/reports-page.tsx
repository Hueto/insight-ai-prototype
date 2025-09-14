'use client';

import { useState } from 'react';
import { useAnalysis } from '@/context/analysis-context';
import { generateProjectionsAction } from '@/app/actions';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { BarChart, FileText, CheckCircle, BrainCircuit, Bot } from 'lucide-react';
import ScoreDistributionChart from './report-charts/score-distribution-chart';
import MarketVsFinancialsChart from './report-charts/market-vs-financials-chart';
import TeamAndProductChart from './report-charts/team-product-chart';
import ReportSummary from './report-charts/report-summary';
import FinancialProjectionChart from './report-charts/financial-projection-chart';
import MarketProjectionChart from './report-charts/market-projection-chart';
import { Skeleton } from '@/components/ui/skeleton';
import type { GenerateProjectionsOutput } from '@/lib/types';


export default function ReportsPage() {
  const { analysisState } = useAnalysis();
  const { riskIndicators, recommendation, dealNote, claimValidation, benchmark, startupData } = analysisState;
  const [projections, setProjections] = useState<GenerateProjectionsOutput | null>(null);
  const [isLoadingProjections, setIsLoadingProjections] = useState(false);
  const { toast } = useToast();

  const handleGenerateProjections = async () => {
    if (!startupData) {
      toast({
        variant: 'destructive',
        title: 'Missing Data',
        description: 'Startup data is not available to generate projections.',
      });
      return;
    }
    setIsLoadingProjections(true);
    try {
      const result = await generateProjectionsAction(startupData);
      setProjections(result);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Projection Generation Failed',
        description: `There was an error generating projections. ${error instanceof Error ? error.message : ''}`,
      });
    } finally {
      setIsLoadingProjections(false);
    }
  };


  const hasData = dealNote || riskIndicators || recommendation || claimValidation || benchmark;

  if (!hasData) {
    return (
      <main className="flex-1 overflow-auto p-4 md:p-8">
        <div className="mx-auto grid max-w-7xl gap-8">
            <div className="flex flex-col gap-2">
                <h1 className="font-headline text-3xl font-semibold">Reports</h1>
                <p className="text-muted-foreground">
                    Visual insights from your deal analysis.
                </p>
            </div>
            <div className="flex items-center justify-center rounded-lg border border-dashed p-12 text-center">
                <p className="text-muted-foreground">No analysis data found. Please run an analysis on the Dashboard page first.</p>
            </div>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 overflow-auto p-4 md:p-8">
      <div className="mx-auto grid max-w-7xl gap-8">
        <div className="flex flex-col gap-2">
          <h1 className="font-headline text-3xl font-semibold">Analysis Report</h1>
          <p className="text-muted-foreground">
            A visual summary of the AI-powered deal analysis.
          </p>
        </div>
        
        <div className="grid gap-8 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="text-primary" />
                <span>Overall Summary</span>
              </CardTitle>
               <CardDescription>Key takeaways from the analysis.</CardDescription>
            </CardHeader>
            <CardContent>
              <ReportSummary 
                dealNote={dealNote} 
                recommendation={recommendation}
              />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="text-primary" />
                <span>Claim Validation</span>
              </CardTitle>
              <CardDescription>Authenticity of key claims.</CardDescription>
            </CardHeader>
            <CardContent>
               <Alert>
                  <AlertTitle>Validation Overview</AlertTitle>
                  <AlertDescription>
                    <p>Verified: {claimValidation?.filter(c => c.validation === 'Verified').length || 0}</p>
                    <p>Contradicted: {claimValidation?.filter(c => c.validation === 'Contradicted').length || 0}</p>
                    <p>Inconclusive: {claimValidation?.filter(c => c.validation === 'Inconclusive').length || 0}</p>
                  </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </div>

        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <div className="space-y-1.5">
                    <CardTitle className="flex items-center gap-2">
                        <Bot className="text-primary" />
                        <span>AI-Generated Projections</span>
                    </CardTitle>
                    <CardDescription>
                       5-year financial and market forecasts based on startup data and web research.
                    </CardDescription>
                </div>
                <Button onClick={handleGenerateProjections} disabled={isLoadingProjections}>
                    {isLoadingProjections ? 'Generating...' : 'Generate Projections'}
                </Button>
            </CardHeader>
            <CardContent className="space-y-8">
                 {isLoadingProjections && (
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                        <Skeleton className="h-64 w-full" />
                        <Skeleton className="h-64 w-full" />
                    </div>
                )}
                {projections ? (
                    <>
                        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                           <div>
                                <h3 className="font-semibold">Financial Projection (5-Year)</h3>
                                <p className="text-sm text-muted-foreground mb-4">{projections.financialSummary}</p>
                                <FinancialProjectionChart projections={projections.financialProjections} />
                            </div>
                             <div>
                                <h3 className="font-semibold">Market Growth Projection (5-Year)</h3>
                                 <p className="text-sm text-muted-foreground mb-4">{projections.marketSummary}</p>
                                <MarketProjectionChart projections={projections.marketProjections} />
                            </div>
                        </div>
                    </>
                ) : (
                   !isLoadingProjections && (
                     <div className="flex items-center justify-center rounded-lg border border-dashed p-12 text-center">
                        <p className="text-muted-foreground">Click "Generate Projections" to create financial and market forecasts.</p>
                    </div>
                   )
                )}
            </CardContent>
        </Card>


        <div className="grid gap-8 lg:grid-cols-2">
            <Card>
                <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <BarChart className="text-primary" />
                    <span>Risk Score Distribution</span>
                </CardTitle>
                <CardDescription>Distribution of confidence scores for identified risks.</CardDescription>
                </CardHeader>
                <CardContent>
                <ScoreDistributionChart riskIndicators={riskIndicators} />
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <BrainCircuit className="text-primary" />
                    <span>Recommendation Weighting</span>
                </CardTitle>
                <CardDescription>Visualizing recommendation engine inputs.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-2 gap-4">
                        <MarketVsFinancialsChart recommendationInput={analysisState.recommendation?.weights} />
                        <TeamAndProductChart recommendationInput={analysisState.recommendation?.weights} />
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </main>
  );
}
