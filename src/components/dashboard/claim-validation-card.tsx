'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { validateSingleClaimAction } from '@/app/actions';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { CheckCircle, XCircle, AlertCircle, FileCheck, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { ValidatedClaim } from '@/lib/types';
import { Separator } from '../ui/separator';

interface ClaimValidationCardProps {
  claims: ValidatedClaim[] | null;
}

const manualClaimSchema = z.object({
  claim: z.string().min(10, "Please enter a claim to validate (minimum 10 characters)."),
});

const ValidationIcon = ({ validation }: { validation: ValidatedClaim['validation'] }) => {
  switch (validation) {
    case 'Verified':
      return <CheckCircle className="h-4 w-4 text-green-500" />;
    case 'Contradicted':
      return <XCircle className="h-4 w-4 text-red-500" />;
    case 'Inconclusive':
      return <AlertCircle className="h-4 w-4 text-amber-500" />;
    default:
      return null;
  }
};

const getBadgeVariant = (validation: ValidatedClaim['validation']) => {
    switch (validation) {
        case 'Verified':
            return 'default';
        case 'Contradicted':
            return 'destructive';
        case 'Inconclusive':
            return 'secondary';
        default:
            return 'outline';
    }
}

export default function ClaimValidationCard({ claims: initialClaims }: ClaimValidationCardProps) {
  const [allClaims, setAllClaims] = useState<ValidatedClaim[]>(initialClaims || []);
  const [isManualLoading, setIsManualLoading] = useState(false);
  const { toast } = useToast();

   const form = useForm<{ claim: string }>({
    resolver: zodResolver(manualClaimSchema),
    defaultValues: {
      claim: "",
    },
  });

  const handleManualSubmit = async (values: { claim: string }) => {
    setIsManualLoading(true);
    try {
      const result = await validateSingleClaimAction(values.claim);
      setAllClaims(prevClaims => [result, ...prevClaims]);
      form.reset();
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Validation Failed",
        description: "There was an error validating your claim. Please try again.",
      });
    } finally {
      setIsManualLoading(false);
    }
  };


  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileCheck className="text-primary" />
          <span>Claim Validation & Authenticity</span>
        </CardTitle>
        <CardDescription>AI-powered fact-checking of key claims against public web data.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleManualSubmit)} className="space-y-4">
             <FormField
              control={form.control}
              name="claim"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>On-Demand Fact-Check</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Enter a specific claim to validate, e.g., 'Our revenue grew 300% last quarter.'"
                      {...field}
                      disabled={isManualLoading}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isManualLoading}>
               {isManualLoading ? 'Validating...' : <><Wand2 className="mr-2 h-4 w-4" /> Validate Claim</>}
            </Button>
          </form>
        </Form>

        <Separator className="my-6" />

        {allClaims && allClaims.length > 0 ? (
          <Accordion type="single" collapsible className="w-full" defaultValue="item-0">
            {allClaims.map((item, index) => (
              <AccordionItem value={`item-${index}`} key={index}>
                <AccordionTrigger>
                  <div className="flex w-full items-center justify-between pr-4">
                     <span className="flex-1 text-left text-sm">{item.claim}</span>
                     <Badge variant={getBadgeVariant(item.validation)}>
                        <ValidationIcon validation={item.validation} />
                        <span className="ml-2">{item.validation}</span>
                    </Badge>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <Alert>
                    <AlertTitle>Reasoning</AlertTitle>
                    <AlertDescription>
                        <p className="mb-2">{item.reasoning}</p>
                        <h3 className="font-semibold mt-4">Supporting Evidence</h3>
                         <blockquote className="mt-2 border-l-2 pl-4 italic text-muted-foreground">
                            "{item.evidence}"
                        </blockquote>
                    </AlertDescription>
                  </Alert>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        ) : (
          <div className="flex items-center justify-center p-8 text-center text-sm text-muted-foreground">
            <p>No claims were validated.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
