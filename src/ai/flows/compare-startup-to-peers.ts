'use server';
/**
 * @fileOverview Compares a startup against its peers using financial and traction data.
 *
 * - compareStartupToPeers - A function that handles the startup comparison process.
 * - CompareStartupToPeersInput - The input type for the compareStartupToPeers function.
 * - CompareStartupToPeersOutput - The return type for the compareStartupToPeers function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CompareStartupToPeersInputSchema = z.object({
  companyDescription: z
    .string()
    .describe('A description of the startup to be benchmarked.'),
  sector: z.string().describe('The sector of the startup.'),
  financialData: z.string().describe('Financial data of the startup.'),
  tractionData: z.string().describe('Traction data of the startup.'),
});
export type CompareStartupToPeersInput = z.infer<typeof CompareStartupToPeersInputSchema>;

const CompareStartupToPeersOutputSchema = z.object({
  benchmarkingAnalysis: z
    .string()
    .describe('An analysis comparing the startup to its peers.'),
});
export type CompareStartupToPeersOutput = z.infer<typeof CompareStartupToPeersOutputSchema>;

export async function compareStartupToPeers(
  input: CompareStartupToPeersInput
): Promise<CompareStartupToPeersOutput> {
  return compareStartupToPeersFlow(input);
}

const prompt = ai.definePrompt({
  name: 'compareStartupToPeersPrompt',
  input: {schema: CompareStartupToPeersInputSchema},
  output: {schema: CompareStartupToPeersOutputSchema},
  prompt: `You are an expert analyst specializing in comparing startups to their peers.

You will use financial and traction data to benchmark the startup against its competitors in the same sector.

Startup Description: {{{companyDescription}}}
Sector: {{{sector}}}
Financial Data: {{{financialData}}}
Traction Data: {{{tractionData}}}

Analyze the startup and provide a detailed benchmarking analysis, highlighting strengths and weaknesses compared to its peers. Focus on financial multiples, hiring data, and traction signals.`,
});

const compareStartupToPeersFlow = ai.defineFlow(
  {
    name: 'compareStartupToPeersFlow',
    inputSchema: CompareStartupToPeersInputSchema,
    outputSchema: CompareStartupToPeersOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
