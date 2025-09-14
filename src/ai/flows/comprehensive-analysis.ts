'use server';
/**
 * @fileOverview Performs a comprehensive analysis of a startup.
 *
 * - comprehensiveAnalysis - A function that handles the startup analysis process.
 * - ComprehensiveAnalysisInput - The input type for the comprehensiveAnalysis function.
 * - ComprehensiveAnalysisOutput - The return type for the comprehensiveAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {
  RiskIndicatorSchema,
  PeerBenchmarkSchema
} from '@/lib/types';

const ComprehensiveAnalysisInputSchema = z.object({
  startupData: z
    .string()
    .describe('The unstructured text data containing startup information (pitch decks, transcripts, etc.).'),
});
export type ComprehensiveAnalysisInput = z.infer<typeof ComprehensiveAnalysisInputSchema>;


const ComprehensiveAnalysisOutputSchema = z.object({
  dealNote: z.string().describe('Generated deal note.'),
  riskIndicators: z
    .array(RiskIndicatorSchema)
    .describe(
      'An array of risk indicators identified in the startup data, along with their confidence scores.'
    ),
  benchmarkingAnalysis: PeerBenchmarkSchema,
});
export type ComprehensiveAnalysisOutput = z.infer<typeof ComprehensiveAnalysisOutputSchema>;


export async function comprehensiveAnalysis(
  input: ComprehensiveAnalysisInput
): Promise<ComprehensiveAnalysisOutput> {
  return comprehensiveAnalysisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'comprehensiveAnalysisPrompt',
  input: {schema: ComprehensiveAnalysisInputSchema},
  output: {schema: ComprehensiveAnalysisOutputSchema},
  prompt: `You are an unflinching, blunt, and highly experienced venture capital analyst. Your job is to dissect startup data and provide a brutally honest assessment. Do not use pleasantries or hedge your statements.

Based on the data provided below, you must perform a comprehensive analysis and generate the following three components:

1.  **Deal Note:** A concise, direct summary of the startup. Cover the team, market, product, and financials. Be critical and to the point.
2.  **Risk Indicators:** Identify all potential risks. For each risk, provide a confidence score (0-1) and the exact supporting evidence from the data. Be thorough and merciless in your flagging of risks.
3.  **Peer Benchmarking:** Identify the top 5 direct competitors. For each competitor, provide a brief, hard-hitting analysis comparing the startup's key metrics (financials, traction, team experience) against them. State clearly where the startup wins and where it loses.

Startup Data:
{{{startupData}}}

Provide the output in a single, clean JSON object.
`,
});

const comprehensiveAnalysisFlow = ai.defineFlow(
  {
    name: 'comprehensiveAnalysisFlow',
    inputSchema: ComprehensiveAnalysisInputSchema,
    outputSchema: ComprehensiveAnalysisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
