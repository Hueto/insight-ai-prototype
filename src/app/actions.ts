"use server";

import { comprehensiveAnalysis } from '@/ai/flows/comprehensive-analysis';
import {
  generateInvestorRecommendations,
} from '@/ai/flows/generate-investor-recommendations';
import type { GenerateInvestorRecommendationsInput } from '@/lib/types';
import { extractTextFromDocument } from '@/ai/flows/extract-text-from-document';

export async function analyzeStartupData(startupData: string) {
  console.log("Entering analyzeStartupData function with combined text.");
  try {
    if (!startupData || !startupData.trim()) {
      console.log("No data to analyze after processing.");
      throw new Error("No data to analyze. Please provide text or upload a file.");
    }
    
    console.log("Combined data is ready for comprehensive analysis. Length:", startupData.length);
    console.log("Data Sent for Analysis:", startupData);

    const analysisResult = await comprehensiveAnalysis({ startupData: startupData });
    console.log("Comprehensive analysis successful.");

    return analysisResult;
  } catch (error) {
    console.error("Error in analyzeStartupData function:", error);
    throw new Error("Failed to analyze startup data.");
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
