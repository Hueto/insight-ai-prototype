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
  recommendation: z.enum(['Strong Pass', 'Leaning Pass', 'Leaning No', 'Hard No']).describe('The investor recommendation.'),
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
  prompt: `You are a decisive and experienced venture capital partner. Your task is to provide a clear investment recommendation based on the provided deal notes and investor-defined weightings.

Your recommendation must be one of the following: 'Strong Pass', 'Leaning Pass', 'Leaning No', 'Hard No'.

Analyze the deal notes provided. Then, apply the given weights to formulate your final decision. A high weight in an area means it is critically important to the investor. If the deal notes show weakness in a heavily weighted area, you should lean towards a 'No'. If the notes show strength in a heavily weighted area, you should lean towards a 'Pass'.

Your reasoning should be formal, concise, and directly justify your chosen recommendation by referencing how the startup performs against the weighted criteria.

Deal Notes:
{{{dealNotes}}}

Weightings:
Team: {{teamWeight}}
Market: {{marketWeight}}
Product: {{productWeight}}
Financials: {{financialsWeight}}

Provide your output as a clean JSON object with 'recommendation' and 'reasoning' fields.`,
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
