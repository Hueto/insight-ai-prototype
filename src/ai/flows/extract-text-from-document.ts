'use server';

/**
 * @fileoverview Extracts text from a document.
 * 
 * - extractTextFromDocument - A function that handles document text extraction.
 * - ExtractTextFromDocumentInput - The input type for the extractTextFromDocument function.
 * - ExtractTextOutput - The return type for the extractTextFromDocument function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import {
  ExtractTextFromDocumentInputSchema,
  ExtractTextOutputSchema,
  type ExtractTextFromDocumentInput,
  type ExtractTextOutput,
} from '@/lib/types';


export async function extractTextFromDocument(
  input: ExtractTextFromDocumentInput
): Promise<ExtractTextOutput> {
  return extractTextFromDocumentFlow(input);
}

const prompt = ai.definePrompt({
    name: 'extractTextPrompt',
    input: { schema: ExtractTextFromDocumentInputSchema },
    output: { schema: ExtractTextOutputSchema },
    prompt: `You are a powerful text extraction service. Your job is to extract all text from the given file.
This could be a PDF, a Word document, a presentation, or an image. If the file is an audio or video file, transcribe the speech.

If you encounter a file format you do not natively support, analyze its raw data structure to extract the text content. For example, a .docx file is a zip archive containing XML files; extract the text from the relevant XML parts.

Document:
{{media url=docDataUri}}
`
});


const extractTextFromDocumentFlow = ai.defineFlow(
  {
    name: 'extractTextFromDocumentFlow',
    inputSchema: ExtractTextFromDocumentInputSchema,
    outputSchema: ExtractTextOutputSchema,
  },
  async (input) => {
    console.log('extractTextFromDocumentFlow received input:', input.docDataUri.substring(0, 100) + '...');
    const { output } = await prompt(input);
    return output!;
  }
);
