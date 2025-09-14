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
import { extractTextFromDocument } from '@/ai/flows/extract-text-from-document';
import { Document } from 'genkit';


export async function analyzeStartupData(text?: string, files?: { data: string; contentType: string }[]) {
  try {
    let combinedData = text || '';

    if (files && files.length > 0) {
      const fileProcessingPromises = files.map(file => {
        const dataUri = `data:${file.contentType};base64,${file.data}`;
        return extractTextFromDocument(Document.fromData(dataUri, file.contentType));
      });
      const extractedTexts = await Promise.all(fileProcessingPromises);
      combinedData += '\n\n' + extractedTexts.map(t => t.text).join('\n\n');
    }
    
    const [dealNoteResult, riskIndicatorsResult] = await Promise.all([
      generateAiDealNote({ startupData: combinedData }),
      flagPotentialRiskIndicators({ data: combinedData }),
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
