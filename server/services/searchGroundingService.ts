/**
 * Google Search Grounding Service for Real-Time News Discovery & Extraction
 * Utilizes @google/genai SDK with Search Grounding tools for live web information.
 */

import { getGeminiClient, isGeminiConfigured } from './geminiClient';
import { NewsSourceDefinition, CURRENT_NEWS_SOURCES } from '../config/sources';
import { ArticleDbRow } from '../../src/types/databaseSchema';
import { CategoryType, LanguageCode } from '../../src/types/news';

export interface GroundedSearchResultItem {
  id: string; // Unique deterministic hash/id
  searchQuery: string;
  sourceUrl: string;
  sourceDomain: string;
  sourceName: string;
  articleTitle: string;
  originalPublishedAt: string;
  publishedTimestamp: number;
  retrievedAt: string;
  category: CategoryType;
  subCategory?: string;
  location?: string;
  language: LanguageCode;
  summary: string;
  content: string[];
  keyPoints: string[];
  credibilityScore: number;
  sentiment: 'Objective' | 'Positive' | 'Analytical' | 'Critical';
  factChecked: boolean;
  readingDifficulty: 'Easy' | 'Intermediate' | 'Deep Dive';
  tags: string[];
  imageUrl: string;
  imageCaption?: string;
  status: 'published' | 'draft' | 'pending_review';
  groundingSources: Array<{
    title: string;
    url: string;
  }>;
}

export interface SearchGroundingVerificationResult {
  isConfigured: boolean;
  engine: 'GoogleGenAI + Google Search Grounding';
  model: string;
  configuredSourcesCount: number;
  sampleSource: {
    id: string;
    name: string;
    category: string;
    freshnessMaxHours: number;
  };
  supportedCategories: string[];
}

/**
 * Generates a deterministic unique ID based on canonical source URL or title
 */
export function generateArticleGuid(sourceUrl: string, title: string): string {
  const cleanUrl = sourceUrl ? sourceUrl.replace(/^https?:\/\//, '').replace(/\/$/, '') : '';
  const cleanTitle = title.toLowerCase().replace(/[^a-z0-9]/g, '-').slice(0, 50);
  const hash = Math.abs(
    (cleanUrl + cleanTitle).split('').reduce((acc, char) => (acc << 5) - acc + char.charCodeAt(0), 0)
  ).toString(36);
  return `art-gnd-${cleanTitle.slice(0, 24)}-${hash}`;
}

/**
 * Checks service configuration and connectivity readiness
 */
export function verifySearchGroundingStatus(): SearchGroundingVerificationResult {
  return {
    isConfigured: isGeminiConfigured(),
    engine: 'GoogleGenAI + Google Search Grounding',
    model: 'gemini-3.7-flash',
    configuredSourcesCount: CURRENT_NEWS_SOURCES.length,
    sampleSource: {
      id: CURRENT_NEWS_SOURCES[0].id,
      name: CURRENT_NEWS_SOURCES[0].name,
      category: CURRENT_NEWS_SOURCES[0].category,
      freshnessMaxHours: CURRENT_NEWS_SOURCES[0].freshnessMaxHours
    },
    supportedCategories: CURRENT_NEWS_SOURCES.map((s) => s.category)
  };
}

/**
 * Core Google Search Grounding Execution Function
 * Retrieves verified current news using Google Search Grounding via @google/genai
 */
export async function executeSearchGroundingForSource(
  source: NewsSourceDefinition,
  customQuery?: string
): Promise<{
  queryUsed: string;
  retrievedAt: string;
  rawText: string;
  groundingChunks: Array<{ title: string; uri: string }>;
  searchQueries: string[];
}> {
  if (!isGeminiConfigured()) {
    throw new Error('GEMINI_API_KEY is not configured on the server. Please check the Secrets panel.');
  }

  const ai = getGeminiClient();
  const query = customQuery || source.primarySearchQueries[0];
  const nowUtc = new Date().toISOString();
  const nowIst = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

  const prompt = `Current Date/Time: ${nowUtc} (IST: ${nowIst})
Focus Beat / Category: ${source.category}
Target Region: ${source.region || 'India'}
Target Language: ${source.language === 'te' ? 'Telugu' : 'English'}
Maximum Freshness Window: Past ${source.freshnessMaxHours} hours only.

Search Query: "${query}"

CRITICAL INSTRUCTIONS FOR CURRENT NEWS RETRIEVAL:
1. Use Google Search grounding to retrieve ONLY genuine, recent, currently unfolding news articles published within the freshness window.
2. DO NOT hallucinate or use old cached stories from previous years/months as current news.
3. If an event occurred in the past, specify its exact historic date and mark it clearly; prefer today's active updates.
4. Extract the exact headline, original publication timestamp or relative time, authoritative reporting outlet (e.g. PIB, PTI, The Hindu, AP Info, Telangana Dept, Reuters), location/bureau, 3 core takeaway bullet points, and an objective summary.
5. Provide the structured overview of the top verified development.`;

  const candidateModels = ['gemini-2.5-flash', 'gemini-3.7-flash', 'gemini-3.6-flash', 'gemini-2.5-flash-lite'];
  let response: any = null;
  let lastError: any = null;

  for (const model of candidateModels) {
    try {
      response = await ai.models.generateContent({
        model: model,
        contents: prompt,
        config: {
          tools: [{ googleSearch: {} }]
        }
      });
      if (response) break;
    } catch (err) {
      lastError = err;
      await new Promise((res) => setTimeout(res, 800));
    }
  }

  if (!response && lastError) {
    throw lastError;
  }

  const rawText = response.text || '';
  const candidate = response.candidates?.[0];
  const groundingMetadata = candidate?.groundingMetadata;

  const groundingChunks: Array<{ title: string; uri: string }> = [];
  if (groundingMetadata?.groundingChunks) {
    for (const chunk of groundingMetadata.groundingChunks) {
      if (chunk.web?.uri) {
        groundingChunks.push({
          title: chunk.web.title || '',
          uri: chunk.web.uri
        });
      }
    }
  }

  const searchQueries: string[] = groundingMetadata?.webSearchQueries || [query];

  return {
    queryUsed: query,
    retrievedAt: nowUtc,
    rawText,
    groundingChunks,
    searchQueries
  };
}
