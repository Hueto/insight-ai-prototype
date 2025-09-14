'use server';
/**
 * @fileoverview Extracts all URLs from a given block of text.
 * 
 * - extractUrls - Extracts URLs from text.
 * - ExtractUrlsInput - The input type for the function.
 * - ExtractUrlsOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const ExtractUrlsInputSchema = z.object({
  text: z.string(),
});
export type ExtractUrlsInput = z.infer<typeof ExtractUrlsInputSchema>;

const ExtractUrlsOutputSchema = z.object({
  urls: z.array(z.string().url()).describe('An array of URLs found in the text.'),
});
export type ExtractUrlsOutput = z.infer<typeof ExtractUrlsOutputSchema>;

export async function extractUrls(input: ExtractUrlsInput): Promise<ExtractUrlsOutput> {
  return extractUrlsFlow(input);
}

const prompt = ai.definePrompt({
    name: 'extractUrlsPrompt',
    input: { schema: ExtractUrlsInputSchema },
    output: { schema: ExtractUrlsOutputSchema },
    prompt: `Extract all fully-qualified URLs from the following text. Each URL must be a complete and valid URI, including the scheme (e.g., "https://"). Do not extract partial URLs like "www.example.com".

Text:
{{{text}}}`
});

const extractUrlsFlow = ai.defineFlow(
  {
    name: 'extractUrlsFlow',
    inputSchema: ExtractUrlsInputSchema,
    outputSchema: ExtractUrlsOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
