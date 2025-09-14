'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { validateSingleClaimAction } from '@/app/actions';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { CheckCircle, XCircle, AlertCircle, FileCheck, Send, Quote } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { ValidatedClaim } from '@/lib/types';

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
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileCheck className="text-primary" />
          <span>Claim Validation & Authenticity</span>
        </CardTitle>
        <CardDescription>AI-powered fact-checking of key claims against public web data.</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 space-y-4">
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
                    <AlertDescription className="space-y-4">
                        <p>{item.reasoning}</p>
                        <div>
                          <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold">
                            <Quote className="h-4 w-4" />
                            Supporting Evidence
                          </h3>
                          <blockquote className="border-l-2 pl-4 italic text-muted-foreground">
                            {item.evidence}
                          </blockquote>
                        </div>
                    </AlertDescription>
                  </Alert>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        ) : (
          <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">
            <p>Validated claims will appear here.</p>
          </div>
        )}
      </CardContent>
      <CardFooter className="border-t pt-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleManualSubmit)} className="w-full space-y-2">
             <FormField
              control={form.control}
              name="claim"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <div className="relative">
                      <Input 
                        placeholder="Validate a specific claim..." 
                        {...field} 
                        disabled={isManualLoading}
                        className="pr-12"
                      />
                      <Button 
                        type="submit" 
                        size="icon"
                        className="absolute right-1 top-1/2 h-8 w-8 -translate-y-1/2"
                        disabled={isManualLoading || !field.value}
                        aria-label="Validate Claim"
                      >
                        <Send className="h-4 w-4" />
                      </Button>
                    </div>
                  </FormControl>
                </FormItem>
              )}
            />
          </form>
        </Form>
      </CardFooter>
    </Card>
  );
}
