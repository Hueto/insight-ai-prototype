import { z } from 'zod';

const RiskIndicatorSchema = z.object({
  indicator: z.string().describe('The specific risk indicator identified.'),
  confidenceScore: z
    .number()
    .describe(
      'A score between 0 and 1 representing the confidence in the risk indicator being valid.'
    ),
  supportingEvidence: z
    .string()
    .describe(
      'A short snippet from the input data that supports the risk indicator.'
    ),
});

export type RiskIndicator = z.infer<typeof RiskIndicatorSchema>;

export const CompareStartupToPeersInputSchema = z.object({
  companyDescription: z
    .string()
    .describe('A description of the startup to be benchmarked.'),
  sector: z.string().describe('The sector of the startup.'),
  financialData: z.string().describe('Financial data of the startup.'),
  tractionData: z.string().describe('Traction data of the startup.'),
});
export type CompareStartupToPeersInput = z.infer<typeof CompareStartupToPeersInputSchema>;

export const GenerateInvestorRecommendationsInputSchema = z.object({
  teamWeight: z
    .number()
    .min(0)
    .max(1)
    .describe('Weighting for the evaluation of the team (0 to 1).'),
  marketWeight: z
    .number()
    .min(0)
    .max(1)
    .describe('Weighting for the market opportunity (0 to 1).'),
  productWeight: z
    .number()
    .min(0)
    .max(1)
    .describe('Weighting for the product or service (0 to 1).'),
  financialsWeight: z
    .number()
    .min(0)
    .max(1)
    .describe('Weighting for the financial performance (0 to 1).'),
  dealNotes: z.string().describe('Deal notes summarizing the startup.'),
});

export type GenerateInvestorRecommendationsInput = z.infer<typeof GenerateInvestorRecommendationsInputSchema>;

export const ExtractTextFromDocumentInputSchema = z.object({
  docDataUri: z.string().describe("A document file as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."),
});
export type ExtractTextFromDocumentInput = z.infer<typeof ExtractTextFromDocumentInputSchema>;


export const ExtractTextOutputSchema = z.object({
  text: z.string().describe('The extracted text from the document.'),
});
export type ExtractTextOutput = z.infer<typeof ExtractTextOutputSchema>;


export type AnalysisState = {
  dealNote: string | null;
  riskIndicators: RiskIndicator[] | null;
  benchmark: string | null;
  recommendation: { recommendation: string; reasoning: string } | null;
};
