'use server';
/**
 * @fileoverview Validates a single, specific claim using web search.
 * 
 * - validateSingleClaim - A function that handles the single claim validation process.
 * - ValidateSingleClaimInput - The input type for the function.
 * - ValidateSingleClaimOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { ValidatedClaimSchema } from '@/lib/types';
import { webSearch } from '@/ai/tools/web-crawler';

const ValidateSingleClaimInputSchema = z.object({
  claim: z.string().describe('The single claim to be validated.'),
});
export type ValidateSingleClaimInput = z.infer<typeof ValidateSingleClaimInputSchema>;

export type ValidateSingleClaimOutput = z.infer<typeof ValidatedClaimSchema>;

export async function validateSingleClaim(input: ValidateSingleClaimInput): Promise<ValidateSingleClaimOutput> {
  return validateSingleClaimFlow(input);
}

const prompt = ai.definePrompt({
  name: 'validateSingleClaimPrompt',
  input: { schema: ValidateSingleClaimInputSchema },
  output: { schema: ValidatedClaimSchema },
  tools: [webSearch],
  prompt: `You are a meticulous and skeptical fact-checker for a top-tier venture capital firm. Your task is to validate one specific claim.

Here are your instructions:
1.  Take the user-provided claim.
2.  Formulate a precise search query and use the 'webSearch' tool to find corroborating or conflicting evidence for this specific claim.
3.  Based on the search results, classify the claim as 'Verified', 'Contradicted', or 'Inconclusive'.
4.  Provide a brief, direct, and evidence-based reasoning for your classification.
5.  Return a single, complete JSON object for the validated claim.

Claim to Validate:
"{{{claim}}}"
`,
});

const validateSingleClaimFlow = ai.defineFlow(
  {
    name: 'validateSingleClaimFlow',
    inputSchema: ValidateSingleClaimInputSchema,
    outputSchema: ValidatedClaimSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
