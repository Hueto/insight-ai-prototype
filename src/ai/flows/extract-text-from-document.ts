'use server';

/**
 * @fileoverview Extracts text from a document.
 * 
 * - extractTextFromDocument - A function that handles document text extraction.
 * - ExtractTextOutput - The return type for the extractTextFromDocument function.
 */

import { ai } from '@/ai/genkit';
import { Document } from 'genkit';
import { ExtractTextOutputSchema, type ExtractTextOutput } from '@/lib/types';


export async function extractTextFromDocument(
  doc: Document
): Promise<ExtractTextOutput> {
  return extractTextFromDocumentFlow(doc);
}

const extractTextFromDocumentFlow = ai.defineFlow(
  {
    name: 'extractTextFromDocumentFlow',
    inputSchema: Document.schema,
    outputSchema: ExtractTextOutputSchema,
  },
  async (doc) => {
    const { output } = await ai.generate({
      prompt: [
        {
          text: 'Extract all the text from the following document. If the document is an image or audio file with speech, transcribe the speech.',
        },
        { media: doc.media! },
      ],
      output: {
        format: 'text',
      },
    });

    return { text: output!.text! };
  }
);
