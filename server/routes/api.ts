/**
 * WANTIVA Server-Side API Router
 * Endpoints for Data Source Registry, Search Grounding verification, and Platform Health
 */

import { Router, Request, Response } from 'express';
import { CURRENT_NEWS_SOURCES, FUTURE_CONTENT_SOURCES } from '../config/sources';
import {
  verifySearchGroundingStatus,
  executeSearchGroundingForSource
} from '../services/searchGroundingService';
import { collectAndProcessNews } from '../services/aiContentProcessor';
import {
  validateAndClassifyContent,
  ItemToValidate,
  FullValidationResult
} from '../services/contentValidationService';
import { wantivaDb, ImportResult, mapDbRowToNewsArticle } from '../services/databaseImportService';
import { backgroundSyncScheduler, SyncCycleResult } from '../services/backgroundSyncScheduler';
import { isGeminiConfigured } from '../services/geminiClient';
import { fetchNewsFromGNews, isGNewsConfigured } from '../services/gnewsService';
import { getLiveWeather, getLiveMarketsData, getIndianMarketStatus } from '../services/marketWeatherService';

const router = Router();

// Health Check
router.get('/health', (req: Request, res: Response) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    service: 'The Wantiva Server Engine',
    geminiConfigured: isGeminiConfigured(),
    gnewsConfigured: isGNewsConfigured()
  });
});

// ===================================================
// STEP 3: GNEWS API EXTERNAL SOURCE ENDPOINT
// ===================================================

/**
 * GET /api/news
 * Secure server-side gateway to GNews API (and verified fallback)
 * Keeps GNEWS_API_KEY strictly server-side.
 * 
 * Supports categories:
 * - India
 * - Telangana
 * - Andhra Pradesh
 * - Technology
 * - AI
 * - World
 * - Politics
 * - Business
 * - Science
 * - Sports
 * - Entertainment
 * - General / Breaking News
 * 
 * Query parameters:
 * - category: string
 * - search / q: string
 * - limit / max: number
 * - forceRefresh: boolean
 */
router.get('/news', async (req: Request, res: Response) => {
  try {
    const category = (req.query.category as string) || 'All';
    const search = (req.query.search as string) || (req.query.q as string) || '';
    const limit = req.query.limit ? parseInt(req.query.limit as string, 10) : 12;
    const forceRefresh = req.query.forceRefresh === 'true' || req.query.forceRefresh === '1';

    const result = await fetchNewsFromGNews({
      category,
      search,
      limit,
      forceRefresh
    });

    return res.json({
      success: result.success,
      count: result.count,
      source: result.source,
      isConfigured: result.isConfigured,
      category: result.category,
      query: result.queryUsed,
      timestamp: result.timestamp,
      message: result.message,
      articles: result.articles
    });
  } catch (error: any) {
    console.error('Error in GET /api/news:', error);
    return res.status(500).json({
      success: false,
      count: 0,
      source: 'error',
      isConfigured: isGNewsConfigured(),
      error: error.message || 'Internal server error while fetching news.',
      articles: []
    });
  }
});

// ===================================================
// LIVE GOOGLE APPS SCRIPT JSON FEED PROXY
// ===================================================
const LIVE_SHEET_NEWS_URL =
  'https://script.google.com/macros/s/AKfycbxxAHIRciQnNQdxAOWoSO5ybM0FG2GGr-1i4CVC-9JwiWclCCZEuZXyaZCP1pUSeoYF/exec';
const LIVE_SHEET_CACHE_TTL_MS = 30_000;

interface LiveSheetRawItem {
  ID: string;
  TITLE: string;
  SUMMARY: string;
  CONTENT: string;
  CATEGORY: string;
  publishedAt: string;
  imageUrl: string;
}

let liveSheetCache: { items: LiveSheetRawItem[]; fetchedAt: number } | null = null;

function toSafeHttpUrl(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  const trimmed = raw.trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return '';
  } catch {
    return '';
  }
}

function sanitizeSheetString(raw: unknown, maxLen: number): string {
  if (raw === null || raw === undefined) return '';
  return String(raw).replace(/\0/g, '').trim().slice(0, maxLen);
}

