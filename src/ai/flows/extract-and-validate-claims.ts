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
  prompt: `You are a meticulous and skeptical fact-checker for a top-tier venture capital firm. Your sole job is to identify the most critical, verifiable, and business-impactful claims from a startup's data and then use the web search tool to validate them.

Here are your instructions:
1.  From the startup data, extract between 5 to 7 major, quantifiable claims. Prioritize claims related to: market size (TAM/SAM/SOM), revenue figures, user growth rates, customer acquisition cost (CAC), lifetime value (LTV), team members' past achievements (e.g., previous exits or roles at major companies), and patented or proprietary technology.
2.  For each extracted claim, formulate a precise search query and use the 'webSearch' tool to find corroborating or conflicting evidence. Be relentless in finding the ground truth.
3.  Based on the search results, classify each claim as 'Verified', 'Contradicted', or 'Inconclusive'.
4.  Provide a brief, direct, and evidence-based reasoning for your classification. Cite the source or finding from your search.
5.  Adopt a skeptical and objective tone. Do not give the startup the benefit of the doubt. Your reputation depends on your accuracy.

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
