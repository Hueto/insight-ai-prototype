"use server";

import { comprehensiveAnalysis } from '@/ai/flows/comprehensive-analysis';
import {
  generateInvestorRecommendations,
} from '@/ai/flows/generate-investor-recommendations';
import type { GenerateInvestorRecommendationsInput } from '@/lib/types';
import { extractTextFromDocument } from '@/ai/flows/extract-text-from-document';

export async function analyzeStartupData(text?: string, files?: { name: string; data: string; contentType: string }[]) {
  try {
    const dataParts: string[] = [];
    if (text && text.trim()) {
      dataParts.push(text);
    }

    if (files && files.length > 0) {
      const fileProcessingPromises = files.map(file => {
        const dataUri = `data:${file.contentType};base64,${file.data}`;
        return extractTextFromDocument({ docDataUri: dataUri });
      });
      const extractedTexts = await Promise.all(fileProcessingPromises);
      dataParts.push(...extractedTexts.map(t => t.text));
    }

    const combinedData = dataParts.join('\n\n').trim();

    if (!combinedData) {
      // If after all processing, there's no data, we should not proceed.
      // Returning null or throwing an error are both valid options.
      // Let's throw an error to be more explicit.
      throw new Error("No data to analyze. Please provide text or upload a file.");
    }
    
    const analysisResult = await comprehensiveAnalysis({ startupData: combinedData });

    return analysisResult;
  } catch (error) {
    console.error("Error analyzing startup data:", error);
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