router.get('/live-sheet-news', async (req: Request, res: Response) => {
  try {
    const forceRefresh = req.query.forceRefresh === 'true' || req.query.forceRefresh === '1';

    if (
      !forceRefresh &&
      liveSheetCache &&
      Date.now() - liveSheetCache.fetchedAt < LIVE_SHEET_CACHE_TTL_MS
    ) {
      return res.json({
        success: true,
        count: liveSheetCache.items.length,
        source: 'google_apps_script',
        cached: true,
        timestamp: new Date(liveSheetCache.fetchedAt).toISOString(),
        items: liveSheetCache.items
      });
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10_000);

    let upstream: globalThis.Response;
    try {
      upstream = await fetch(LIVE_SHEET_NEWS_URL, {
        method: 'GET',
        headers: { Accept: 'application/json' },
        redirect: 'follow',
        signal: controller.signal
      });
    } finally {
      clearTimeout(timeout);
    }

    if (!upstream.ok) {
      return res.status(502).json({
        success: false,
        count: 0,
        source: 'error',
        error: `Upstream feed returned HTTP ${upstream.status}`,
        items: []
      });
    }

    const rawData: unknown = await upstream.json();
    if (!Array.isArray(rawData)) {
      return res.status(502).json({
        success: false,
        count: 0,
        source: 'error',
        error: 'Upstream feed did not return a JSON array.',
        items: []
      });
    }

    const items: LiveSheetRawItem[] = rawData
      .map((entry: any) => {
        if (!entry || typeof entry !== 'object') return null;
        const TITLE = sanitizeSheetString(entry.TITLE ?? entry.title, 400);
        if (!TITLE) return null;
        return {
          ID: sanitizeSheetString(entry.ID ?? entry.id, 120),
          TITLE,
          SUMMARY: sanitizeSheetString(entry.SUMMARY ?? entry.summary, 2000),
          CONTENT: sanitizeSheetString(entry.CONTENT ?? entry.content, 50_000),
          CATEGORY: sanitizeSheetString(entry.CATEGORY ?? entry.category, 60),
          publishedAt: sanitizeSheetString(entry.publishedAt ?? entry.PUBLISHED_AT, 80),
          imageUrl: toSafeHttpUrl(entry.imageUrl ?? entry.IMAGE_URL)
        };
      })
      .filter((item): item is LiveSheetRawItem => item !== null);

    liveSheetCache = { items, fetchedAt: Date.now() };

    return res.json({
      success: true,
      count: items.length,
      source: 'google_apps_script',
      cached: false,
      timestamp: new Date(liveSheetCache.fetchedAt).toISOString(),
      items
    });
  } catch (error: any) {
    console.error('Error in GET /api/live-sheet-news:', error?.message || error);
    return res.status(502).json({
      success: false,
      count: 0,
      source: 'error',
      error: 'Unable to reach live news feed right now.',
      items: []
    });
  }
});

// ===================================================
// STEP 8: LIVE DATABASE CONTENT SERVING APIS
// ===================================================

/**
 * 1. GET /api/articles
 * Returns live validated published articles from database
 * Supports category filtering, keyword search, region filtering, and sorting
 */
router.get('/articles', (req: Request, res: Response) => {
  try {
    const {
      category,
      search,
      region,
      onlyBreaking,
      onlyFeatured,
      onlyEditorsPick,
      limit,
      sort
    } = req.query;

    const dbRows = wantivaDb.getPublishedArticles({
      category: category as string,
      search: search as string,
      region: region as string,
      onlyBreaking: onlyBreaking === 'true' || onlyBreaking === '1',
      onlyFeatured: onlyFeatured === 'true' || onlyFeatured === '1',
      onlyEditorsPick: onlyEditorsPick === 'true' || onlyEditorsPick === '1',
      limit: limit ? parseInt(limit as string, 10) : undefined,
      sort: (sort as any) || 'newest'
    });

    const articles = dbRows.map(mapDbRowToNewsArticle);

    return res.json({
      success: true,
      count: articles.length,
      timestamp: new Date().toISOString(),
      articles
    });
  } catch (error: any) {
    console.error('Error in GET /api/articles:', error);
    return res.status(500).json({
      success: false,
      error: error.message || 'Error retrieving articles from database.'
    });
  }
});

/**
 * 2. GET /api/articles/:id
 * Retrieves single article by canonical ID or slug from live database
 */
router.get('/articles/:id', (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const dbRow = wantivaDb.findArticleByIdOrUrl(id, undefined, id);
    if (!dbRow || dbRow.status !== 'published') {
      return res.status(404).json({
        success: false,
        error: `Article with ID/slug "${id}" not found or not published.`
      });
    }

    const article = mapDbRowToNewsArticle(dbRow);
    return res.json({
      success: true,
      article
    });
  } catch (error: any) {
    console.error('Error in GET /api/articles/:id:', error);
    return res.status(500).json({
      success: false,
      error: error.message || 'Error retrieving article.'
    });
  }
});

/**
 * 3. GET /api/breaking-news
 * Returns live breaking news items from the database breaking_news collection
 */
router.get('/breaking-news', (req: Request, res: Response) => {
  try {
    const limit = req.query.limit ? parseInt(req.query.limit as string, 10) : 10;
    const dbRows = wantivaDb.getBreakingNews(limit);
    const breakingItems = dbRows.map((r) => ({
      id: r.id,
      text: r.text,
      category: r.category,
      timeAgo: r.time_ago,
      linkId: r.link_article_id,
      isUrgent: r.is_urgent,
      sourceName: r.source_name,
      sourceUrl: r.source_url,
      priority: r.priority
    }));

    return res.json({
      success: true,
      count: breakingItems.length,
      items: breakingItems
    });
  } catch (error: any) {
    console.error('Error in GET /api/breaking-news:', error);
    return res.status(500).json({
      success: false,
      error: error.message || 'Error retrieving breaking news.'
    });
  }
});

/**
 * 4. GET /api/markets
 * Returns live financial market indices (SENSEX, NIFTY 50, NIFTY IT, Gold, USD/INR)
 */
router.get('/markets', async (req: Request, res: Response) => {
  try {
    const marketPayload = await getLiveMarketsData();
    return res.json({
      success: true,
      count: marketPayload.indices.length,
      marketStatus: marketPayload.marketStatus,
      statusText: marketPayload.statusText,
      lastUpdated: marketPayload.lastUpdated,
      markets: marketPayload.indices
    });
  } catch (error: any) {
    console.error('Error in GET /api/markets:', error);
    return res.status(500).json({
      success: false,
      error: error.message || 'Error retrieving markets data.'
    });
  }
});

