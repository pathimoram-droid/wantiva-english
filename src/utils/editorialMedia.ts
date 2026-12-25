import leadGlobalSummit from '../assets/images/lead_global_summit_1798194376003.jpg';
import indiaNewDelhiPolicy from '../assets/images/india_new_delhi_policy_1798194378353.jpg';
import aiComputeDatacenter from '../assets/images/ai_compute_datacenter_1798194378446.jpg';
import globalFinancialDistrict from '../assets/images/global_financial_district_1798194377561.jpg';
import semiconductorCleanroomWafer from '../assets/images/semiconductor_cleanroom_wafer_1798194378201.jpg';
import globalShippingTradePort from '../assets/images/global_shipping_trade_port_1798194378963.jpg';
import { NewsArticle, PortalCategory } from '../types/news';

export const EDITORIAL_IMAGES = {
  worldSummit: leadGlobalSummit,
  indiaPolicy: indiaNewDelhiPolicy,
  aiDatacenter: aiComputeDatacenter,
  businessDistrict: globalFinancialDistrict,
  semiconductor: semiconductorCleanroomWafer,
  tradePort: globalShippingTradePort,
} as const;

const CATEGORY_IMAGE_POOLS: Record<Exclude<PortalCategory, 'All'>, string[]> = {
  World: [leadGlobalSummit, globalShippingTradePort, globalFinancialDistrict],
  India: [indiaNewDelhiPolicy, globalShippingTradePort, semiconductorCleanroomWafer],
  'AI & Tech': [aiComputeDatacenter, semiconductorCleanroomWafer, globalFinancialDistrict],
  Business: [globalFinancialDistrict, globalShippingTradePort, semiconductorCleanroomWafer],
};

function simpleHash(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
  }
  return hash;
}

/**
 * Normalizes any raw backend/API article category into one of the 4 core international desks,
 * or returns null for excluded regional/lifestyle categories.
 */
export function normalizeToPortalCategory(rawCategory?: string): Exclude<PortalCategory, 'All'> | null {
  if (!rawCategory) return null;
  const c = rawCategory.toLowerCase().trim();

  if (c === 'telangana' || c === 'andhra pradesh' || c === 'andhra' || c === 'yoga' || c === 'entertainment' || c === 'lifestyle' || c === 'sports') {
    return null;
  }
  if (c === 'world' || c === 'international' || c === 'global') {
    return 'World';
  }
  if (c === 'india' || c === 'national' || c === 'politics' || c === 'political') {
    return 'India';
  }
  if (c === 'ai & tech' || c === 'ai' || c === 'technology' || c === 'tech' || c === 'science' || c === 'artificial intelligence') {
    return 'AI & Tech';
  }
  if (c === 'business' || c === 'economy' || c === 'finance' || c === 'markets') {
    return 'Business';
  }
  return 'World';
}

/**
 * Returns a reliable bundled editorial photograph matching the article's desk.
 */
export function getFallbackImageForArticle(category?: string, seed: string = 'wantiva'): string {
  const normalized = normalizeToPortalCategory(category) || 'World';
  const pool = CATEGORY_IMAGE_POOLS[normalized];
  const idx = simpleHash(seed) % pool.length;
  return pool[idx];
}

/**
 * Determines whether a provided image URL should be used or swapped for a reliable bundled editorial asset.
 * Replaces missing, empty, or fragile Unsplash stock links that frequently fail or mismatch content.
 */
export function resolveArticleImageUrl(rawUrl: string | undefined, category?: string, seed: string = 'wantiva'): string {
  if (!rawUrl || typeof rawUrl !== 'string') {
    return getFallbackImageForArticle(category, seed);
  }
  const trimmed = rawUrl.trim();
  if (
    !trimmed ||
    trimmed.includes('images.unsplash.com') ||
    trimmed.includes('picsum.photos') ||
    trimmed.includes('placeholder.com') ||
    trimmed.includes('news.google.com')
  ) {
    return getFallbackImageForArticle(category, seed);
  }
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://') || trimmed.startsWith('data:image/') || trimmed.startsWith('/assets/')) {
    return trimmed;
  }
  return getFallbackImageForArticle(category, seed);
}

