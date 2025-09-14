
'use client';

import { ArrowDown } from 'lucide-react';

const FlowBox = ({ title, description, children, className }: { title: string, description: string, children?: React.ReactNode, className?: string }) => (
  <div className={className}>
    <div className="rounded-lg border border-primary/20 bg-card/80 p-4 shadow-lg shadow-primary/10">
      <h3 className="font-headline text-lg font-semibold text-primary">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
    {children}
  </div>
);

const Arrow = () => (
  <div className="my-4 flex justify-center">
    <ArrowDown className="h-8 w-8 text-muted-foreground" />
  </div>
);

export default function FlowPage() {
  return (
    <main className="relative flex-1 overflow-auto p-4 md:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-2">
          <h1 className="font-headline text-3xl font-semibold">Application Flow Diagram</h1>
          <p className="text-muted-foreground">
            A visual representation of the data and interaction flow through InsightAI.
          </p>
        </div>

        <div className="flex flex-col items-center">
          <FlowBox title="1. Data Ingestion" description="User provides startup data via text input or file uploads (.pdf, .docx, etc.)." />
          
          <Arrow />
          
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <FlowBox title="2a. Text Extraction" description="For file uploads, the AI extracts raw text content from each document." />
            <FlowBox title="2b. URL Extraction" description="The AI scans the combined text to find any URLs for context (non-critical step)." />
          </div>

          <Arrow />

          <FlowBox title="3. Comprehensive Analysis" description="The combined startup data is sent to the core AI analysis flow. The model generates:" className="w-full max-w-lg">
            <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-foreground">
              <li>Deal Note Summary</li>
              <li>Risk Indicators & Evidence</li>
              <li>Peer Benchmarking Analysis</li>
            </ul>
          </FlowBox>
          
          <Arrow />

          <FlowBox title="4. Display Initial Results" description="The dashboard populates with the core analysis, displaying results in dedicated cards." />

          <Arrow />

          <div className="w-full text-center">
            <h4 className="mb-4 font-headline text-xl">5. Interactive User Actions (Parallel Paths)</h4>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
              
              {/* Path A */}
              <div className="flex flex-col items-center rounded-lg border border-dashed p-4">
                 <FlowBox title="A. Recommendation Engine" description="User adjusts criteria weights (Team, Market, etc.) and requests a recommendation." />
                 <Arrow />
                 <FlowBox title="Result A" description="AI returns a weighted investment recommendation ('Strong Pass', 'Hard No') with reasoning." />
              </div>

              {/* Path B */}
              <div className="flex flex-col items-center rounded-lg border border-dashed p-4">
                <FlowBox title="B. Claim Validation" description="User clicks 'Run Automated Validation' to fact-check claims from the startup data." />
                <Arrow />
                <FlowBox title="Result B" description="AI uses web search to validate claims, classifying them as 'Verified', 'Contradicted', or 'Inconclusive'." />
              </div>

              {/* Path C */}
              <div className="flex flex-col items-center rounded-lg border border-dashed p-4">
                <FlowBox title="C. On-Demand Benchmarking" description="User enters a competitor's name to perform a head-to-head analysis." />
                <Arrow />
                <FlowBox title="Result C" description="AI generates a new, focused analysis comparing the startup to the specified competitor." />
              </div>

            </div>
          </div>
          
           <Arrow />

          <FlowBox title="6. Reporting" description="User navigates to the Reports page to view visualizations, and can generate 5-year financial and market projections on-demand." />

        </div>
      </div>
    </main>
  );
}