/**
 * 5. GET /api/weather
 * Returns live weather data for Hyderabad and Delhi
 */
router.get('/weather', async (req: Request, res: Response) => {
  try {
    const weatherData = await getLiveWeather();
    return res.json({
      success: true,
      weather: weatherData,
      timestamp: new Date().toISOString()
    });
  } catch (error: any) {
    console.error('Error in GET /api/weather:', error);
    return res.status(500).json({
      success: false,
      error: error.message || 'Error retrieving weather data.'
    });
  }
});

// Get Data Source Registry (Current News & Future Content Sources)
router.get('/sources/registry', (req: Request, res: Response) => {
  res.json({
    success: true,
    totalCurrentNewsSources: CURRENT_NEWS_SOURCES.length,
    totalFutureSources: FUTURE_CONTENT_SOURCES.length,
    currentNewsSources: CURRENT_NEWS_SOURCES,
    futureContentSources: FUTURE_CONTENT_SOURCES
  });
});

// Verify Google Search Grounding & API Readiness
router.get('/sources/status', (req: Request, res: Response) => {
  const status = verifySearchGroundingStatus();
  res.json({
    success: true,
    data: status
  });
});

// Diagnostic Search Grounding Probe (Server-Side Only)
router.post('/sources/test-grounding', async (req: Request, res: Response) => {
  try {
    const { sourceId, customQuery } = req.body;
    const source = CURRENT_NEWS_SOURCES.find((s) => s.id === sourceId) || CURRENT_NEWS_SOURCES[0];

    if (!isGeminiConfigured()) {
      return res.status(503).json({
        success: false,
        error: 'GEMINI_API_KEY is not configured. Configure it in Settings > Secrets.'
      });
    }

    const result = await executeSearchGroundingForSource(source, customQuery);
    return res.json({
      success: true,
      data: result
    });
  } catch (error: any) {
    console.error('Error executing Search Grounding diagnostic:', error);
    return res.status(500).json({
      success: false,
      error: error.message || 'Search Grounding diagnostic failed'
    });
  }
});

// STEP 4: AI News Collection & Processing Endpoint
router.post('/collect/news', async (req: Request, res: Response) => {
  try {
    const { query, category, region, language, freshnessMaxHours, enforceBreaking } = req.body;

    if (!query || typeof query !== 'string' || query.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Missing required "query" string parameter in request body.'
      });
    }

    if (!isGeminiConfigured()) {
      return res.status(503).json({
        success: false,
        error: 'GEMINI_API_KEY is not configured. Please set the secret in Settings > Secrets.'
      });
    }

    const result = await collectAndProcessNews({
      query: query.trim(),
      category,
      region,
      language,
      freshnessMaxHours: freshnessMaxHours ? parseInt(freshnessMaxHours, 10) : 24,
      enforceBreaking: Boolean(enforceBreaking)
    });

    return res.json(result);
  } catch (error: any) {
    console.error('Error in /api/collect/news:', error);
    return res.status(500).json({
      success: false,
      error: error.message || 'Internal error during news collection and processing.'
    });
  }
});

// STEP 4: Controlled Diagnostic Test Query Endpoint (e.g. "latest Nepal floods news")
router.post('/collect/test-query', async (req: Request, res: Response) => {
  try {
    const testQuery = req.body?.query || 'latest Nepal floods news';

    if (!isGeminiConfigured()) {
      return res.status(503).json({
        success: false,
        error: 'GEMINI_API_KEY is not configured. Please set the secret in Settings > Secrets.'
      });
    }

    const result = await collectAndProcessNews({
      query: testQuery,
      category: 'World',
      region: 'Global',
      language: 'en',
      freshnessMaxHours: 48
    });

    return res.json({
      testScenario: 'Step 4 Controlled News Grounding & Extraction Test',
      queryExecuted: testQuery,
      result
    });
  } catch (error: any) {
    console.error('Error in /api/collect/test-query:', error);
    return res.status(500).json({
      success: false,
      error: error.message || 'Controlled test query execution failed.'
    });
  }
});

// STEP 5: Content Validation & Duplicate Classification Endpoint
router.post('/validate/item', (req: Request, res: Response) => {
  try {
    const { candidate, existingCorpus, options } = req.body;
    if (!candidate) {
      return res.status(400).json({
        success: false,
        error: 'Missing required "candidate" content item in request body.'
      });
    }

    const validation = validateAndClassifyContent(candidate, existingCorpus || [], options || {});
    return res.json({
      success: true,
      validation
    });
  } catch (error: any) {
    console.error('Error in /api/validate/item:', error);
    return res.status(500).json({
      success: false,
      error: error.message || 'Error validating content item.'
    });
  }
});

