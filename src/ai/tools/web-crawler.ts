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
        description: 'Performs a web search for a given query and returns a summary of the most relevant results. Be specific in your queries.',
        inputSchema: z.object({
            query: z.string().describe('The precise search query.'),
        }),
        outputSchema: z.object({
            results: z.string().describe('A summary of the top search results, including sources if available.'),
        }),
    },
    async ({ query }) => {
        console.log(`[WebSearch Tool] Performing mock search for: "${query}"`);
        
        // Mock logic to return more specific results based on query keywords
        const lowerCaseQuery = query.toLowerCase();
        if (lowerCaseQuery.includes('revenue') || lowerCaseQuery.includes('arr')) {
             return {
                results: `[Mock Search Result for "${query}"]: Financial data aggregation service "DataFind" reports the company's last reported ARR was $12M in Q2 2023. TechCrunch articles confirm a Series B funding round but do not state specific revenue numbers. The company's own press releases claim "triple-digit year-over-year growth."`
            };
        }
        if (lowerCaseQuery.includes('market size') || lowerCaseQuery.includes('tam')) {
             return {
                results: `[Mock Search Result for "${query}"]: A Gartner 2023 report sizes the target market at $50 billion annually, with a projected CAGR of 15%. A competing analysis from Forrester suggests a more conservative $35 billion market size.`
            };
        }
        if (lowerCaseQuery.includes('patented') || lowerCaseQuery.includes('proprietary')) {
            return {
                results: `[Mock Search Result for "${query}"]: A search of the USPTO database shows a patent filed under the company's name for a "Decentralized data processing method," patent #11,234,567. The lead inventor is listed as Dr. Evelyn Reed.`
            }
        }
         if (lowerCaseQuery.includes('team') || lowerCaseQuery.includes('ceo') || lowerCaseQuery.includes('founder')) {
            return {
                results: `[Mock Search Result for "${query}"]: LinkedIn profile for the CEO confirms previous role as a Senior Product Manager at Google. Forbes 30 Under 30 list from 2022 includes the CTO.`
            }
        }

        return {
            results: `[Mock Search Result for "${query}"]: Based on public sources and news articles, the claim appears plausible. Key market trends support the general direction, but specific figures could not be independently verified from top-tier sources. More due diligence is required.`
        };
    }
);
