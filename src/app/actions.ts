"use server";

import {
  generateAiDealNote,
} from '@/ai/flows/generate-ai-deal-note';
import {
  flagPotentialRiskIndicators,
} from '@/ai/flows/flag-potential-risk-indicators';
import {
  compareStartupToPeers,
} from '@/ai/flows/compare-startup-to-peers';
import {
  generateInvestorRecommendations,
} from '@/ai/flows/generate-investor-recommendations';
import type { CompareStartupToPeersInput, GenerateInvestorRecommendationsInput } from '@/lib/types';


export async function analyzeStartupData(rawData: string) {
  try {
    const [dealNoteResult, riskIndicatorsResult] = await Promise.all([
      generateAiDealNote({ startupData: rawData }),
      flagPotentialRiskIndicators({ data: rawData }),
    ]);

    return {
      dealNote: dealNoteResult.dealNote,
      riskIndicators: riskIndicatorsResult.riskIndicators,
    };
  } catch (error) {
    console.error("Error analyzing startup data:", error);
    throw new Error("Failed to analyze startup data.");
  }
}

export async function getPeerBenchmark(input: CompareStartupToPeersInput) {
    try {
        const result = await compareStartupToPeers(input);
        return result;
    } catch (error) {
        console.error("Error getting peer benchmark:", error);
        throw new Error("Failed to get peer benchmark.");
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
