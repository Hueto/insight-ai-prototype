'use server';
/**
 * @fileOverview This file defines a Genkit flow for flagging potential risk indicators in startup data.
 *
 * The flow takes unstructured text data as input and uses an AI model to identify potential risk indicators,
 * providing a confidence score for each flagged risk.
 *
 * @exports `flagPotentialRiskIndicators` - The main function to trigger the risk flagging flow.
 * @exports `FlagPotentialRiskIndicatorsInput` - The input type for the `flagPotentialRiskIndicators` function.
 * @exports `FlagPotentialRiskIndicatorsOutput` - The output type for the `flagPotentialRiskIndicators` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FlagPotentialRiskIndicatorsInputSchema = z.object({
  data: z
    .string()
    .describe(
      'The unstructured text data containing startup information (pitch decks, transcripts, etc.).'
    ),
});
export type FlagPotentialRiskIndicatorsInput = z.infer<
  typeof FlagPotentialRiskIndicatorsInputSchema
>;

const RiskIndicatorSchema = z.object({
  indicator: z.string().describe('The specific risk indicator identified.'),
  confidenceScore: z
    .number()
    .describe(
      'A score between 0 and 1 representing the confidence in the risk indicator being valid.'
    ),
  supportingEvidence: z
    .string()
    .describe(
      'A short snippet from the input data that supports the risk indicator.'
    ),
});

const FlagPotentialRiskIndicatorsOutputSchema = z.object({
  riskIndicators: z
    .array(RiskIndicatorSchema)
    .describe(
      'An array of risk indicators identified in the startup data, along with their confidence scores.'
    ),
});
export type FlagPotentialRiskIndicatorsOutput = z.infer<
  typeof FlagPotentialRiskIndicatorsOutputSchema
>;

const flagPotentialRiskIndicatorsPrompt = ai.definePrompt({
  name: 'flagPotentialRiskIndicatorsPrompt',
  input: {schema: FlagPotentialRiskIndicatorsInputSchema},
  output: {schema: FlagPotentialRiskIndicatorsOutputSchema},
  prompt: `You are an AI-powered risk assessment tool for startup investments.
  Your task is to analyze the provided startup data and identify potential risk indicators.
  For each risk indicator, provide a confidence score between 0 and 1, and a snippet of supporting evidence from the data.

  Data: {{{data}}}

  Format your output as a JSON object with a "riskIndicators" array. Each element in the array should have the structure:
  {
    "indicator": "[Risk Indicator]",
    "confidenceScore": [Confidence Score (0-1)],
    "supportingEvidence": "[Snippet from data]"
  }
  `,
});

const flagPotentialRiskIndicatorsFlow = ai.defineFlow(
  {
    name: 'flagPotentialRiskIndicatorsFlow',
    inputSchema: FlagPotentialRiskIndicatorsInputSchema,
    outputSchema: FlagPotentialRiskIndicatorsOutputSchema,
  },
  async input => {
    const {output} = await flagPotentialRiskIndicatorsPrompt(input);
    return output!;
  }
);

export async function flagPotentialRiskIndicators(
  input: FlagPotentialRiskIndicatorsInput
): Promise<FlagPotentialRiskIndicatorsOutput> {
  return flagPotentialRiskIndicatorsFlow(input);
}
