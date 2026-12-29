/**
 * WANTIVA Frontend Live Data Service (Step 3: News API Integration & Step 8: Database)
 * Connects the React UI to the live server backend via:
 * - /api/news (GNews API live source with server-side secret key encapsulation)
 * - /api/articles (Verified database archive)
 * - /api/breaking-news (Breaking news ticker)
 * - /api/markets (Financial market ticker)
 * 
 * Features:
 * - Real external news API integration (GNews API)
 * - Short TTL in-memory caching with force-refresh
 * - Graceful loading, empty-state, and error handling
 * - Strict publication date/time and source attribution preservation
 */

import { NewsArticle, BreakingNewsItem, MarketIndex, CategoryType, CityWeatherData, LiveWeatherResponse } from '../types/news';
import { NEWS_ARTICLES, BREAKING_NEWS_ITEMS, MARKET_DATA } from '../data/newsData';
import {
  cleanEditorialText,
  normalizeToPortalCategory,
  resolveArticleImageUrl,
} from '../utils/editorialMedia';

interface CacheEntry<T> {
  data: T;
  cachedAt: number;
}

const CACHE_TTL_MS = 45000; // 45 seconds TTL for smooth navigation without burst network requests
const queryCache = new Map<string, CacheEntry<any>>();

export interface FetchArticlesOptions {
  category?: CategoryType | string;
  search?: string;
  region?: string;
  onlyBreaking?: boolean;
  onlyFeatured?: boolean;
  onlyEditorsPick?: boolean;
  limit?: number;
  sort?: 'newest' | 'views' | 'trending';
  forceRefresh?: boolean;
  useExternalNewsApi?: boolean;
}

export interface NewsApiResponse {
  success: boolean;
  count: number;
  source: 'gnews_api' | 'fallback_db' | 'error';
  isConfigured: boolean;
  category: string;
  query: string;
  timestamp: string;
  message?: string;
  articles: NewsArticle[];
}

/**
 * Sanitizes article array to guarantee all items have strictly unique IDs for React key rendering
 */
function ensureUniqueArticleIds(articles: NewsArticle[]): NewsArticle[] {
  const seenIds = new Set<string>();
  return articles.map((art, idx) => {
    let id = art.id;
    if (!id || seenIds.has(id)) {
      id = `${id || 'art'}-${idx}-${Math.random().toString(36).slice(2, 7)}`;
    }
    seenIds.add(id);
    return { ...art, id };
  });
}

/**
 * Direct fetch from /api/news (GNews API server endpoint)
 */
