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

    console.log("outside");
    if (files && files.length > 0) {
      // Process files sequentially to avoid overwhelming the server
      for (const file of files) {
        const dataUri = `data:${file.contentType};base64,${file.data}`;
        console.log("Processing file with Data URI:", dataUri.substring(0, 100) + '...');
        const extractedText = await extractTextFromDocument({ docDataUri: dataUri });
        dataParts.push(extractedText.text);
      }
    }

    const combinedData = dataParts.join('\n\n').trim();

    if (!combinedData) {
      throw new Error("No data to analyze. Please provide text or upload a file.");
    }
    
    console.log("Data being sent for analysis:\n---\n", combinedData, "\n---");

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
