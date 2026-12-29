import leadGlobalSummit from '../assets/images/lead_global_summit_1798194376003.jpg';
import indiaNewDelhiPolicy from '../assets/images/india_new_delhi_policy_1798194378353.jpg';
import aiComputeDatacenter from '../assets/images/ai_compute_datacenter_1798194378446.jpg';
import globalFinancialDistrict from '../assets/images/global_financial_district_1798194377561.jpg';
import semiconductorCleanroomWafer from '../assets/images/semiconductor_cleanroom_wafer_1798194378201.jpg';
import globalShippingTradePort from '../assets/images/global_shipping_trade_port_1798194378963.jpg';
import healthMedicalResearch from '../assets/images/health_medical_research_1798461848961.jpg';
import cultureMuseumExhibition from '../assets/images/culture_museum_exhibition_1798461848244.jpg';
import newsBreakingBriefing from '../assets/images/news_breaking_briefing_1798461851335.jpg';
import worldRenewableEnergy from '../assets/images/world_renewable_energy_1798461851499.jpg';
import indiaRailInfrastructure from '../assets/images/india_rail_infrastructure_1798461851491.jpg';
import { NewsArticle, PortalCategory } from '../types/news';

export const EDITORIAL_IMAGES = {
  worldSummit: leadGlobalSummit,
  worldEnergy: worldRenewableEnergy,
  indiaPolicy: indiaNewDelhiPolicy,
  indiaRail: indiaRailInfrastructure,
  aiDatacenter: aiComputeDatacenter,
  semiconductor: semiconductorCleanroomWafer,
  businessDistrict: globalFinancialDistrict,
  tradePort: globalShippingTradePort,
  healthLab: healthMedicalResearch,
  cultureMuseum: cultureMuseumExhibition,
  newsBriefing: newsBreakingBriefing,
} as const;

export type DeskCategory = Exclude<PortalCategory, 'Home'>;

export const DESK_CATEGORIES: DeskCategory[] = [
  'India',
  'World',
  'Business',
  'Technology',
  'Sports',
  'Entertainment',
];

const CATEGORY_IMAGE_POOLS: Record<DeskCategory, string[]> = {
  India: [indiaNewDelhiPolicy, indiaRailInfrastructure, globalShippingTradePort],
  World: [leadGlobalSummit, worldRenewableEnergy, newsBreakingBriefing],
  Business: [globalFinancialDistrict, globalShippingTradePort, indiaRailInfrastructure],
  Technology: [aiComputeDatacenter, semiconductorCleanroomWafer, globalFinancialDistrict],
  Sports: [], // Sports uses live imageUrl when available or clean custom editorial graphic
  Entertainment: [cultureMuseumExhibition, newsBreakingBriefing],
};

function simpleHash(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
  }
  return hash;
}

/**
 * Adds a cache-busting query param to external HTTP(S) image URLs so updated images reload cleanly.
 * Leaves bundled Vite assets, relative paths, and data URIs untouched.
 */
export function appendCacheBust(url: string, cacheKey?: string | number): string {
  if (!url || !cacheKey) return url;
  if (!url.startsWith('http://') && !url.startsWith('https://')) return url;
  try {
    const parsed = new URL(url);
    parsed.searchParams.set('v', String(cacheKey));
    return parsed.toString();
  } catch {
    const sep = url.includes('?') ? '&' : '?';
    return `${url}${sep}v=${encodeURIComponent(String(cacheKey))}`;
  }
}

/**
 * Normalizes any raw backend/API article category into one of the 8 editorial desks.
 */
export function normalizeToPortalCategory(rawCategory?: string): DeskCategory {
  if (!rawCategory) return 'World';
  const c = rawCategory.toLowerCase().trim();

  if (c === 'sport' || c === 'sports' || c === 'cricket' || c === 'football') return 'Sports';
  if (c === 'business' || c === 'economy' || c === 'finance' || c === 'markets') return 'Business';
  if (
    c === 'technology' ||
    c === 'tech' ||
    c === 'ai' ||
    c === 'ai & tech' ||
    c === 'ai and tech' ||
    c === 'artificial intelligence' ||
    c === 'science'
  ) {
    return 'Technology';
  }
  if (c === 'entertainment' || c === 'culture' || c === 'arts' || c === 'cinema' || c === 'lifestyle') {
    return 'Entertainment';
  }
  if (c === 'india' || c === 'national' || c === 'politics' || c === 'political') return 'India';
  if (c === 'world' || c === 'international' || c === 'global' || c === 'news' || c === 'health' || c === 'healthcare') {
    return 'World';
  }
  return 'World';
}

/**
 * Returns a reliable bundled editorial photograph matching the article's desk,
 * or empty string for desks that should render a dedicated editorial SVG visual fallback.
 */