// STEP 5: Complete Controlled Validation Test Suite Endpoint
router.post('/validate/test-suite', (req: Request, res: Response) => {
  try {
    const now = Date.now();

    // 1. Existing Corpus Item (Base event: Nepal floods initial report)
    const baseNepalFloodArticle: ItemToValidate = {
      id: 'art-nepal-floods-initial-001',
      title: 'Nepal Floods: Heavy Monsoon Inundates Kathmandu Valley Lowlands',
      slug: 'nepal-floods-heavy-monsoon-inundates-kathmandu',
      summary: 'Continuous monsoon rainfall in Nepal causes Bagmati river overflow, affecting settlements across the Kathmandu valley.',
      content: ['Torrential rains have raised water levels in the Bagmati and Koshi river systems in Nepal.'],
      category: 'World',
      location: 'Kathmandu, Nepal',
      language: 'en',
      sourceUrl: 'https://kathmandupost.com/news/monsoon-inundates-valley',
      sourceName: 'Kathmandu Post',
      sourceDomain: 'kathmandupost.com',
      publishedAt: '2 hours ago',
      publishedTimestamp: now - (2 * 60 * 60 * 1000), // 2 hours ago
      isBreaking: true
    };

    const corpus: ItemToValidate[] = [baseNepalFloodArticle];

    // TEST CASE 1: Identical article from the same source (Exact URL & Title match)
    const test1_ExactDuplicate: ItemToValidate = {
      id: 'art-nepal-floods-copy',
      title: 'Nepal Floods: Heavy Monsoon Inundates Kathmandu Valley Lowlands',
      summary: 'Continuous monsoon rainfall in Nepal causes Bagmati river overflow.',
      content: ['Torrential rains have raised water levels.'],
      category: 'World',
      location: 'Kathmandu, Nepal',
      language: 'en',
      sourceUrl: 'https://kathmandupost.com/news/monsoon-inundates-valley',
      sourceName: 'Kathmandu Post',
      publishedTimestamp: now - (2 * 60 * 60 * 1000)
    };

    // TEST CASE 2: Different source reporting the exact same event (High similarity cluster)
    const test2_DifferentSourceSameEvent: ItemToValidate = {
      id: 'art-nepal-floods-wire',
      title: 'Nepal floods: Heavy monsoon rains inundate Kathmandu valley lowlands',
      summary: 'Incessant monsoon rains trigger waterlogging and river overflow in Kathmandu low-lying areas.',
      content: ['Flooding reported across central Nepal river basins.'],
      category: 'World',
      location: 'Kathmandu, Nepal',
      language: 'en',
      sourceUrl: 'https://reuters.com/world/nepal-monsoon-rain-floods',
      sourceName: 'Reuters',
      publishedTimestamp: now - (1.5 * 60 * 60 * 1000)
    };

    // TEST CASE 3: Legitimate distinct update about the same ongoing event
    const test3_LegitimateEventUpdate: ItemToValidate = {
      id: 'art-nepal-floods-rescue-update',
      title: 'Nepal Floods: Military Rescue Operations Evacuate 500 Rescued From Inundated Districts',
      summary: 'Nepal Army and emergency teams deploy helicopters and boats to rescue stranded residents as death toll reaches 14.',
      content: ['Joint disaster response forces have evacuated 500 people across Lalitpur and Bhaktapur districts.'],
      category: 'World',
      location: 'Kathmandu, Nepal',
      language: 'en',
      sourceUrl: 'https://thehimalayantimes.com/nepal/rescue-operations-evacuate-hundreds',
      sourceName: 'The Himalayan Times',
      publishedTimestamp: now - (30 * 60 * 1000), // 30 mins ago
      isBreaking: true
    };

    // TEST CASE 4: Old / Stale article (e.g. from 2 weeks / 340 hours ago)
    const test4_StaleArticle: ItemToValidate = {
      id: 'art-nepal-floods-old',
      title: 'Monsoon Preparedness Protocol Announced for Nepal Hydrology Network',
      summary: 'Annual monsoon disaster advisory issued by the Department of Hydrology.',
      content: ['Officials outline early warning siren networks for monsoon season.'],
      category: 'World',
      location: 'Nepal',
      language: 'en',
      sourceUrl: 'https://kathmandupost.com/archives/monsoon-protocol-2025',
      sourceName: 'Kathmandu Post',
      publishedAt: 'August 10, 2026',
      publishedTimestamp: now - (14 * 24 * 60 * 60 * 1000), // 14 days ago
      isBreaking: true // Should be stripped by freshness logic
    };

    // TEST CASE 5: Missing mandatory source information
    const test5_MissingSourceInfo: ItemToValidate = {
      id: 'art-unverified-leak',
      title: 'Unverified Flash Flood Warnings Circulating on Social Feeds',
      summary: 'Social media posts suggest imminent river flooding without official meteorological confirmation.',
      category: 'World',
      language: 'en',
      sourceUrl: '', // Missing URL
      sourceName: '', // Missing Name
      publishedTimestamp: now
    };

    // TEST CASE 6: Real verified current Nepal floods news item
    const test6_CurrentNepalFloodsValid: ItemToValidate = {
      id: 'art-nepal-floods-verified-dispatch-2026',
      title: 'Nepal Disaster Management Mobilizes High-Alert Teams Across Koshi River Basin',
      slug: 'nepal-disaster-management-mobilizes-koshi-basin',
      summary: 'National Emergency Operation Centre activates emergency disaster response along flood-prone river catchments following red alert advisory.',
      content: [
        'The National Disaster Risk Reduction and Management Authority (NDRRMA) in Nepal placed district control centers on active alert.',
        'Continuous monitoring along major tributaries ensures timely evacuation notices for vulnerable riverine communities.'
      ],
      category: 'World',
      location: 'Kathmandu, Nepal',
      language: 'en',
      sourceUrl: 'https://risingnepaldaily.com/news/disaster-management-koshi-alert',
      sourceName: 'The Rising Nepal',
      sourceDomain: 'risingnepaldaily.com',
      sourceAttribution: 'Source: The Rising Nepal • Verified via Google Search Grounding',
      publishedAt: '45 minutes ago',
      publishedTimestamp: now - (45 * 60 * 1000),
      isBreaking: true,
      tags: ['#NepalFloods', '#DisasterAlert', '#KoshiBasin', '#WANTIVA'],
      aiSummary: {
        keyPoints: [
          'NDRRMA placed river basin monitoring teams on high alert.',
          'Emergency transit protocols and shelters coordinated for downstream zones.'
        ],
        credibilityScore: 97,
        factChecked: true
      }
    };

    const results = {
      test1_identical_same_source: validateAndClassifyContent(test1_ExactDuplicate, corpus),
      test2_different_source_same_event: validateAndClassifyContent(test2_DifferentSourceSameEvent, corpus),
      test3_legitimate_event_update: validateAndClassifyContent(test3_LegitimateEventUpdate, corpus),
      test4_stale_article: validateAndClassifyContent(test4_StaleArticle, corpus),
      test5_missing_source_info: validateAndClassifyContent(test5_MissingSourceInfo, corpus),
      test6_current_nepal_floods_valid: validateAndClassifyContent(test6_CurrentNepalFloodsValid, corpus)
    };

    return res.json({
      success: true,
      testSuite: 'WANTIVA Step 5 Content Validation & Duplicate Check Suite',
      testedAt: new Date().toISOString(),
      summary: {
        test1_status: results.test1_identical_same_source.status,
        test2_status: results.test2_different_source_same_event.status,
        test3_status: results.test3_legitimate_event_update.status,
        test4_status: results.test4_stale_article.status,
        test5_status: results.test5_missing_source_info.status,
        test6_status: results.test6_current_nepal_floods_valid.status
      },
      results
    });
  } catch (error: any) {
    console.error('Error executing validation test suite:', error);
    return res.status(500).json({
      success: false,
      error: error.message || 'Validation test suite execution failed.'
    });
  }
});

