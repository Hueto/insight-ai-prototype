import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ShieldAlert } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { RiskIndicator } from '@/lib/types';

interface RiskIndicatorCardProps {
  riskIndicators: RiskIndicator[] | null;
}

export default function RiskIndicatorCard({ riskIndicators }: RiskIndicatorCardProps) {
  const getBadgeVariant = (score: number) => {
    if (score > 0.75) return 'destructive';
    if (score > 0.5) return 'secondary';
    return 'default';
  };

  const getRiskLevel = (score: number) => {
    if (score > 0.75) return 'High';
    if (score > 0.5) return 'Medium';
    return 'Low';
  }

  return (
    <Card className="relative overflow-hidden transition-all duration-300 hover:border-primary/20 hover:shadow-2xl hover:shadow-primary/10">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ShieldAlert className="text-primary" />
          <span>Risk Indicator Tool</span>
        </CardTitle>
        <CardDescription>AI-flagged potential risks with confidence scores.</CardDescription>
      </CardHeader>
      <CardContent>
        {riskIndicators && riskIndicators.length > 0 ? (
          <Accordion type="single" collapsible className="w-full">
            {riskIndicators.map((risk, index) => (
              <AccordionItem value={`item-${index}`} key={index}>
                <AccordionTrigger>
                  <div className="flex w-full items-center justify-between pr-4">
                    <span className="flex-1 text-left">{risk.indicator}</span>
                     <Badge variant={getBadgeVariant(risk.confidenceScore)}>
                      {getRiskLevel(risk.confidenceScore)} Risk
                    </Badge>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <Alert className="bg-secondary/50 border-secondary">
                    <AlertTitle className="flex items-center justify-between">
                      <span>Supporting Evidence</span>
                      <span className="font-mono text-xs">Confidence: {(risk.confidenceScore * 100).toFixed(0)}%</span>
                    </AlertTitle>
                    <AlertDescription>
                      <blockquote className="mt-2 border-l-2 pl-4 italic text-muted-foreground">
                        "{risk.supportingEvidence}"
                      </blockquote>
                    </AlertDescription>
                  </Alert>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        ) : (
          <div className="flex items-center justify-center rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">
            <p>No significant risks identified.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