export function getFallbackImageForArticle(category?: string, seed: string = 'the-wantiva'): string {
  const desk = normalizeToPortalCategory(category);
  const pool = CATEGORY_IMAGE_POOLS[desk];
  if (!pool || pool.length === 0) return '';
  return pool[simpleHash(seed) % pool.length];
}

/**
 * Builds a unique story-matched image query string from headline and desk.
 */
export function buildImageQuery(title: string, category: string): string {
  const cleaned = title
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 3)
    .slice(0, 6)
    .join(' ');
  return `${category} ${cleaned}`.trim();
}

/**
 * Resolves an article image URL with cache-busting on external sources and safe bundled fallbacks.
 */
export function resolveArticleImageUrl(
  rawUrl: string | undefined,
  category?: string,
  seed: string = 'the-wantiva',
  cacheKey?: string | number
): string {
  if (!rawUrl || typeof rawUrl !== 'string') {
    return getFallbackImageForArticle(category, seed);
  }
  const trimmed = rawUrl.trim();
  if (
    !trimmed ||
    trimmed.includes('placeholder.com') ||
    trimmed.includes('news.google.com')
  ) {
    return getFallbackImageForArticle(category, seed);
  }
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        return getFallbackImageForArticle(category, seed);
      }
      // Preserve explicit query strings (e.g., Unsplash sizing/CDN tokens) untouched
      if (parsed.search) {
        return parsed.toString();
      }
      return appendCacheBust(parsed.toString(), cacheKey);
    } catch {
      return getFallbackImageForArticle(category, seed);
    }
  }
  // Allow bundled relative/Vite asset paths while blocking unsafe schemes (e.g. javascript:, data:)
  if (trimmed.startsWith('/') || trimmed.startsWith('./') || trimmed.startsWith('../')) {
    return trimmed;
  }
  return getFallbackImageForArticle(category, seed);
}

/**
 * Cleans RSS/API HTML entities and noisy markup from headlines and summaries.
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

export function cleanHeadline(title: string, sourceName?: string): string {
  let clean = cleanEditorialText(title);
  if (sourceName) {
    const suffix = ` - ${sourceName}`;
    if (clean.endsWith(suffix)) {
      clean = clean.slice(0, -suffix.length).trim();
    }
  }
  const dashIdx = clean.lastIndexOf(' - ');
  if (dashIdx > 35 && clean.length - dashIdx < 42) {
    clean = clean.slice(0, dashIdx).trim();
  }
  return clean;
}

/**
 * Filters, cleans, normalizes, deduplicates, and sorts articles for The Wantiva.
 * Also applies per-article unique image queries and cache-busting metadata.
 */
export function preparePortalArticles(rawArticles: NewsArticle[]): NewsArticle[] {
  const seen = new Set<string>();
  const result: NewsArticle[] = [];

  for (const art of rawArticles) {
    const desk = normalizeToPortalCategory(art.category);
    const cleanedTitle = cleanHeadline(art.title, art.sourceName);
    if (!cleanedTitle) continue;

    const dedupeKey = cleanedTitle.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 60);
    if (seen.has(dedupeKey)) continue;
    seen.add(dedupeKey);

    const cleanedSummary = cleanEditorialText(art.summary);
    const summaryText =
      cleanedSummary && cleanedSummary.toLowerCase() !== cleanedTitle.toLowerCase()
        ? cleanedSummary
        : `Latest report from The Wantiva ${desk} desk covering ${cleanedTitle}.`;

    const cleanedContent = (art.content || [])
      .map((p) => cleanEditorialText(p))
      .filter((p) => p.length > 0 && !p.startsWith('Reported by Verified News Wire'));

    const ts = art.publishedTimestamp || Date.now();
    const cacheKey = Math.floor(ts / 60000);

    result.push({
      ...art,
      title: cleanedTitle,
      summary: summaryText,
      content: cleanedContent.length > 0 ? cleanedContent : [summaryText],
      category: desk as any,
      imageQuery: art.imageQuery || buildImageQuery(cleanedTitle, desk),
      imageUrl: resolveArticleImageUrl(art.imageUrl, desk, art.id || cleanedTitle, cacheKey),
      publishedTimestamp: ts,
      readTimeMinutes: Math.max(2, art.readTimeMinutes || 3),
    });
  }

  return result.sort((a, b) => (b.publishedTimestamp || 0) - (a.publishedTimestamp || 0));
}

export function formatUtcTimestamp(timestamp?: number): string {
  const date = timestamp ? new Date(timestamp) : new Date();
  if (isNaN(date.getTime())) return '';
  return (
    new Intl.DateTimeFormat('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: 'UTC',
    }).format(date) + ' UTC'
  );
}

export function formatIstTimestamp(timestamp?: number): string {
  const date = timestamp ? new Date(timestamp) : new Date();
  if (isNaN(date.getTime())) return '';
  return (
    new Intl.DateTimeFormat('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: 'Asia/Kolkata',
    }).format(date) + ' IST'
  );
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
