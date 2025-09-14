'use server';
/**
 * @fileoverview Generates 5-year financial and market projections for a startup.
 *
 * - generateProjections - A function that handles the projection generation process.
 * - GenerateProjectionsInput - The input type for the function.
 * - GenerateProjectionsOutput - The return type for the function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { webSearch } from '@/ai/tools/web-crawler';

const GenerateProjectionsInputSchema = z.object({
  startupData: z.string().describe('The unstructured text data containing startup information.'),
});
export type GenerateProjectionsInput = z.infer<typeof GenerateProjectionsInputSchema>;

const ProjectionYearSchema = z.object({
    year: z.number().describe('The year of the projection (e.g., 2025).'),
    revenue: z.number().describe('Projected total revenue for the year.'),
    profit: z.number().describe('Projected profit (or loss, as a negative number) for the year.'),
});

const MarketProjectionYearSchema = z.object({
    year: z.number().describe('The year of the projection (e.g., 2025).'),
    marketSize: z.number().describe('Projected total addressable market (TAM) size in billions of USD.'),
});


const GenerateProjectionsOutputSchema = z.object({
  financialSummary: z.string().describe('A concise summary of the financial outlook and the assumptions made.'),
  financialProjections: z.array(ProjectionYearSchema).describe('An array of financial projections for the next 5 years.'),
  marketSummary: z.string().describe('A concise summary of the market growth outlook and the data sources.'),
  marketProjections: z.array(MarketProjectionYearSchema).describe('An array of market size projections for the next 5 years.'),
});
export type GenerateProjectionsOutput = z.infer<typeof GenerateProjectionsOutputSchema>;

export async function generateProjections(input: GenerateProjectionsInput): Promise<GenerateProjectionsOutput> {
  return generateProjectionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateProjectionsPrompt',
  input: { schema: GenerateProjectionsInputSchema },
  output: { schema: GenerateProjectionsOutputSchema },
  tools: [webSearch],
  prompt: `You are a senior financial analyst at a venture capital firm specializing in market forecasting. Your job is to create a realistic 5-year financial and market projection for a startup based on the data provided and external market research.

Instructions:
1.  **Analyze Startup Data:** Review the provided startup data to understand its business model, current traction (if any), and industry.
2.  **Conduct Market Research:** Use the 'webSearch' tool to find the Total Addressable Market (TAM) size, Compound Annual Growth Rate (CAGR), and general economic forecasts for the startup's specific industry. Formulate queries like "TAM for [industry]" or "CAGR for [industry]".
3.  **Generate Financial Projections:** Based on the startup data and your market research, create a 5-year financial forecast.
    *   Project annual revenue, profit, and loss.
    *   Be realistic. Early-stage startups often have high growth but also significant initial losses.
    *   Provide a brief 'financialSummary' explaining your key assumptions (e.g., "Assumes a 5% market capture by Year 5, with initial heavy R&D spending leading to losses for the first 3 years.").
4.  **Generate Market Projections:**
    *   Based on your web search for TAM and CAGR, create a 5-year market size projection.
    *   Provide a brief 'marketSummary' explaining the sources and data points for your projection (e.g., "Based on a 2023 Gartner report indicating a $50B market with a 15% CAGR.").
5.  **Output:** Return all data in a single, clean JSON object.

Startup Data:
{{{startupData}}}
`,
});

const generateProjectionsFlow = ai.defineFlow(
  {
    name: 'generateProjectionsFlow',
    inputSchema: GenerateProjectionsInputSchema,
    outputSchema: GenerateProjectionsOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
