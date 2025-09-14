'use server';

/**
 * @fileOverview Generates a deal note from ingested startup data.
 *
 * - generateAiDealNote - A function that generates a deal note.
 * - GenerateAiDealNoteInput - The input type for the generateAiDealNote function.
 * - GenerateAiDealNoteOutput - The return type for the generateAiDealNote function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAiDealNoteInputSchema = z.object({
  startupData: z.string().describe('Startup data in text format.'),
});
export type GenerateAiDealNoteInput = z.infer<typeof GenerateAiDealNoteInputSchema>;

const GenerateAiDealNoteOutputSchema = z.object({
  dealNote: z.string().describe('Generated deal note.'),
});
export type GenerateAiDealNoteOutput = z.infer<typeof GenerateAiDealNoteOutputSchema>;

export async function generateAiDealNote(input: GenerateAiDealNoteInput): Promise<GenerateAiDealNoteOutput> {
  return generateAiDealNoteFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAiDealNotePrompt',
  input: {schema: GenerateAiDealNoteInputSchema},
  output: {schema: GenerateAiDealNoteOutputSchema},
  prompt: `You are an experienced venture capitalist. Please generate a concise deal note based on the following startup data:\n\n{{startupData}}\n\nInclude key information such as team, market, product, and financials in the deal note.`,
});

const generateAiDealNoteFlow = ai.defineFlow(
  {
    name: 'generateAiDealNoteFlow',
    inputSchema: GenerateAiDealNoteInputSchema,
    outputSchema: GenerateAiDealNoteOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
