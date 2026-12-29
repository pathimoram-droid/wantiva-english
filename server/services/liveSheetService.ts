/**
 * Shared server-side fetcher & sanitizer for the live Google Apps Script JSON feed.
 * Used by both GET /api/live-sheet-news and GET /sitemap.xml.
 */

export const LIVE_SHEET_NEWS_URL =
  'https://script.google.com/macros/s/AKfycbxxAHIRciQnNQdxAOWoSO5ybM0FG2GGr-1i4CVC-9JwiWclCCZEuZXyaZCP1pUSeoYF/exec';

const LIVE_SHEET_CACHE_TTL_MS = 30_000;

export interface LiveSheetRawItem {
  ID: string;
  TITLE: string;
  SUMMARY: string;
  CONTENT: string;
  CATEGORY: string;
  publishedAt: string;
  imageUrl: string;
}

let liveSheetCache: { items: LiveSheetRawItem[]; fetchedAt: number } | null = null;

export function toSafeHttpUrl(raw: unknown): string {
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

export function sanitizeSheetString(raw: unknown, maxLen: number): string {
  if (raw === null || raw === undefined) return '';
  return String(raw).replace(/\0/g, '').trim().slice(0, maxLen);
}

export async function fetchLiveSheetItems(forceRefresh = false): Promise<{
  success: boolean;
  items: LiveSheetRawItem[];
  cached: boolean;
  timestamp: string;
  error?: string;
}> {
  if (
    !forceRefresh &&
    liveSheetCache &&
    Date.now() - liveSheetCache.fetchedAt < LIVE_SHEET_CACHE_TTL_MS
  ) {
    return {
      success: true,
      items: liveSheetCache.items,
      cached: true,
      timestamp: new Date(liveSheetCache.fetchedAt).toISOString(),
    };
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10_000);

  let upstream: globalThis.Response;
  try {
    upstream = await fetch(LIVE_SHEET_NEWS_URL, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      redirect: 'follow',
      signal: controller.signal,
    });
  } catch (err: any) {
    return {
      success: false,
      items: liveSheetCache?.items || [],
      cached: false,
      timestamp: new Date().toISOString(),
      error: err?.message || 'Unable to reach live news feed right now.',
    };
  } finally {
    clearTimeout(timeout);
  }

  if (!upstream.ok) {
    return {
      success: false,
      items: liveSheetCache?.items || [],
      cached: false,
      timestamp: new Date().toISOString(),
      error: `Upstream feed returned HTTP ${upstream.status}`,
    };
  }

  let rawData: unknown;
  try {
    rawData = await upstream.json();
  } catch {
    return {
      success: false,
      items: liveSheetCache?.items || [],
      cached: false,
      timestamp: new Date().toISOString(),
      error: 'Upstream feed did not return valid JSON.',
    };
  }

  if (!Array.isArray(rawData)) {
    return {
      success: false,
      items: liveSheetCache?.items || [],
      cached: false,
      timestamp: new Date().toISOString(),
      error: 'Upstream feed did not return a JSON array.',
    };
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
        imageUrl: toSafeHttpUrl(entry.imageUrl ?? entry.IMAGE_URL),
      };
    })
    .filter((item): item is LiveSheetRawItem => item !== null);

  liveSheetCache = { items, fetchedAt: Date.now() };

  return {
    success: true,
    items,
    cached: false,
    timestamp: new Date(liveSheetCache.fetchedAt).toISOString(),
  };
}

function escapeXml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function toIsoLastmod(rawDate?: string, fallbackIso?: string): string {
  if (rawDate) {
    const parsed = Date.parse(rawDate);
    if (Number.isFinite(parsed)) {
      return new Date(parsed).toISOString();
    }
  }
  return fallbackIso || new Date().toISOString();
}

const SITE_ORIGIN = 'https://en.wantiva.in';
const SITEMAP_CATEGORIES = [
  'india',
  'world',
  'business',
  'technology',
  'sports',
  'entertainment',
];

export function buildSitemapXml(items: LiveSheetRawItem[]): string {
  const nowIso = new Date().toISOString();

  // Sort items newest-first by publishedAt timestamp
  const sortedItems = [...items].sort((a, b) => {
    const ta = Number.isFinite(Date.parse(a.publishedAt)) ? Date.parse(a.publishedAt) : 0;
    const tb = Number.isFinite(Date.parse(b.publishedAt)) ? Date.parse(b.publishedAt) : 0;
    return tb - ta;
  });

  const newestLastmod =
    sortedItems.length > 0 ? toIsoLastmod(sortedItems[0].publishedAt, nowIso) : nowIso;

  const entries: Array<{ loc: string; lastmod: string; changefreq: string; priority: string }> = [
    {
      loc: `${SITE_ORIGIN}/`,
      lastmod: newestLastmod,
      changefreq: 'hourly',
      priority: '1.0',
    },
    ...SITEMAP_CATEGORIES.map((slug) => ({
      loc: `${SITE_ORIGIN}/${slug}`,
      lastmod: newestLastmod,
      changefreq: 'hourly',
      priority: '0.9',
    })),
  ];

  const seenIds = new Set<string>();
  for (const item of sortedItems) {
    const safeId = item.ID.trim();
    if (!safeId || seenIds.has(safeId)) continue;
    seenIds.add(safeId);
    entries.push({
      loc: `${SITE_ORIGIN}/article/${encodeURIComponent(safeId)}`,
      lastmod: toIsoLastmod(item.publishedAt, newestLastmod),
      changefreq: 'daily',
      priority: '0.8',
    });
  }

  const urlsXml = entries
    .map(
      (entry) => `  <url>
    <loc>${escapeXml(entry.loc)}</loc>
    <lastmod>${escapeXml(entry.lastmod)}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>
`;
}
