"use server";

import { comprehensiveAnalysis } from '@/ai/flows/comprehensive-analysis';
import {
  generateInvestorRecommendations,
} from '@/ai/flows/generate-investor-recommendations';
import type { GenerateInvestorRecommendationsInput } from '@/lib/types';
import { extractTextFromDocument } from '@/ai/flows/extract-text-from-document';

export async function analyzeStartupData(text?: string, files?: { name: string; data: string; contentType: string }[]) {
  console.log("Entering analyzeStartupData function.");
  try {
    const dataParts: string[] = [];
    if (text && text.trim()) {
      dataParts.push(text);
    }

    console.log("Analyzing startup data. Files provided:", files?.length || 0);

    if (files && files.length > 0) {
      // Process files sequentially to avoid overwhelming the server
      for (const file of files) {
        const dataUri = `data:${file.contentType};base64,${file.data}`;
        console.log("Processing file:", file.name);
        try {
          const extractedText = await extractTextFromDocument({ docDataUri: dataUri });
          dataParts.push(extractedText.text);
          console.log("Successfully extracted text from:", file.name);
        } catch (error) {
          console.error(`Error extracting text from ${file.name}:`, error);
          // Continue to process other files even if one fails
        }
      }
    }

    const combinedData = dataParts.join('\n\n').trim();

    if (!combinedData) {
      console.log("No data to analyze after processing.");
      throw new Error("No data to analyze. Please provide text or upload a file.");
    }
    
    console.log("Combined data is ready for comprehensive analysis. Length:", combinedData.length);
    console.log("Data Sent for Analysis:", combinedData);

    const analysisResult = await comprehensiveAnalysis({ startupData: combinedData });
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