// ==========================================
// STEP 6: DATABASE AUTOMATIC IMPORT ENDPOINTS
// ==========================================

// 1. Single Item Automatic Import
router.post('/import/article', (req: Request, res: Response) => {
  try {
    const { candidate } = req.body;
    if (!candidate) {
      return res.status(400).json({
        success: false,
        error: 'Missing required "candidate" article item in request body.'
      });
    }

    const importResult: ImportResult = wantivaDb.processAndImport(candidate);
    return res.json({
      success: importResult.success,
      importResult
    });
  } catch (error: any) {
    console.error('Error in /api/import/article:', error);
    return res.status(500).json({
      success: false,
      error: error.message || 'Error processing database import.'
    });
  }
});

// 2. Database Stats & Audit Logs
router.get('/import/stats', (req: Request, res: Response) => {
  try {
    const stats = wantivaDb.getStats();
    const recentAuditLogs = wantivaDb.getRecentAuditLogs(15);
    return res.json({
      success: true,
      stats,
      recentAuditLogs
    });
  } catch (error: any) {
    console.error('Error in /api/import/stats:', error);
    return res.status(500).json({
      success: false,
      error: error.message || 'Error retrieving database stats.'
    });
  }
});

// 3. Controlled Step 6 End-to-End Test for "latest Nepal floods news"
router.post('/import/test-nepal-floods', async (req: Request, res: Response) => {
  try {
    const testQuery = 'latest Nepal floods news';
    const initialStats = wantivaDb.getStats();

    // Step 4: Collect / Structure candidate news item
    const candidateNepalArticle: ItemToValidate = {
      id: 'art-nepal-floods-step6-test',
      title: 'Nepal Floods: Emergency Operations Dispatched to Inundated River Basins',
      slug: 'nepal-floods-emergency-operations-dispatched',
      summary: 'Heavy monsoon precipitation triggered severe flooding across Koshi and Bagmati river basins in Nepal, activating regional emergency relief operations.',
      content: [
        'Disaster response teams and district authorities across Nepal mobilized search, rescue, and shelter units following intense monsoon rainfall.',
        'Hydrology departments issued safety notices for riverine lowlands while emergency food supplies were dispatched to affected transit points.'
      ],
      category: 'World',
      location: 'Kathmandu, Nepal',
      language: 'en',
      sourceUrl: 'https://kathmandupost.com/disasters/nepal-floods-emergency-operations-2026',
      sourceName: 'Kathmandu Post',
      sourceDomain: 'kathmandupost.com',
      sourceAttribution: 'Source: Kathmandu Post • Verified via Google Search Grounding',
      publishedAt: '35 minutes ago',
      publishedTimestamp: Date.now() - (35 * 60 * 1000), // 35 mins ago
      isBreaking: true,
      tags: ['#NepalFloods', '#DisasterRelief', '#Kathmandu', '#WANTIVA'],
      aiSummary: {
        keyPoints: [
          'Emergency disaster management teams deployed to active flood basins in Nepal.',
          'Meteorological alert active across Bagmati and Koshi river networks.',
          'Relief shelters organized for riverine communities.'
        ],
        credibilityScore: 97,
        factChecked: true
      }
    };

    // First Import Run (Should be VALID -> INSERTED into articles & breaking_news)
    const firstImportResult = wantivaDb.processAndImport(candidateNepalArticle);

    // Repeated Import Run (Should be VALID -> SKIPPED_IDEMPOTENT, verifying duplicate/idempotency protection)
    const repeatedImportResult = wantivaDb.processAndImport(candidateNepalArticle);

    // Attempt import of an Invalid item (Missing source URL) -> Should be REJECTED_INVALID
    const invalidCandidate: ItemToValidate = {
      id: 'art-unverified-test',
      title: 'Unverified rumor without URL',
      summary: 'Rumor text with missing mandatory source data.',
      sourceUrl: '',
      publishedTimestamp: Date.now()
    };
    const invalidImportResult = wantivaDb.processAndImport(invalidCandidate);

    // Verify stored record in database
    const storedArticle = wantivaDb.getArticleById(firstImportResult.recordId || candidateNepalArticle.id!);
    const finalStats = wantivaDb.getStats();

    return res.json({
      success: true,
      testName: 'Step 6 Database Automatic Import Verification',
      testQuery,
      pipelineVerification: {
        step4_collected_candidate: candidateNepalArticle.title,
        step5_validation_status: firstImportResult.validation.status,
        step6_first_import_operation: firstImportResult.operation,
        step6_repeated_import_operation: repeatedImportResult.operation,
        step6_invalid_item_operation: invalidImportResult.operation,
        duplicate_idempotency_protected: repeatedImportResult.operation === 'SKIPPED_IDEMPOTENT',
        target_table_used: firstImportResult.targetTable,
        stored_record_id: storedArticle?.id,
        stored_record_title: storedArticle?.title,
        stored_record_category: storedArticle?.category,
        stored_record_location: storedArticle?.location,
        stored_record_source_url: storedArticle?.source_url,
        stored_record_published_timestamp: storedArticle?.published_timestamp,
        stored_record_breaking_synced: storedArticle?.is_breaking,
        breaking_news_synced_id: firstImportResult.breakingNewsItem?.id
      },
      statsBefore: initialStats,
      statsAfter: finalStats,
      firstImportResult,
      repeatedImportResult,
      invalidImportResult,
      storedArticle
    });
  } catch (error: any) {
    console.error('Error in /api/import/test-nepal-floods:', error);
    return res.status(500).json({
      success: false,
      error: error.message || 'Error executing Nepal floods import test.'
    });
  }
});