export async function getNewsFromApi(options: {
  category?: string;
  search?: string;
  limit?: number;
  forceRefresh?: boolean;
} = {}): Promise<NewsApiResponse> {
  const params = new URLSearchParams();
  if (options.category && options.category !== 'All') {
    params.append('category', options.category);
  }
  if (options.search) {
    params.append('search', options.search);
  }
  if (options.limit) {
    params.append('limit', options.limit.toString());
  }
  if (options.forceRefresh) {
    params.append('forceRefresh', 'true');
  }

  const url = `/api/news${params.toString() ? `?${params.toString()}` : ''}`;
  
  try {
    const res = await fetch(url, {
      headers: {
        'Accept': 'application/json'
      }
    });

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}: ${res.statusText}`);
    }

    const data: NewsApiResponse = await res.json();
    return data;
  } catch (err: any) {
    console.warn('[newsDataService] /api/news fetch failed:', err.message);
    return {
      success: false,
      count: 0,
      source: 'error',
      isConfigured: false,
      category: options.category || 'All',
      query: options.search || '',
      timestamp: new Date().toISOString(),
      message: err.message,
      articles: []
    };
  }
}

export const LIVE_SHEET_NEWS_URL =
  'https://script.google.com/macros/s/AKfycbxxAHIRciQnNQdxAOWoSO5ybM0FG2GGr-1i4CVC-9JwiWclCCZEuZXyaZCP1pUSeoYF/exec';

export interface SheetNewsItem {
  ID?: string | number;
  TITLE?: string;
  SUMMARY?: string;
  CONTENT?: string;
  CATEGORY?: string;
  publishedAt?: string;
  imageUrl?: string;
  id?: string | number;
  title?: string;
  summary?: string;
  content?: string;
  category?: string;
  image_url?: string;
}

function parseIdOrderValue(id: string): number {
  const match = String(id).match(/^(\d+)/);
  return match ? Number(match[1]) : 0;
}

function slugifyHeadline(input: string, fallbackId: string): string {
  const slug = input
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 72);
  return slug || fallbackId;
}

function splitContentParagraphs(raw: string, fallbackSummary: string): string[] {
  const normalized = raw.replace(/\r\n/g, '\n').trim();
  if (!normalized) {
    return fallbackSummary ? [fallbackSummary] : [];
  }
  const doubleBreak = normalized
    .split(/\n\s*\n+/)
    .map((p) => cleanEditorialText(p))
    .filter(Boolean);
  if (doubleBreak.length > 0) return doubleBreak;

  const singleBreak = normalized
    .split(/\n+/)
    .map((p) => cleanEditorialText(p))
    .filter(Boolean);
  return singleBreak.length > 0 ? singleBreak : [fallbackSummary];
}

function mapSheetItemToNewsArticle(raw: SheetNewsItem, idx: number): NewsArticle | null {
  const rawTitle = raw.TITLE ?? raw.title ?? '';
  const title = cleanEditorialText(String(rawTitle));
  if (!title) return null;

  const rawId = raw.ID ?? raw.id;
  const id = rawId !== undefined && String(rawId).trim() ? String(rawId).trim() : `sheet-${idx}-${Date.now()}`;
  const rawSummary = cleanEditorialText(String(raw.SUMMARY ?? raw.summary ?? ''));
  const summary = rawSummary || title;
  const rawContent = String(raw.CONTENT ?? raw.content ?? '');
  const content = splitContentParagraphs(rawContent, summary);

  const rawCategory = String(raw.CATEGORY ?? raw.category ?? 'World').trim();
  const category = normalizeToPortalCategory(rawCategory);

  const rawPublishedAt = String(raw.publishedAt ?? '').trim();
  const parsedTs = rawPublishedAt ? Date.parse(rawPublishedAt) : NaN;
  const publishedTimestamp = Number.isFinite(parsedTs) ? parsedTs : Date.now() - idx * 1000;

  const rawImageUrl = String(raw.imageUrl ?? raw.image_url ?? '').trim();
  const imageUrl = resolveArticleImageUrl(rawImageUrl, category, id);

  const wordCount = content.join(' ').split(/\s+/).filter(Boolean).length;
  const readTimeMinutes = Math.max(1, Math.round(wordCount / 200));

  return {
    id,
    title,
    slug: slugifyHeadline(title, id),
    summary,
    content,
    category,
    secondaryCategory: rawCategory || category,
    imageUrl,
    author: {
      name: 'The Wantiva Desk',
      role: 'Editorial Desk',
      avatar: '',
      verified: true,
    },
    publishedAt: rawPublishedAt || new Date(publishedTimestamp).toISOString(),
    publishedTimestamp,
    readTimeMinutes,
    isBreaking: idx === 0,
    isFeatured: idx === 0,
    views: 0,
    aiSummary: {
      keyPoints: [],
      credibilityScore: 95,
      sentiment: 'Objective',
      factChecked: true,
      readingDifficulty: 'Easy',
    },
    tags: [category],
    location: category,
    sourceName: 'The Wantiva',
    sourceFeedId: 'google_apps_script',
    language: 'en',
    status: 'published',
  };
}

/**
 * Fetches live English news articles directly from the Google Apps Script JSON feed
 * (via /api/live-sheet-news proxy first, falling back to direct fetch if unavailable).
 * Returns articles sorted newest-first without mixing static fallback items.
 */
export async function getLiveSheetArticles(forceRefresh = false): Promise<{
  success: boolean;
  articles: NewsArticle[];
  source: 'google_apps_script' | 'error';
  timestamp: string;
  error?: string;
}> {
  const processItems = (rawItems: unknown): NewsArticle[] => {
    if (!Array.isArray(rawItems)) return [];
    const mapped = rawItems
      .map((entry, idx) =>
        entry && typeof entry === 'object' ? mapSheetItemToNewsArticle(entry as SheetNewsItem, idx) : null
      )
      .filter((a): a is NewsArticle => a !== null);

    // Sort newest-first by publishedTimestamp; break ties using numeric prefix of ID descending
    const sorted = mapped.sort((a, b) => {
      const tsDiff = (b.publishedTimestamp || 0) - (a.publishedTimestamp || 0);
      if (tsDiff !== 0) return tsDiff;
      return parseIdOrderValue(b.id) - parseIdOrderValue(a.id);
    });

    return ensureUniqueArticleIds(sorted);
  };

  // 1. Prefer server-side proxy endpoint (/api/live-sheet-news)
  try {
    const proxyUrl = `/api/live-sheet-news${forceRefresh ? '?forceRefresh=true' : ''}`;
    const res = await fetch(proxyUrl, { headers: { Accept: 'application/json' } });
    if (res.ok) {
      const json = await res.json();
      if (json && json.success && Array.isArray(json.items)) {
        const articles = processItems(json.items);
        if (articles.length > 0) {
          return {
            success: true,
            articles,
            source: 'google_apps_script',
            timestamp: json.timestamp || new Date().toISOString(),
          };
        }
      }
    }
  } catch (err: any) {
    console.warn('[newsDataService] /api/live-sheet-news unavailable, trying direct feed:', err?.message);
  }

  // 2. Direct client fetch to Google Apps Script endpoint (CORS enabled)
  try {
    const res = await fetch(LIVE_SHEET_NEWS_URL, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      cache: forceRefresh ? 'no-store' : 'default',
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    const rawItems = await res.json();
    const articles = processItems(rawItems);
    if (articles.length > 0) {
      return {
        success: true,
        articles,
        source: 'google_apps_script',
        timestamp: new Date().toISOString(),
      };
    }
    return {
      success: false,
      articles: [],
      source: 'error',
      timestamp: new Date().toISOString(),
      error: 'Live feed returned no articles.',
    };
  } catch (err: any) {
    console.warn('[newsDataService] Direct Google Apps Script fetch failed:', err?.message);
    return {
      success: false,
      articles: [],
      source: 'error',
      timestamp: new Date().toISOString(),
      error: err?.message || 'Unable to fetch live news.',
    };
  }
}

/**
 * Fetches published articles from the live database or news API
 */
export async function getLiveArticles(options: FetchArticlesOptions = {}): Promise<{
  articles: NewsArticle[];
  isLive: boolean;
  sourceType: 'gnews_api' | 'database' | 'local_fallback';
  isConfigured?: boolean;
  timestamp: string;
}> {
  const cacheKey = `articles-${JSON.stringify(options)}`;
  
  if (!options.forceRefresh && queryCache.has(cacheKey)) {
    const entry = queryCache.get(cacheKey)!;
    if (Date.now() - entry.cachedAt < CACHE_TTL_MS) {
      return {
        articles: entry.data.articles,
        isLive: entry.data.isLive,
        sourceType: entry.data.sourceType,
        isConfigured: entry.data.isConfigured,
        timestamp: new Date(entry.cachedAt).toISOString()
      };
    }
  }

  // 1. Try /api/news first if external API is preferred or by default
  try {
    const apiNews = await getNewsFromApi({
      category: options.category !== 'All' ? options.category : undefined,
      search: options.search,
      limit: options.limit || 12,
      forceRefresh: options.forceRefresh
    });

    if (apiNews.success && Array.isArray(apiNews.articles) && apiNews.articles.length > 0) {
      let resultArticles = apiNews.articles;
      if (options.onlyBreaking) {
        resultArticles = resultArticles.filter((a) => a.isBreaking);
      }
      
      const payload = {
        articles: ensureUniqueArticleIds(resultArticles),
        isLive: true,
        sourceType: apiNews.source as any,
        isConfigured: apiNews.isConfigured,
        timestamp: apiNews.timestamp || new Date().toISOString()
      };

      queryCache.set(cacheKey, { data: payload, cachedAt: Date.now() });
      return payload;
    }
  } catch (newsApiError) {
    console.warn('[newsDataService] Primary /api/news failed, falling back to /api/articles:', newsApiError);
  }

  // 2. Secondary fallback: /api/articles (live database)
  try {
    const params = new URLSearchParams();
    if (options.category && options.category !== 'All') {
      params.append('category', options.category);
    }
    if (options.search) {
      params.append('search', options.search);
    }
    if (options.region) {
      params.append('region', options.region);
    }
    if (options.onlyBreaking) {
      params.append('onlyBreaking', 'true');
    }
    if (options.onlyFeatured) {
      params.append('onlyFeatured', 'true');
    }
    if (options.onlyEditorsPick) {
      params.append('onlyEditorsPick', 'true');
    }
    if (options.limit) {
      params.append('limit', options.limit.toString());
    }
    if (options.sort) {
      params.append('sort', options.sort);
    }

    const url = `/api/articles${params.toString() ? `?${params.toString()}` : ''}`;
    const response = await fetch(url, {
      headers: {
        'Accept': 'application/json'
      }
    });

    if (response.ok) {
      const json = await response.json();
      if (json.success && Array.isArray(json.articles) && json.articles.length > 0) {
        const articles: NewsArticle[] = json.articles;
        const payload = {
          articles: ensureUniqueArticleIds(articles),
          isLive: true,
          sourceType: 'database' as const,
          timestamp: json.timestamp || new Date().toISOString()
        };
        queryCache.set(cacheKey, { data: payload, cachedAt: Date.now() });
        return payload;
      }
    }
  } catch (dbError) {
    console.warn('[newsDataService] Database /api/articles fetch failed, using safe fallback dataset:', dbError);
  }

  // 3. Tertiary fallback: Safe local seed data
  let fallback = [...NEWS_ARTICLES];
  if (options.category && options.category !== 'All') {
    const cat = options.category.toLowerCase();
    fallback = fallback.filter((a) => a.category.toLowerCase() === cat || (a.location && a.location.toLowerCase().includes(cat)));
  }
  if (options.search) {
    const q = options.search.toLowerCase();
    fallback = fallback.filter((a) => 
      a.title.toLowerCase().includes(q) || 
      a.summary.toLowerCase().includes(q) || 
      a.tags?.some((t) => t.toLowerCase().includes(q))
    );
  }
  if (options.onlyBreaking) {
    fallback = fallback.filter((a) => a.isBreaking);
  }

  return {
    articles: ensureUniqueArticleIds(fallback),
    isLive: false,
    sourceType: 'local_fallback',
    timestamp: new Date().toISOString()
  };
}

/**
 * Fetches breaking news items from the live database
 */
export async function getLiveBreakingNews(forceRefresh = false): Promise<{
  items: BreakingNewsItem[];
  isLive: boolean;
}> {
  const cacheKey = 'breaking-news';
  if (!forceRefresh && queryCache.has(cacheKey)) {
    const entry = queryCache.get(cacheKey)!;
    if (Date.now() - entry.cachedAt < CACHE_TTL_MS) {
      return { items: entry.data, isLive: true };
    }
  }

  try {
    const res = await fetch('/api/breaking-news', { headers: { 'Accept': 'application/json' } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    if (json.success && Array.isArray(json.items)) {
      queryCache.set(cacheKey, { data: json.items, cachedAt: Date.now() });
      return { items: json.items, isLive: true };
    }
    throw new Error('Invalid breaking news format');
  } catch (error) {
    console.warn('[newsDataService] Breaking news fetch error, using fallback:', error);
    return { items: BREAKING_NEWS_ITEMS, isLive: false };
  }
}

/**
 * Fetches market indices from the live server/financial feeds
 */
export async function getLiveMarkets(forceRefresh = false): Promise<{
  markets: MarketIndex[];
  isLive: boolean;
  marketStatus?: string;
  statusText?: string;
}> {
  const cacheKey = 'markets';
  if (!forceRefresh && queryCache.has(cacheKey)) {
    const entry = queryCache.get(cacheKey)!;
    if (Date.now() - entry.cachedAt < 20000) {
      return { markets: entry.data.markets, isLive: true, marketStatus: entry.data.marketStatus, statusText: entry.data.statusText };
    }
  }

  try {
    const res = await fetch('/api/markets', { headers: { 'Accept': 'application/json' } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    if (json.success && Array.isArray(json.markets)) {
      queryCache.set(cacheKey, { 
        data: { markets: json.markets, marketStatus: json.marketStatus, statusText: json.statusText }, 
        cachedAt: Date.now() 
      });
      return { 
        markets: json.markets, 
        isLive: true, 
        marketStatus: json.marketStatus, 
        statusText: json.statusText 
      };
    }
    throw new Error('Invalid markets format');
  } catch (error) {
    console.warn('[newsDataService] Markets fetch error, using fallback:', error);
    return { markets: MARKET_DATA, isLive: false };
  }
}

/**
 * Fetches live weather for Hyderabad and Delhi
 */
export async function getLiveWeather(forceRefresh = false): Promise<LiveWeatherResponse> {
  const cacheKey = 'weather-hyd-del';
  if (!forceRefresh && queryCache.has(cacheKey)) {
    const entry = queryCache.get(cacheKey)!;
    if (Date.now() - entry.cachedAt < 3 * 60 * 1000) {
      return entry.data;
    }
  }

  try {
    const res = await fetch('/api/weather', { headers: { 'Accept': 'application/json' } });
    if (res.ok) {
      const json = await res.json();
      if (json.success && json.weather) {
        const payload: LiveWeatherResponse = {
          hyderabad: json.weather.hyderabad,
          delhi: json.weather.delhi,
          status: json.weather.status || 'live'
        };
        queryCache.set(cacheKey, { data: payload, cachedAt: Date.now() });
        return payload;
      }
    }
  } catch (error) {
    console.warn('[newsDataService] Backend weather fetch failed, attempting client direct fetch:', error);
  }

  // Client-side direct Open-Meteo fetch fallback if backend proxy had a hiccup
  try {
    const [hydRes, delRes] = await Promise.all([
      fetch('https://api.open-meteo.com/v1/forecast?latitude=17.3850&longitude=78.4867&current=temperature_2m,relative_humidity_2m,weather_code,is_day&timezone=Asia%2FKolkata'),
      fetch('https://api.open-meteo.com/v1/forecast?latitude=28.6139&longitude=77.2090&current=temperature_2m,relative_humidity_2m,weather_code,is_day&timezone=Asia%2FKolkata')
    ]);

    if (hydRes.ok && delRes.ok) {
      const hydData = await hydRes.json();
      const delData = await delRes.json();

      const payload: LiveWeatherResponse = {
        hyderabad: {
          city: 'Hyderabad',
          temperature: Math.round(hydData.current?.temperature_2m ?? 29),
          condition: 'Partly Cloudy',
          humidity: hydData.current?.relative_humidity_2m ?? 55,
          lastUpdated: new Date().toISOString()
        },
        delhi: {
          city: 'Delhi',
          temperature: Math.round(delData.current?.temperature_2m ?? 27),
          condition: 'Clear',
          humidity: delData.current?.relative_humidity_2m ?? 50,
          lastUpdated: new Date().toISOString()
        },
        status: 'live'
      };
      queryCache.set(cacheKey, { data: payload, cachedAt: Date.now() });
      return payload;
    }
  } catch (e) {
    console.warn('[newsDataService] Direct weather fallback failed:', e);
  }

  return {
    hyderabad: { city: 'Hyderabad', temperature: 29, condition: 'Partly Cloudy', humidity: 55 },
    delhi: { city: 'Delhi', temperature: 27, condition: 'Clear', humidity: 50 },
    status: 'fallback'
  };
}

/**
 * Fetches an individual article by ID or slug
 */
export async function getLiveArticleById(id: string): Promise<NewsArticle | null> {
  try {
    const res = await fetch(`/api/articles/${encodeURIComponent(id)}`, {
      headers: { 'Accept': 'application/json' }
    });
    if (res.ok) {
      const json = await res.json();
      if (json.success && json.article) {
        return json.article;
      }
    }
  } catch (err) {
    console.warn('[newsDataService] Article lookup error:', err);
  }
  return NEWS_ARTICLES.find((a) => a.id === id || a.slug === id) || null;
}

/**
 * Clears in-memory query cache
 */
export function clearNewsCache(): void {
  queryCache.clear();
}
