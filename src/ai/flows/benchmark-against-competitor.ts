'use server';
/**
 * @fileoverview Benchmarks a startup against a single specified competitor.
 * 
 * - benchmarkAgainstCompetitor - A function that handles the single competitor benchmark process.
 * - BenchmarkAgainstCompetitorInput - The input type for the function.
 * - BenchmarkAgainstCompetitorOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { CompetitorSchema } from '@/lib/types';

const BenchmarkAgainstCompetitorInputSchema = z.object({
  startupData: z.string().describe('The unstructured text data containing startup information.'),
  competitorName: z.string().describe('The name of the single competitor to benchmark against.'),
});
export type BenchmarkAgainstCompetitorInput = z.infer<typeof BenchmarkAgainstCompetitorInputSchema>;

export type BenchmarkAgainstCompetitorOutput = z.infer<typeof CompetitorSchema>;

export async function benchmarkAgainstCompetitor(input: BenchmarkAgainstCompetitorInput): Promise<BenchmarkAgainstCompetitorOutput> {
  return benchmarkAgainstCompetitorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'benchmarkAgainstCompetitorPrompt',
  input: { schema: BenchmarkAgainstCompetitorInputSchema },
  output: { schema: CompetitorSchema },
  prompt: `You are an unflinching, blunt, and highly experienced venture capital analyst. Your job is to dissect startup data and provide a brutally honest assessment.

Based on the startup data provided, you must perform a head-to-head benchmark analysis against the single competitor specified.

1.  **Competitor Name:** {{{competitorName}}}
2.  **Analysis:** Provide a brief, hard-hitting analysis comparing the startup's key metrics (financials, traction, team experience) against this specific competitor. State clearly where the startup wins and where it loses. Do not use pleasantries or hedge your statements.

Startup Data:
{{{startupData}}}

Provide the output as a single JSON object.
`,
});

const benchmarkAgainstCompetitorFlow = ai.defineFlow(
  {
    name: 'benchmarkAgainstCompetitorFlow',
    inputSchema: BenchmarkAgainstCompetitorInputSchema,
    outputSchema: CompetitorSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