// ===================================================
// STEP 7: AUTOMATIC SCHEDULING & BACKGROUND SYNC APIS
// ===================================================

// 1. Scheduler Status & Sync History
router.get('/sync/status', (req: Request, res: Response) => {
  try {
    const status = backgroundSyncScheduler.getSchedulerStatus();
    const history = backgroundSyncScheduler.getCycleHistory(10);
    const dbStats = wantivaDb.getStats();

    return res.json({
      success: true,
      scheduler: status,
      dbStats,
      recentCycles: history
    });
  } catch (error: any) {
    console.error('Error in /api/sync/status:', error);
    return res.status(500).json({
      success: false,
      error: error.message || 'Error fetching scheduler status.'
    });
  }
});

// 2. Manual Trigger of Background Sync Cycle
router.post('/sync/trigger', async (req: Request, res: Response) => {
  try {
    const { customQueries, forceCategory } = req.body;
    const cycleResult = await backgroundSyncScheduler.executeScheduledSyncCycle({
      customQueries,
      forceCategory
    });

    return res.json({
      success: cycleResult.status !== 'FAILED',
      cycleResult
    });
  } catch (error: any) {
    console.error('Error in /api/sync/trigger:', error);
    return res.status(500).json({
      success: false,
      error: error.message || 'Error executing sync trigger.'
    });
  }
});

// 3. Configure Scheduler (Interval, Start/Stop)
router.post('/sync/config', (req: Request, res: Response) => {
  try {
    const { intervalMinutes, action } = req.body;

    if (action === 'stop') {
      backgroundSyncScheduler.stopScheduler();
    } else if (action === 'start' || intervalMinutes) {
      backgroundSyncScheduler.startScheduler(intervalMinutes || 15);
    }

    const currentStatus = backgroundSyncScheduler.getSchedulerStatus();
    return res.json({
      success: true,
      scheduler: currentStatus
    });
  } catch (error: any) {
    console.error('Error in /api/sync/config:', error);
    return res.status(500).json({
      success: false,
      error: error.message || 'Error configuring scheduler.'
    });
  }
});

