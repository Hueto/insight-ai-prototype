'use server';
/**
 * @fileOverview AI flow to generate investor-ready recommendations with customizable weightings.
 *
 * - generateInvestorRecommendations - A function that generates investor recommendations.
 * - GenerateInvestorRecommendationsInput - The input type for the generateInvestorRecommendations function.
 * - GenerateInvestorRecommendationsOutput - The return type for the generateInvestorRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateInvestorRecommendationsInputSchema = z.object({
  teamWeight: z
    .number()
    .min(0)
    .max(1)
    .describe('Weighting for the evaluation of the team (0 to 1).'),
  marketWeight: z
    .number()
    .min(0)
    .max(1)
    .describe('Weighting for the market opportunity (0 to 1).'),
  productWeight: z
    .number()
    .min(0)
    .max(1)
    .describe('Weighting for the product or service (0 to 1).'),
  financialsWeight: z
    .number()
    .min(0)
    .max(1)
    .describe('Weighting for the financial performance (0 to 1).'),
  dealNotes: z.string().describe('Deal notes summarizing the startup.'),
});

export type GenerateInvestorRecommendationsInput = z.infer<
  typeof GenerateInvestorRecommendationsInputSchema
>;

const GenerateInvestorRecommendationsOutputSchema = z.object({
  recommendation: z.string().describe('The investor recommendation.'),
  reasoning: z.string().describe('The reasoning behind the recommendation.'),
});

export type GenerateInvestorRecommendationsOutput = z.infer<
  typeof GenerateInvestorRecommendationsOutputSchema
>;

export async function generateInvestorRecommendations(
  input: GenerateInvestorRecommendationsInput
): Promise<GenerateInvestorRecommendationsOutput> {
  return generateInvestorRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateInvestorRecommendationsPrompt',
  input: {schema: GenerateInvestorRecommendationsInputSchema},
  output: {schema: GenerateInvestorRecommendationsOutputSchema},
  prompt: `You are an experienced venture capital investor.
Based on the following deal notes and the specified weightings for team, market, product, and financials, provide an investor recommendation and the reasoning behind it.

Deal Notes:
{{dealNotes}}

Weightings:
Team: {{teamWeight}}
Market: {{marketWeight}}
Product: {{productWeight}}
Financials: {{financialsWeight}}

Recommendation Format:
Recommendation: [Your Recommendation]
Reasoning: [Explanation of your reasoning, considering the deal notes and weightings]`,
});

const generateInvestorRecommendationsFlow = ai.defineFlow(
  {
    name: 'generateInvestorRecommendationsFlow',
    inputSchema: GenerateInvestorRecommendationsInputSchema,
    outputSchema: GenerateInvestorRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
