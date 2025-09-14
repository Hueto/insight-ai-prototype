import { config } from 'dotenv';
config();

import '@/ai/flows/compare-startup-to-peers.ts';
import '@/ai/flows/flag-potential-risk-indicators.ts';
import '@/ai/flows/generate-investor-recommendations.ts';
import '@/ai/flows/generate-ai-deal-note.ts';