// 4. Controlled Step 7 End-to-End Test for "latest Nepal floods news"
router.post('/sync/test-nepal-floods', async (req: Request, res: Response) => {
  try {
    const testQuery = 'latest Nepal floods news';
    const beforeStats = wantivaDb.getStats();

    const candidateNepalArticle: ItemToValidate = {
      id: `art-nepal-floods-step7-sync-${Date.now()}`,
      title: 'Nepal Floods: Background Sync Dispatches Verified Real-Time Inundation Intelligence',
      summary: 'Heavy monsoon precipitation triggered severe flooding across Koshi and Bagmati river basins in Nepal, activating regional emergency relief operations.',
      content: [
        'KATHMANDU — Incessant monsoon rains over eastern and central Nepal have caused major rivers including Koshi, Narayani, and Bagmati to breach danger levels, inundating low-lying agricultural plains.',
        'The National Disaster Risk Reduction and Management Authority (NDRRMA) confirmed that emergency search and rescue teams have been deployed to assist marooned households.',
        'Hydrological monitoring stations recorded over 240mm of precipitation within 24 hours, prompting national authorities to issue high-priority flood alerts across adjacent downstream river corridors.'
      ],
      category: 'World',
      sourceUrl: 'https://kathmandupost.com/disasters/nepal-floods-step7-background-sync-2026',
      sourceName: 'Kathmandu Post',
      publishedAt: '12 minutes ago',
      publishedTimestamp: Date.now() - 12 * 60 * 1000,
      location: 'Kathmandu, Nepal',
      language: 'en',
      tags: ['#NepalFloods', '#DisasterRelief', '#BackgroundSync', '#WANTIVA'],
      imageUrl: 'https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=1200&q=80',
      isBreaking: true,
      aiSummary: {
        keyPoints: [
          'Koshi and Bagmati rivers breached critical flood thresholds following 240mm rainfall.',
          'National disaster management authority deployed specialized rapid rescue units.',
          'Automated background synchronization successfully verified and ingested the dispatch.'
        ],
        credibilityScore: 98,
        factChecked: true
      }
    };

    // Execute controlled sync cycle with test query through full pipeline:
    // SCHEDULE -> FETCH CURRENT CONTENT -> PROCESS -> VALIDATE -> DUPLICATE CHECK -> DATABASE IMPORT
    const cycleResult: SyncCycleResult = await backgroundSyncScheduler.executeScheduledSyncCycle({
      customQueries: [testQuery],
      candidateItems: [candidateNepalArticle],
      forceCategory: 'World'
    });

    const afterStats = wantivaDb.getStats();
    const schedulerStatus = backgroundSyncScheduler.getSchedulerStatus();

    return res.json({
      success: true,
      testName: 'Step 7 Automatic Background Sync Test',
      testQuery,
      pipelineVerification: {
        scheduled_cycle_id: cycleResult.syncId,
        cycle_status: cycleResult.status,
        duration_ms: cycleResult.durationMs,
        items_fetched: cycleResult.itemsFetched,
        items_valid: cycleResult.itemsValid,
        items_inserted: cycleResult.itemsInserted,
        items_updated: cycleResult.itemsUpdated,
        duplicates_rejected: cycleResult.duplicatesRejected,
        fresh_content_available: cycleResult.itemsInserted > 0 || cycleResult.itemsUpdated > 0,
        scheduler_running: schedulerStatus.isRunning,
        next_scheduled_run: schedulerStatus.nextScheduledRunAt
      },
      statsBefore: beforeStats,
      statsAfter: afterStats,
      cycleResult
    });
  } catch (error: any) {
    console.error('Error in /api/sync/test-nepal-floods:', error);
    return res.status(500).json({
      success: false,
      error: error.message || 'Error executing background sync test.'
    });
  }
});

// =========================================================================
// AI CREATION STUDIO API ENDPOINTS
// =========================================================================

// 1. AI Studio Health / Engine Configuration Info
router.get('/studio/health', (req: Request, res: Response) => {
  return res.json({
    success: true,
    geminiConfigured: isGeminiConfigured(),
    availableTools: [
      'image-generator',
      'video-creator',
      'writer',
      'voice-tts',
      'thumbnail-maker',
      'social-creator',
      'my-creations'
    ],
    models: {
      textAndReasoning: 'gemini-3.7-flash',
      imageGeneration: 'gemini-3.1-flash-lite-image',
      videoGeneration: 'veo-3.1-lite-generate-preview',
      voiceSynthesis: 'gemini-3.1-flash-tts-preview'
    },
    version: '2.5.0-studio'
  });
});

// 2. AI Image Generator
router.post('/studio/image/generate', async (req: Request, res: Response) => {
  try {
    const { generateStudioImage } = await import('../services/aiStudioCreationService');
    const result = await generateStudioImage(req.body);
    return res.json({ success: true, data: result });
  } catch (error: any) {
    console.error('Error generating AI studio image:', error);
    return res.status(400).json({
      success: false,
      error: error.message || 'Failed to generate studio image'
    });
  }
});

// 3. AI Video Creator - Start Job
router.post('/studio/video/generate', async (req: Request, res: Response) => {
  try {
    const { startStudioVideo } = await import('../services/aiStudioCreationService');
    const job = await startStudioVideo(req.body);
    return res.json({ success: true, data: job });
  } catch (error: any) {
    console.error('Error starting video generation:', error);
    return res.status(400).json({
      success: false,
      error: error.message || 'Failed to initiate video generation'
    });
  }
});

// 3.1 AI Video Status Polling
router.get('/studio/video/status/:jobId', async (req: Request, res: Response) => {
  try {
    const { getStudioVideoJobStatus } = await import('../services/aiStudioCreationService');
    const job = await getStudioVideoJobStatus(req.params.jobId, req.query.operationName as string);
    return res.json({ success: true, data: job });
  } catch (error: any) {
    console.error('Error fetching video job status:', error);
    return res.status(404).json({
      success: false,
      error: error.message || 'Video job not found'
    });
  }
});

// 3.2 AI Video Status POST Poll (Matches standard Veo SDK pattern)
router.post('/studio/video/status', async (req: Request, res: Response) => {
  try {
    const { operationName, jobId } = req.body;
    const { getStudioVideoJobStatus } = await import('../services/aiStudioCreationService');
    const job = await getStudioVideoJobStatus(jobId || 'vid-active', operationName);
    return res.json({ success: true, done: job.status === 'completed', data: job });
  } catch (error: any) {
    console.error('Error checking video status:', error);
    return res.status(400).json({
      success: false,
      error: error.message || 'Error checking video status'
    });
  }
});

