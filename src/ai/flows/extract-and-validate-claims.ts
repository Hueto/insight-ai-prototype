'use server';
/**
 * @fileoverview Extracts key claims from startup data and validates them using web search.
 * 
 * - extractAndValidateClaims - A function that handles the claim validation process.
 * - ExtractAndValidateClaimsInput - The input type for the function.
 * - ExtractAndValidateClaimsOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { ValidatedClaimSchema } from '@/lib/types';
import { webSearch } from '@/ai/tools/web-crawler';

const ExtractAndValidateClaimsInputSchema = z.object({
  startupData: z.string().describe('The unstructured text data containing startup information.'),
});
export type ExtractAndValidateClaimsInput = z.infer<typeof ExtractAndValidateClaimsInputSchema>;

const ExtractAndValidateClaimsOutputSchema = z.object({
  claims: z.array(ValidatedClaimSchema).describe('An array of key claims that have been fact-checked.'),
});
export type ExtractAndValidateClaimsOutput = z.infer<typeof ExtractAndValidateClaimsOutputSchema>;

export async function extractAndValidateClaims(input: ExtractAndValidateClaimsInput): Promise<ExtractAndValidateClaimsOutput> {
  return extractAndValidateClaimsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'extractAndValidateClaimsPrompt',
  input: { schema: ExtractAndValidateClaimsInputSchema },
  output: { schema: ExtractAndValidateClaimsOutputSchema },
  tools: [webSearch],
  prompt: `You are a meticulous fact-checker for a venture capital firm. Your job is to identify the most critical and verifiable claims from a startup's data and then use the web search tool to validate them.

Here are the rules:
1.  Identify 5-7 major, quantifiable claims from the startup data. Focus on market size, user growth, revenue numbers, team achievements, and unique technology claims.
2.  For each claim, formulate a precise query and use the 'webSearch' tool to find corroborating or conflicting information.
3.  Based on the search results, classify the claim as 'Verified', 'Contradicted', or 'Inconclusive'.
4.  Provide a brief, direct reasoning for your classification, citing the evidence found.
5.  Be skeptical and objective. Do not take the startup's claims at face value.

Startup Data:
{{{startupData}}}
`,
});

const extractAndValidateClaimsFlow = ai.defineFlow(
  {
    name: 'extractAndValidateClaimsFlow',
    inputSchema: ExtractAndValidateClaimsInputSchema,
    outputSchema: ExtractAndValidateClaimsOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
