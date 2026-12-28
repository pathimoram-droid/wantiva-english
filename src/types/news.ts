export type CategoryType = 
  | 'All'
  | 'India'
  | 'World'
  | 'Telangana'
  | 'Andhra Pradesh'
  | 'Politics'
  | 'Business'
  | 'Technology'
  | 'AI'
  | 'Science'
  | 'Sports'
  | 'Sport'
  | 'News'
  | 'Culture'
  | 'Entertainment'
  | 'Health'
  | 'Education'
  | 'Yoga'
  | 'Lifestyle'
  | 'Viral/Trending';

export type PortalCategory =
  | 'Home'
  | 'News'
  | 'Sport'
  | 'Business'
  | 'Technology'
  | 'Health'
  | 'Culture'
  | 'World'
  | 'India';

export type StaticPageId = 'about' | 'editorial-policy' | 'contact' | 'privacy' | 'terms';

export type LanguageCode = 'en' | 'te' | 'hi' | 'ta' | 'kn' | 'mr';

export type EditionType = 'india' | 'telangana_ap' | 'global' | 'telugu';

export interface Author {
  name: string;
  role: string;
  avatar: string;
  verified?: boolean;
  bureau?: string;
  email?: string;
  bio?: string;
  socialHandle?: string;
}

export interface AISummary {
  keyPoints: string[];
  credibilityScore: number; // e.g. 98%
  sentiment: 'Objective' | 'Positive' | 'Analytical' | 'Critical';
  factChecked: boolean;
  readingDifficulty: 'Easy' | 'Intermediate' | 'Deep Dive';
  sourcesChecked?: number;
  factCheckNotes?: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  slug: string;
  summary: string;
  content: string[];
  category: CategoryType;
  secondaryCategory?: string;
  subCategory?: string;
  imageUrl: string;
  imageCaption?: string;
  imageQuery?: string;
  imagePrompt?: string;
  isLive?: boolean;
  author: Author;
  publishedAt: string;
  publishedTimestamp?: number; // Unix timestamp in ms for indexing & sorting
  readTimeMinutes: number;
  isBreaking?: boolean;
  isFeatured?: boolean;
  isEditorsPick?: boolean;
  isTrending?: boolean;
  trendingRank?: number;
  views: number;
  aiSummary: AISummary;
  tags: string[];
  location?: string;
  
  // Pipeline & Ingestion Fields for Automatic Data Import
  sourceUrl?: string;
  sourceName?: string;
  sourceFeedId?: string;
  sourceGuid?: string;
  language?: LanguageCode;
  crawledAt?: string;
  updatedAt?: string;
  status?: 'draft' | 'published' | 'archived' | 'pending_review';
  audioUrl?: string;
  rawContent?: string;
}

export interface BreakingNewsItem {
  id: string;
  text: string;
  category: string;
  timeAgo: string;
  linkId: string;
  isUrgent?: boolean;
  sourceName?: string;
  sourceUrl?: string;
  publishedAt?: string;
  expiresAt?: string;
  priority?: number;
}

export interface MarketIndex {
  symbol: string;
  name: string;
  value: string;
  numericValue?: number;
  change: string;
  isPositive: boolean;
  percentChange?: string;
  exchange?: 'BSE' | 'NSE' | 'FOREX' | 'MCX' | string;
  high?: string;
  low?: string;
  currency?: string;
  marketStatus?: 'LIVE' | 'CLOSED' | 'PRE-OPEN' | 'DELAYED' | string;
  lastUpdated?: string;
}

export interface CityWeatherData {
  city: string;
  temperature: number;
  condition: string;
  conditionCode?: number;
  humidity?: number;
  isDay?: boolean;
  lastUpdated?: string;
}

export interface LiveWeatherResponse {
  hyderabad: CityWeatherData;
  delhi: CityWeatherData;
  status: 'live' | 'cached' | 'fallback';
}

export interface RegionalGazetteItem {
  id: string;
  title: string;
  state: 'Telangana' | 'Andhra Pradesh' | 'National' | 'Other';
  bureau: string;
  department: string;
  gazetteNumber?: string;
  publishedAt: string;
  documentUrl?: string;
  summary?: string;
  officialStatus?: 'Gazetted' | 'Cabinet Approved' | 'Under Review';
}

export interface TechEcosystemMetric {
  id: string;
  name: string;
  value: string;
  change: string;
  status: 'Live' | 'Expanding' | 'Benchmarked' | 'Growing';
  category: 'Compute' | 'Hardware' | 'Models' | 'Funding';
  lastUpdated: string;
}

export interface CreatorSpotlight {
  id: string;
  name: string;
  handle: string;
  role: string;
  bio: string;
  avatar: string;
  articlesCount: number;
  subscribersCount: string;
  monthlyEarnings: string;
  category: string;
  badges: string[];
  verified?: boolean;
  joinedDate?: string;
}

export interface CreatorApplication {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  primaryBeat: CategoryType | string;
  portfolioUrl?: string;
  experienceYears: number;
  samplePitch: string;
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: string;
}

export interface NewsletterSubscription {
  id: string;
  email: string;
  topics: string[];
  frequency: 'daily' | 'weekly' | 'breaking_alerts';
  subscribedAt: string;
  status: 'active' | 'unsubscribed';
  ipAddress?: string;
}

export interface AIFactCheckRecord {
  id: string;
  claimText: string;
  verdict: 'VERIFIED' | 'FALSE' | 'MISLEADING' | 'UNVERIFIED';
  credibilityScore: number;
  factCheckedAt: string;
  verifiedBy: string;
  sources: Array<{
    title: string;
    url: string;
    publisher: string;
    credibility: number;
  }>;
  summaryAnalysis: string;
}

export interface DataFeedSource {
  id: string;
  name: string;
  type: 'rss' | 'api' | 'scraper' | 'gazette_portal';
  url: string;
  category: CategoryType;
  language: LanguageCode;
  fetchIntervalMinutes: number;
  isActive: boolean;
  lastFetchedAt?: string;
  lastError?: string;
}

export interface AIToolFeature {
  id: string;
  title: string;
  tagline: string;
  description: string;
  iconName: string;
  badge: string;
  status: 'Live' | 'Beta' | 'Coming Soon';
  metrics: string;
}