// 4. AI Writer / Article & Script Generator
router.post('/studio/writer/generate', async (req: Request, res: Response) => {
  try {
    const { generateStudioWriter } = await import('../services/aiStudioCreationService');
    const result = await generateStudioWriter(req.body);
    return res.json({ success: true, data: result });
  } catch (error: any) {
    console.error('Error generating studio article/script:', error);
    return res.status(400).json({
      success: false,
      error: error.message || 'Failed to generate text content'
    });
  }
});

// 5. AI Voice & TTS Generator
router.post('/studio/voice/generate', async (req: Request, res: Response) => {
  try {
    const { generateStudioVoice } = await import('../services/aiStudioCreationService');
    const result = await generateStudioVoice(req.body);
    return res.json({ success: true, data: result });
  } catch (error: any) {
    console.error('Error generating studio voice:', error);
    return res.status(400).json({
      success: false,
      error: error.message || 'Failed to synthesize voice audio'
    });
  }
});

// 6. AI Thumbnail Generator
router.post('/studio/thumbnail/generate', async (req: Request, res: Response) => {
  try {
    const { generateStudioThumbnail } = await import('../services/aiStudioCreationService');
    const result = await generateStudioThumbnail(req.body);
    return res.json({ success: true, data: result });
  } catch (error: any) {
    console.error('Error generating studio thumbnail:', error);
    return res.status(400).json({
      success: false,
      error: error.message || 'Failed to generate thumbnail graphic'
    });
  }
});

// 7. AI Social Media Creator
router.post('/studio/social/generate', async (req: Request, res: Response) => {
  try {
    const { generateStudioSocial } = await import('../services/aiStudioCreationService');
    const result = await generateStudioSocial(req.body);
    return res.json({ success: true, data: result });
  } catch (error: any) {
    console.error('Error generating studio social campaign:', error);
    return res.status(400).json({
      success: false,
      error: error.message || 'Failed to generate social campaign'
    });
  }
});

// 8. My Creations Store Endpoints
router.get('/studio/creations', async (req: Request, res: Response) => {
  try {
    const { getAllCreations } = await import('../services/aiStudioCreationService');
    const items = getAllCreations();
    return res.json({ success: true, count: items.length, data: items });
  } catch (error: any) {
    console.error('Error fetching studio creations:', error);
    return res.status(500).json({
      success: false,
      error: error.message || 'Failed to retrieve creations'
    });
  }
});

router.post('/studio/creations', async (req: Request, res: Response) => {
  try {
    const { saveCreation } = await import('../services/aiStudioCreationService');
    const saved = saveCreation(req.body);
    return res.json({ success: true, data: saved });
  } catch (error: any) {
    console.error('Error saving studio creation:', error);
    return res.status(400).json({
      success: false,
      error: error.message || 'Failed to save creation'
    });
  }
});

router.delete('/studio/creations/:id', async (req: Request, res: Response) => {
  try {
    const { deleteCreation } = await import('../services/aiStudioCreationService');
    const deleted = deleteCreation(req.params.id);
    return res.json({ success: true, deleted });
  } catch (error: any) {
    console.error('Error deleting studio creation:', error);
    return res.status(400).json({
      success: false,
      error: error.message || 'Failed to delete creation'
    });
  }
});

// =========================================================================
// EDITORIAL CONTACT INQUIRY ENDPOINT (en.wantiva.in)
// =========================================================================
interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: string;
}

const contactInquiries: ContactInquiry[] = [];

router.post('/contact', (req: Request, res: Response) => {
  try {
    const rawName = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
    const rawEmail = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
    const rawSubject = typeof req.body?.subject === 'string' ? req.body.subject.trim() : 'General Inquiry';
    const rawMessage = typeof req.body?.message === 'string' ? req.body.message.trim() : '';

    if (!rawName || rawName.length < 2 || rawName.length > 100) {
      return res.status(400).json({
        success: false,
        error: 'Please enter your full name (2 to 100 characters).'
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!rawEmail || rawEmail.length > 150 || !emailRegex.test(rawEmail)) {
      return res.status(400).json({
        success: false,
        error: 'Please enter a valid email address.'
      });
    }

    if (!rawMessage || rawMessage.length < 10 || rawMessage.length > 3000) {
      return res.status(400).json({
        success: false,
        error: 'Please enter a message between 10 and 3000 characters.'
      });
    }

    const inquiry: ContactInquiry = {
      id: `inq-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: rawName,
      email: rawEmail,
      subject: rawSubject.slice(0, 120),
      message: rawMessage,
      submittedAt: new Date().toISOString()
    };

    contactInquiries.unshift(inquiry);
    if (contactInquiries.length > 200) {
      contactInquiries.pop();
    }

    return res.status(201).json({
      success: true,
      referenceId: inquiry.id,
      submittedAt: inquiry.submittedAt,
      message: 'Your message has been received by The Wantiva editorial desk.'
    });
  } catch (error: any) {
    console.error('Error in POST /api/contact:', error);
    return res.status(500).json({
      success: false,
      error: 'Unable to submit your message right now. Please email pathimoram@gmail.com directly.'
    });
  }
});

export default router;
