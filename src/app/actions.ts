'use server';

import { comprehensiveAnalysis } from '@/ai/flows/comprehensive-analysis';
import {
  generateInvestorRecommendations,
} from '@/ai/flows/generate-investor-recommendations';
import type { GenerateInvestorRecommendationsInput } from '@/lib/types';
import { extractAndValidateClaims } from '@/ai/flows/extract-and-validate-claims';
import { validateSingleClaim } from '@/ai/flows/validate-single-claim';
import { benchmarkAgainstCompetitor } from '@/ai/flows/benchmark-against-competitor';
import { generateProjections } from '@/ai/flows/generate-projections';


export async function analyzeStartupData(startupData: string) {
  try {
    if (!startupData || !startupData.trim()) {
      throw new Error("No data to analyze. Please provide text or upload a file.");
    }
    const analysisResult = await comprehensiveAnalysis({ startupData: startupData });
    return analysisResult;
  } catch (error) {
    console.error("Error in analyzeStartupData function:", error);
    throw new Error("Failed to analyze startup data.");
  }
}

export async function validateClaims(startupData: string) {
    try {
        if (!startupData || !startupData.trim()) {
            throw new Error("No data to validate. Please provide text or upload a file.");
        }
        const validationResult = await extractAndValidateClaims({ startupData });
        return validationResult;
    } catch (error) {
        console.error("Error in validateClaims function:", error);
        throw new Error("Failed to validate claims.");
    }
}

export async function getRecommendation(input: GenerateInvestorRecommendationsInput) {
    try {
        const result = await generateInvestorRecommendations(input);
        return result;
    } catch (error) {
        console.error("Error getting recommendation:", error);
        throw new Error("Failed to generate recommendation.");
    }
}

export async function validateSingleClaimAction(claim: string) {
    try {
        if (!claim || !claim.trim()) {
            throw new Error("No claim to validate. Please provide a claim.");
        }
        const validationResult = await validateSingleClaim({ claim });
        return validationResult;
    } catch (error) {
        console.error("Error in validateSingleClaimAction function:", error);
        throw new Error("Failed to validate the claim.");
    }
}

export async function benchmarkAgainstCompetitorAction(startupData: string, competitorName: string) {
    try {
        if (!startupData || !startupData.trim()) {
            throw new Error("No startup data provided for benchmarking.");
        }
        if (!competitorName || !competitorName.trim()) {
            throw new Error("No competitor name provided for benchmarking.");
        }
        const result = await benchmarkAgainstCompetitor({ startupData, competitorName });
        return result;
    } catch (error) {
        console.error("Error in benchmarkAgainstCompetitorAction function:", error);
        throw new Error("Failed to benchmark against the competitor.");
    }
}

export async function generateProjectionsAction(startupData: string) {
    try {
        if (!startupData || !startupData.trim()) {
            throw new Error("No startup data provided for generating projections.");
        }
        const result = await generateProjections({ startupData });
        return result;
    } catch (error) {
        console.error("Error in generateProjectionsAction function:", error);
        throw new Error("Failed to generate projections.");
    }
}
