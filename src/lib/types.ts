import { z } from 'zod';

export const RiskIndicatorSchema = z.object({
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

export const CompetitorSchema = z.object({
  name: z.string().describe("The name of the competitor."),
  analysis: z.string().describe("A blunt, critical analysis comparing the startup to this competitor on key metrics."),
});
export type Competitor = z.infer<typeof CompetitorSchema>;

export const PeerBenchmarkSchema = z.object({
  introduction: z.string().describe("A brief, to-the-point introduction to the competitive landscape."),
  competitors: z.array(CompetitorSchema).describe("An array containing the top 5 competitors and their analysis.")
});
export type PeerBenchmark = z.infer<typeof PeerBenchmarkSchema>;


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

export const ValidatedClaimSchema = z.object({
  claim: z.string().describe('The specific claim being validated.'),
  evidence: z.string().describe('The evidence found from the web search.'),
  validation: z.enum(['Verified', 'Contradicted', 'Inconclusive']).describe('The result of the validation.'),
  reasoning: z.string().describe('Brief reasoning for the validation result.')
});
export type ValidatedClaim = z.infer<typeof ValidatedClaimSchema>;

export const FinancialProjectionSchema = z.object({
    year: z.number(),
    revenue: z.number(),
    profit: z.number(),
});
export type FinancialProjection = z.infer<typeof FinancialProjectionSchema>;

export const MarketProjectionSchema = z.object({
    year: z.number(),
    marketSize: z.number(),
});
export type MarketProjection = z.infer<typeof MarketProjectionSchema>;

export const GenerateProjectionsOutputSchema = z.object({
  financialSummary: z.string(),
  financialProjections: z.array(FinancialProjectionSchema),
  marketSummary: z.string(),
  marketProjections: z.array(MarketProjectionSchema),
});
export type GenerateProjectionsOutput = z.infer<typeof GenerateProjectionsOutputSchema>;


export type AnalysisState = {
  startupData: string | null;
  dealNote: string | null;
  riskIndicators: RiskIndicator[] | null;
  benchmark: PeerBenchmark | null;
  recommendation: {
    recommendation: string;
    reasoning: string;
    weights?: Omit<GenerateInvestorRecommendationsInput, 'dealNotes'>;
  } | null;
  claimValidation: ValidatedClaim[] | null;
};
