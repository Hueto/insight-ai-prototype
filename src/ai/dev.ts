'use server';
import { config } from 'dotenv';
config();

import '@/ai/flows/comprehensive-analysis.ts';
import '@/ai/flows/generate-investor-recommendations.ts';
import '@/ai/flows/extract-text-from-document.ts';
import '@/ai/flows/extract-and-validate-claims.ts';
import '@/ai/flows/extract-urls.ts';
import '@/ai/flows/validate-single-claim.ts';
import '@/ai/flows/benchmark-against-competitor.ts';
import '@/ai/flows/generate-projections.ts';
