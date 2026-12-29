import { NewsArticle } from '../types/news';

const SITE_ORIGIN = 'https://en.wantiva.in';
const SITE_NAME = 'The Wantiva';
const DEFAULT_TITLE =
  'The Wantiva – India, World, Business, Technology, Sports & Entertainment';
const DEFAULT_DESCRIPTION =
  'The Wantiva (en.wantiva.in) delivers independent English journalism covering India, World, Business, Technology, Sports, and Entertainment.';
const JSON_LD_SCRIPT_ID = 'dynamic-news-article-jsonld';

function setMetaTag(attr: 'name' | 'property', key: string, content?: string): void {
  const selector = `meta[${attr}="${key}"]`;
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!content) {
    if (el) el.remove();
    return;
  }
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonicalLink(href: string): void {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function setJsonLd(payload: Record<string, unknown> | null): void {
  const existing = document.getElementById(JSON_LD_SCRIPT_ID);
  if (!payload) {
    if (existing) existing.remove();
    return;
  }
  const script = existing || document.createElement('script');
  script.id = JSON_LD_SCRIPT_ID;
  script.setAttribute('type', 'application/ld+json');
  // Escape '<' to prevent breaking out of the <script> element if upstream text contains '</script>'
  script.textContent = JSON.stringify(payload).replace(/</g, '\\u003c');
  if (!existing) {
    document.head.appendChild(script);
  }
}

function toSafeAbsoluteImageUrl(raw?: string): string {
  if (!raw || typeof raw !== 'string') return '';
  const trimmed = raw.trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed, SITE_ORIGIN);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return '';
  } catch {
    return '';
  }
}

function toIsoDate(timestamp?: number, fallback?: string): string {
  if (timestamp && Number.isFinite(timestamp)) {
    return new Date(timestamp).toISOString();
  }
  if (fallback) {
    const parsed = Date.parse(fallback);
    if (Number.isFinite(parsed)) {
      return new Date(parsed).toISOString();
    }
  }
  return new Date().toISOString();
}

export function getArticleCanonicalUrl(articleId: string): string {
  return `${SITE_ORIGIN}/article/${encodeURIComponent(articleId)}`;
}

export function getArticleShareUrl(articleId: string): string {
  if (typeof window !== 'undefined' && window.location?.origin) {
    return `${window.location.origin}/article/${encodeURIComponent(articleId)}`;
  }
  return getArticleCanonicalUrl(articleId);
}

export function applyArticleSeo(article: NewsArticle): void {
  const pageTitle = `${article.title} | ${SITE_NAME}`;
  const description = (article.summary || DEFAULT_DESCRIPTION).slice(0, 160);
  const canonicalUrl = getArticleCanonicalUrl(article.id);
  const imageUrl = toSafeAbsoluteImageUrl(article.imageUrl);
  const publishedIso = toIsoDate(article.publishedTimestamp, article.publishedAt);
  const modifiedIso = toIsoDate(
    article.updatedAt ? Date.parse(article.updatedAt) : article.publishedTimestamp,
    article.publishedAt
  );

  document.title = pageTitle;
  setCanonicalLink(canonicalUrl);
  setMetaTag('name', 'description', description);

  // OpenGraph tags
  setMetaTag('property', 'og:type', 'article');
  setMetaTag('property', 'og:title', pageTitle);
  setMetaTag('property', 'og:description', description);
  setMetaTag('property', 'og:url', canonicalUrl);
  setMetaTag('property', 'og:site_name', SITE_NAME);
  setMetaTag('property', 'og:image', imageUrl || undefined);
  setMetaTag('property', 'article:published_time', publishedIso);
  setMetaTag('property', 'article:section', String(article.category));

  // Twitter / X Card tags
  setMetaTag('name', 'twitter:card', 'summary_large_image');
  setMetaTag('name', 'twitter:title', pageTitle);
  setMetaTag('name', 'twitter:description', description);
  setMetaTag('name', 'twitter:image', imageUrl || undefined);

  // Schema.org NewsArticle JSON-LD
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: article.title,
    description: article.summary || description,
    datePublished: publishedIso,
    dateModified: modifiedIso,
    articleSection: String(article.category),
    inLanguage: 'en',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
    author: {
      '@type': 'Organization',
      name: SITE_NAME,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_ORIGIN,
    },
  };

  if (imageUrl) {
    schema.image = [imageUrl];
  }

  setJsonLd(schema);
}

export function applyPageSeo(options: {
  title?: string;
  description?: string;
  path?: string;
}): void {
  const pageTitle = options.title ? `${options.title} | ${SITE_NAME}` : DEFAULT_TITLE;
  const description = (options.description || DEFAULT_DESCRIPTION).slice(0, 160);
  const path = options.path ? (options.path.startsWith('/') ? options.path : `/${options.path}`) : '/';
  const canonicalUrl = `${SITE_ORIGIN}${path}`;

  document.title = pageTitle;
  setCanonicalLink(canonicalUrl);
  setMetaTag('name', 'description', description);

  setMetaTag('property', 'og:type', 'website');
  setMetaTag('property', 'og:title', pageTitle);
  setMetaTag('property', 'og:description', description);
  setMetaTag('property', 'og:url', canonicalUrl);
  setMetaTag('property', 'og:site_name', SITE_NAME);
  setMetaTag('property', 'og:image', undefined);
  setMetaTag('property', 'article:published_time', undefined);
  setMetaTag('property', 'article:section', undefined);

  setMetaTag('name', 'twitter:card', 'summary_large_image');
  setMetaTag('name', 'twitter:title', pageTitle);
  setMetaTag('name', 'twitter:description', description);
  setMetaTag('name', 'twitter:image', undefined);

  setJsonLd(null);
}
