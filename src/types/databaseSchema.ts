/**
 * WANTIVA Database Schema & Content Structure Specification
 * Maps 1:1 to the Current WANTIVA Homepage Components & Content Types
 * Prepared for Automated Data Ingestion & Pipeline Import
 */

import { CategoryType, LanguageCode } from './news';

/**
 * 1. Articles Table / Collection: `articles`
 * Stores all editorial news, state highlights, deep-tech intelligence, and editor's picks
 */
export interface ArticleDbRow {
  id: string; // Primary Key (e.g. 'art-ai-gpu-hub' or UUID)
  title: string;
  slug: string;
  summary: string;
  content: string[]; // Or JSON array of paragraph strings
  raw_content?: string; // Original full raw text/HTML from source
  category: CategoryType;
  secondary_category?: string;
  sub_category?: string;
  image_url: string;
  image_caption?: string;
  author_id?: string;
  author_name: string;
  author_role: string;
  author_avatar: string;
  author_verified: boolean;
  author_bureau?: string;
  published_at: string; // Formatted display string e.g. "12 minutes ago"
  published_timestamp: number; // UTC Epoch Timestamp in ms for sorting & range queries
  read_time_minutes: number;
  is_breaking: boolean;
  is_featured: boolean;
  is_editors_pick: boolean;
  is_trending: boolean;
  trending_rank?: number;
  views: number;
  ai_key_points: string[]; // JSON Array of bullet summaries
  ai_credibility_score: number; // 0 - 100
  ai_sentiment: 'Objective' | 'Positive' | 'Analytical' | 'Critical';
  ai_fact_checked: boolean;
  ai_reading_difficulty: 'Easy' | 'Intermediate' | 'Deep Dive';
  tags: string[]; // Array of topic hashtags
  location?: string;
  source_url?: string;
  source_name?: string;
  source_feed_id?: string;
  source_guid?: string;
  language: LanguageCode;
  crawled_at?: string;
  updated_at?: string;
  status: 'draft' | 'published' | 'archived' | 'pending_review';
  audio_url?: string;
}

/**
 * 2. Breaking News Ticker Table / Collection: `breaking_news`
 * Powers the real-time breaking news dispatch radar
 */
export interface BreakingNewsDbRow {
  id: string; // Primary Key
  text: string;
  category: string;
  time_ago: string;
  link_article_id: string; // Foreign Key -> articles.id
  is_urgent: boolean;
  source_name?: string;
  source_url?: string;
  priority: number; // 1 to 10
  published_at: string;
  expires_at?: string; // Automated eviction timestamp
  created_at: string;
}

/**
 * 3. Financial Markets Table / Collection: `market_indices`
 * Powers the live Sensex, Nifty, Forex, and Gold market tracker
 */
export interface MarketIndexDbRow {
  symbol: string; // Primary Key (e.g. 'SENSEX', 'NIFTY 50')
  name: string;
  value: string;
  change: string;
  percent_change?: string;
  is_positive: boolean;
  exchange: 'BSE' | 'NSE' | 'FOREX' | 'MCX';
  currency: string;
  last_updated: string;
}

/**
 * 4. Regional State Gazettes Table / Collection: `regional_gazettes`
 * Powers the State Master Plan, Government Dockets, and Official Notifications
 */
export interface RegionalGazetteDbRow {
  id: string; // Primary Key
  title: string;
  state: 'Telangana' | 'Andhra Pradesh' | 'National' | 'Other';
  bureau: string;
  department: string;
  gazette_number?: string;
  document_url?: string;
  summary?: string;
  official_status: 'Gazetted' | 'Cabinet Approved' | 'Under Review';
  published_at: string;
}

/**
 * 5. Tech Ecosystem Metrics Table / Collection: `tech_metrics`
 * Powers the Technology & AI Desk compute pool & fab trackers
 */
export interface TechMetricDbRow {
  id: string; // Primary Key
  metric_name: string;
  metric_value: string;
  metric_change: string;
  status: 'Live' | 'Expanding' | 'Benchmarked' | 'Growing';
  category: 'Compute' | 'Hardware' | 'Models' | 'Funding';
  last_updated: string;
}

/**
 * 6. Creators & Journalists Table / Collection: `creators`
 * Powers Creator Spotlights and bylines in Creator Hub
 */
export interface CreatorDbRow {
  id: string; // Primary Key
  name: string;
  handle: string;
  role: string;
  bio: string;
  avatar: string;
  articles_count: number;
  subscribers_count: string;
  monthly_earnings: string;
  category: string;
  badges: string[];
  is_verified: boolean;
  created_at: string;
}

/**
 * 7. Creator Applications Table / Collection: `creator_applications`
 * Stores submissions from the Creator Apply Modal
 */
export interface CreatorApplicationDbRow {
  id: string; // Primary Key
  full_name: string;
  email: string;
  phone: string;
  primary_beat: string;
  portfolio_url?: string;
  experience_years: number;
  sample_pitch: string;
  status: 'pending' | 'approved' | 'rejected';
  submitted_at: string;
}

/**
 * 8. Newsletter Subscriptions Table / Collection: `newsletter_subscriptions`
 * Stores user subscription preferences and email registrations
 */
export interface NewsletterSubscriptionDbRow {
  id: string; // Primary Key
  email: string;
  topics: string[]; // JSON Array e.g. ["Daily Morning Brief", "AI & Tech Intelligence"]
  frequency: 'daily' | 'weekly' | 'breaking_alerts';
  status: 'active' | 'unsubscribed';
  subscribed_at: string;
  ip_address?: string;
}

/**
 * 9. AI Fact Checks Table / Collection: `ai_fact_checks`
 * Powers the AI Studio Fact-Checking Sandbox and automated article verification records
 */
export interface AIFactCheckDbRow {
  id: string; // Primary Key
  claim_text: string;
  verdict: 'VERIFIED' | 'FALSE' | 'MISLEADING' | 'UNVERIFIED';
  credibility_score: number;
  fact_checked_at: string;
  verified_by: string;
  sources_json: Array<{
    title: string;
    url: string;
    publisher: string;
    credibility: number;
  }>;
  summary_analysis: string;
}

/**
 * 10. Automated Data Feed Sources Table / Collection: `data_feed_sources`
 * Controls the automated web crawler / RSS / government portal ingestion jobs
 */
export interface DataFeedSourceDbRow {
  id: string; // Primary Key
  name: string;
  type: 'rss' | 'api' | 'scraper' | 'gazette_portal';
  url: string;
  target_category: CategoryType;
  language: LanguageCode;
  fetch_interval_minutes: number;
  is_active: boolean;
  last_fetched_at?: string;
  last_error?: string;
}