/**
 * Cleans RSS/API HTML entities and trailing publisher suffixes from headlines and summaries.
 */
export function cleanEditorialText(input?: string): string {
  if (!input) return '';
  return input
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Removes trailing " - Source Name" commonly appended by RSS aggregators.
 */
export function cleanHeadline(title: string, sourceName?: string): string {
  let clean = cleanEditorialText(title);
  if (sourceName) {
    const suffix = ` - ${sourceName}`;
    if (clean.endsWith(suffix)) {
      clean = clean.slice(0, -suffix.length).trim();
    }
  }
  // Also strip generic trailing " - Some Publisher" when short
  const dashIdx = clean.lastIndexOf(' - ');
  if (dashIdx > 35 && clean.length - dashIdx < 42) {
    clean = clean.slice(0, dashIdx).trim();
  }
  return clean;
}

/**
 * Filters, cleans, normalizes, and deduplicates an array of articles for the international portal.
 */
export function preparePortalArticles(rawArticles: NewsArticle[]): NewsArticle[] {
  const seen = new Set<string>();
  const result: NewsArticle[] = [];

  for (const art of rawArticles) {
    const portalCat = normalizeToPortalCategory(art.category);
    if (!portalCat) continue;

    // Exclude items primarily tagged as Telangana or Andhra Pradesh state coverage
    const titleLower = (art.title || '').toLowerCase();
    if (
      titleLower.includes('telangana') ||
      titleLower.includes('amaravati') ||
      titleLower.includes('andhra pradesh')
    ) {
      continue;
    }

    const cleanedTitle = cleanHeadline(art.title, art.sourceName);
    if (!cleanedTitle) continue;

    const dedupeKey = cleanedTitle.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 60);
    if (seen.has(dedupeKey)) continue;
    seen.add(dedupeKey);

    const cleanedSummary = cleanEditorialText(art.summary);
    // Avoid summary being an exact echo of title + source
    const summaryText =
      cleanedSummary && cleanedSummary.toLowerCase() !== cleanedTitle.toLowerCase()
        ? cleanedSummary
        : `Latest dispatch from the ${portalCat} desk covering ${cleanedTitle}.`;

    const cleanedContent = (art.content || [])
      .map((p) => cleanEditorialText(p))
      .filter((p) => p.length > 0 && !p.startsWith('Reported by Verified News Wire'));

    result.push({
      ...art,
      title: cleanedTitle,
      summary: summaryText,
      content: cleanedContent.length > 0 ? cleanedContent : [summaryText],
      category: portalCat as any,
      imageUrl: resolveArticleImageUrl(art.imageUrl, portalCat, art.id || cleanedTitle),
      publishedTimestamp: art.publishedTimestamp || Date.now(),
      readTimeMinutes: Math.max(2, art.readTimeMinutes || 3),
    });
  }

  return result.sort((a, b) => (b.publishedTimestamp || 0) - (a.publishedTimestamp || 0));
}

export function formatUtcTimestamp(timestamp?: number): string {
  const date = timestamp ? new Date(timestamp) : new Date();
  if (isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'UTC',
  }).format(date) + ' UTC';
}

export function formatIstTimestamp(timestamp?: number): string {
  const date = timestamp ? new Date(timestamp) : new Date();
  if (isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'Asia/Kolkata',
  }).format(date) + ' IST';
}

export function formatRelativeTime(timestamp?: number, fallback?: string): string {
  if (!timestamp) return fallback || 'Recently';
  const diffMs = Date.now() - timestamp;
  const mins = Math.floor(diffMs / 60000);
  if (mins < 2) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return `${days}d ago`;
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(timestamp));
}
