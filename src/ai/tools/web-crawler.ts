'use server';

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import fetch from 'node-fetch';

export const crawlUrl = ai.defineTool(
    {
        name: 'crawlUrl',
        description: 'Fetches the text content of a given URL.',
        inputSchema: z.object({
            url: z.string().describe('The URL to crawl.'),
        }),
        outputSchema: z.object({
            content: z.string().describe('The text content of the URL.'),
        }),
    },
    async ({ url }) => {
        try {
            const response = await fetch(url);
            if (!response.ok) {
                return { content: `Error: Failed to fetch URL with status ${response.status}` };
            }
            const text = await response.text();
            // Basic HTML to text conversion
            const plainText = text.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
            return { content: plainText };
        } catch (error: any) {
            return { content: `Error: ${error.message}` };
        }
    }
);

export const webSearch = ai.defineTool(
    {
        name: 'webSearch',
        description: 'Performs a web search for a given query and returns the most relevant results.',
        inputSchema: z.object({
            query: z.string().describe('The search query.'),
        }),
        outputSchema: z.object({
            results: z.string().describe('A summary of the top search results.'),
        }),
    },
    async ({ query }) => {
        // This is a mock search. In a real application, you would integrate
        // with a real search API like Google Custom Search, Bing, etc.
        console.log(`[WebSearch Tool] Performing mock search for: "${query}"`);
        return {
            results: `[Mock Search Result for "${query}"]: Based on public sources, the claim appears to be plausible but requires further due diligence. Key market trends support the general direction, but specific figures could not be independently verified.`
        };
    }
);
