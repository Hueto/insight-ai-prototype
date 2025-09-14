'use client';

interface ReportSummaryProps {
    dealNote: string | null;
    recommendation: {
        recommendation: string;
        reasoning: string;
    } | null;
}

export default function ReportSummary({ dealNote, recommendation }: ReportSummaryProps) {
  return (
    <div className="space-y-6">
      {recommendation && (
         <div className="rounded-lg border bg-background p-4 space-y-4">
            <div>
              <h4 className="font-semibold text-foreground">Final Recommendation</h4>
              <p className="mt-1 text-lg font-headline font-semibold text-primary">{recommendation.recommendation}</p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground">Reasoning</h4>
              <p className="mt-1 whitespace-pre-wrap font-body text-sm text-foreground">{recommendation.reasoning}</p>
            </div>
          </div>
      )}
      {dealNote && (
        <div>
          <h4 className="font-semibold text-foreground">AI Deal Note</h4>
          <div className="prose prose-sm max-w-none text-foreground dark:prose-invert mt-2">
            <p className="whitespace-pre-wrap font-body">{dealNote}</p>
          </div>
        </div>
      )}
    </div>
  );
}
