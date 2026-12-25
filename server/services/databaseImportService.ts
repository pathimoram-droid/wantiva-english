/**
 * WANTIVA Secure Database Automatic Import Layer (Step 6)
 * 
 * Pipeline:
 * [Step 4 Processed Content]
 *        ↓
 * [Step 5 Content Validation & Duplicate Check]
 *        ↓ (ONLY VALID content)
 * [Database Schema Mapping (1:1 with Step 2 DatabaseSchema)]
 *        ↓
 * [Atomic Insert / Safe Idempotent Upsert]
 *        ↓
 * [Authoritative WANTIVA Stored Content + Audit Log Tracking]
 */

import {
  ArticleDbRow,
  BreakingNewsDbRow,
  MarketIndexDbRow,
  RegionalGazetteDbRow,
  TechMetricDbRow,
  AIFactCheckDbRow
} from '../../src/types/databaseSchema';
import {
  validateAndClassifyContent,
  ItemToValidate,
  FullValidationResult,
  ValidationStatus
} from './contentValidationService';
import { NEWS_ARTICLES, BREAKING_NEWS_ITEMS, MARKET_DATA } from '../../src/data/newsData';
import { formatPublishedDate } from './gnewsService';

export type DatabaseTableName =
  | 'articles'
  | 'breaking_news'
  | 'market_indices'
  | 'regional_gazettes'
  | 'tech_metrics'
  | 'ai_fact_checks'
  | 'import_audit_logs'
  | 'pending_review_queue';

export type ImportOperationType =
  | 'INSERTED'
  | 'UPDATED'
  | 'SKIPPED_IDEMPOTENT'
  | 'REJECTED_DUPLICATE'
  | 'REJECTED_INVALID'
  | 'REJECTED_STALE'
  | 'HELD_FOR_REVIEW';

export interface ImportAuditRecord {
  id: string;
  targetTable: DatabaseTableName;
  recordId: string;
  sourceUrl?: string;
  sourceName?: string;
  operation: ImportOperationType;
  validationStatus: ValidationStatus;
  timestamp: string;
  details: string;
  validationDiagnostics?: FullValidationResult;
}

export interface ImportResult {
  success: boolean;
  operation: ImportOperationType;
  targetTable: DatabaseTableName;
  recordId?: string;
  article?: ArticleDbRow;
  breakingNewsItem?: BreakingNewsDbRow;
  validation: FullValidationResult;
  auditRecord: ImportAuditRecord;
  message: string;
}

export interface DatabaseStateStats {
  totalArticles: number;
  totalBreakingNews: number;
  totalMarketIndices: number;
  totalRegionalGazettes: number;
  totalTechMetrics: number;
  totalAIFactChecks: number;
  totalAuditLogs: number;
  totalHeldForReview: number;
  lastImportAt?: string;
}

/**
 * In-Memory Server Database Store
 * Maintains authoritative state initialized from Step 2/Step 3 initial data.
 * All mutations are transaction-safe, idempotent, and audited.
 */
class WantivaDatabaseStore {
  private articles: Map<string, ArticleDbRow> = new Map();
  private breakingNews: Map<string, BreakingNewsDbRow> = enrichmentMapBreaking();
  private marketIndices: Map<string, MarketIndexDbRow> = new Map();
  private regionalGazettes: Map<string, RegionalGazetteDbRow> = new Map();
  private techMetrics: Map<string, TechMetricDbRow> = new Map();
  private aiFactChecks: Map<string, AIFactCheckDbRow> = new Map();
  private auditLogs: ImportAuditRecord[] = [];
  private reviewQueue: Array<{ item: ItemToValidate; validation: FullValidationResult; queuedAt: string }> = [];

  constructor() {
    this.initializeSeedData();
  }

  private initializeSeedData() {
    // 1. Seed Articles from Step 2/3 dataset
    for (const art of NEWS_ARTICLES) {
      const dbRow: ArticleDbRow = {
        id: art.id,
        title: art.title,
        slug: art.slug,
        summary: art.summary,
        content: art.content,
        category: art.category,
        secondary_category: (art as any).secondaryCategory || art.subCategory,
        sub_category: art.subCategory,
        image_url: art.imageUrl,
        image_caption: art.imageCaption,
        author_name: art.author.name,
        author_role: art.author.role,
        author_avatar: art.author.avatar,
        author_verified: art.author.verified,
        author_bureau: art.author.bureau,
        published_at: art.publishedAt,
        published_timestamp: art.publishedTimestamp,
        read_time_minutes: art.readTimeMinutes,
        is_breaking: art.isBreaking || false,
        is_featured: art.isFeatured || false,
        is_editors_pick: art.isEditorsPick || false,
        is_trending: art.isTrending || false,
        views: art.views || 1000,
        ai_key_points: art.aiSummary.keyPoints,
        ai_credibility_score: art.aiSummary.credibilityScore,
        ai_sentiment: art.aiSummary.sentiment,
        ai_fact_checked: art.aiSummary.factChecked,
        ai_reading_difficulty: art.aiSummary.readingDifficulty,
        tags: art.tags,
        location: art.location,
        source_url: art.sourceUrl,
        source_name: art.sourceName,
        source_guid: art.sourceGuid,
        language: art.language,
        crawled_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        status: art.status || 'published'
      };
      this.articles.set(dbRow.id, dbRow);
    }

    // 2. Seed Market Indices
    for (const mkt of MARKET_DATA) {
      const mktRow: MarketIndexDbRow = {
        symbol: mkt.symbol,
        name: mkt.name,
        value: mkt.value,
        change: mkt.change,
        is_positive: mkt.isPositive,
        exchange: mkt.symbol.includes('SENSEX') ? 'BSE' : mkt.symbol.includes('NIFTY') ? 'NSE' : 'FOREX',
        currency: mkt.symbol.includes('GOLD') || mkt.symbol.includes('USD') ? 'INR' : 'POINTS',
        last_updated: new Date().toISOString()
      };
      this.marketIndices.set(mktRow.symbol, mktRow);
    }
  }

  /**
   * Retrieves an article by ID, slug, or source URL
   */
  public findArticleByIdOrUrl(id?: string, sourceUrl?: string, slug?: string): ArticleDbRow | undefined {
    if (id && this.articles.has(id)) {
      return this.articles.get(id);
    }
    if (slug) {
      for (const art of this.articles.values()) {
        if (art.slug === slug) return art;
      }
    }
    if (sourceUrl) {
      const cleanUrl = sourceUrl.trim().toLowerCase().replace(/\/$/, '');
      for (const art of this.articles.values()) {
        if (art.source_url && art.source_url.trim().toLowerCase().replace(/\/$/, '') === cleanUrl) {
          return art;
        }
      }
    }
    return undefined;
  }

  /**
   * Returns all current articles formatted as standard items for duplicate comparisons
   */
  public getAllArticlesAsValidationItems(): ItemToValidate[] {
    return Array.from(this.articles.values()).map((art) => ({
      id: art.id,
      title: art.title,
      slug: art.slug,
      summary: art.summary,
      content: art.content,
      category: art.category,
      location: art.location,
      language: art.language,
      sourceUrl: art.source_url,
      sourceName: art.source_name,
      publishedAt: art.published_at,
      publishedTimestamp: art.published_timestamp,
      isBreaking: art.is_breaking,
      tags: art.tags
    }));
  }

  /**
   * Safe Atomic Import for Validated News Articles
   * Enforces Idempotency, Timestamp Monotonicity, and Secondary Breaking News Table Sync
   */
  public importValidatedArticle(
    item: ItemToValidate,
    validation: FullValidationResult
  ): ImportResult {
    const timestamp = new Date().toISOString();
    const auditId = `audit-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

    // DUPLICATE & INVALID SAFETY GUARD
    // A content item marked DUPLICATE, INVALID, STALE, or REQUIRES_REVIEW must NOT be imported as normal production content
    if (validation.status === 'INVALID') {
      const auditRecord: ImportAuditRecord = {
        id: auditId,
        targetTable: 'articles',
        recordId: item.id || 'unassigned',
        sourceUrl: item.sourceUrl,
        sourceName: item.sourceName,
        operation: 'REJECTED_INVALID',
        validationStatus: 'INVALID',
        timestamp,
        details: `Article rejected due to fatal field integrity violations: ${validation.violations.map((v) => v.message).join('; ')}`,
        validationDiagnostics: validation
      };
      this.auditLogs.unshift(auditRecord);
      return {
        success: false,
        operation: 'REJECTED_INVALID',
        targetTable: 'articles',
        recordId: item.id,
        validation,
        auditRecord,
        message: 'Import blocked: Article failed mandatory schema integrity validation.'
      };
    }

    if (validation.status === 'DUPLICATE') {
      const auditRecord: ImportAuditRecord = {
        id: auditId,
        targetTable: 'articles',
        recordId: item.id || 'unassigned',
        sourceUrl: item.sourceUrl,
        sourceName: item.sourceName,
        operation: 'REJECTED_DUPLICATE',
        validationStatus: 'DUPLICATE',
        timestamp,
        details: `Article rejected as duplicate of existing entry (${validation.duplicate.matchedArticleId}): ${validation.duplicate.explanation}`,
        validationDiagnostics: validation
      };
      this.auditLogs.unshift(auditRecord);
      return {
        success: false,
        operation: 'REJECTED_DUPLICATE',
        targetTable: 'articles',
        recordId: item.id,
        validation,
        auditRecord,
        message: `Import blocked: Item identified as duplicate (${validation.duplicate.duplicateType}).`
      };
    }

    if (validation.status === 'STALE') {
      const auditRecord: ImportAuditRecord = {
        id: auditId,
        targetTable: 'articles',
        recordId: item.id || 'unassigned',
        sourceUrl: item.sourceUrl,
        sourceName: item.sourceName,
        operation: 'REJECTED_STALE',
        validationStatus: 'STALE',
        timestamp,
        details: `Article rejected as stale content (${validation.freshness.ageHours}h old).`,
        validationDiagnostics: validation
      };
      this.auditLogs.unshift(auditRecord);
      return {
        success: false,
        operation: 'REJECTED_STALE',
        targetTable: 'articles',
        recordId: item.id,
        validation,
        auditRecord,
        message: 'Import blocked: Article is older than maximum freshness window.'
      };
    }

    if (validation.status === 'REQUIRES_REVIEW') {
      this.reviewQueue.unshift({
        item,
        validation,
        queuedAt: timestamp
      });
      const auditRecord: ImportAuditRecord = {
        id: auditId,
        targetTable: 'pending_review_queue',
        recordId: item.id || 'unassigned',
        sourceUrl: item.sourceUrl,
        sourceName: item.sourceName,
        operation: 'HELD_FOR_REVIEW',
        validationStatus: 'REQUIRES_REVIEW',
        timestamp,
        details: `Article held in review queue: ${validation.freshness.explanation || 'Pending editorial verification'}`,
        validationDiagnostics: validation
      };
      this.auditLogs.unshift(auditRecord);
      return {
        success: false,
        operation: 'HELD_FOR_REVIEW',
        targetTable: 'pending_review_queue',
        recordId: item.id,
        validation,
        auditRecord,
        message: 'Item held in pending_review queue awaiting manual clearance.'
      };
    }

    // MAP TO STANDARDIZED ARTICLE DB ROW (Step 2 Schema)
    const recordId = item.id || `art-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const slug =
      item.slug ||
      (item.title || '')
        .toLowerCase()
        .replace(/[^\w\s-]/g, '')
        .replace(/\s+/g, '-')
        .slice(0, 80);

    const contentParagraphs: string[] = Array.isArray(item.content)
      ? item.content
      : typeof item.content === 'string'
      ? [item.content]
      : [item.summary || ''];

    const existingRecord = this.findArticleByIdOrUrl(recordId, item.sourceUrl, slug);

    // IDEMPOTENCY CHECK & TIMELINE MONOTONICITY
    if (existingRecord) {
      const incomingTimestamp = item.publishedTimestamp || 0;
      const existingTimestamp = existingRecord.published_timestamp || 0;

      // If incoming article is older than existing record, never overwrite newer info with older info
      if (incomingTimestamp > 0 && existingTimestamp > 0 && incomingTimestamp < existingTimestamp) {
        const auditRecord: ImportAuditRecord = {
          id: auditId,
          targetTable: 'articles',
          recordId: existingRecord.id,
          sourceUrl: item.sourceUrl,
          sourceName: item.sourceName,
          operation: 'SKIPPED_IDEMPOTENT',
          validationStatus: 'VALID',
          timestamp,
          details: `Skipped update: Existing record (${existingRecord.id}) has a newer publication timestamp (${existingTimestamp} > ${incomingTimestamp}).`
        };
        this.auditLogs.unshift(auditRecord);
        return {
          success: true,
          operation: 'SKIPPED_IDEMPOTENT',
          targetTable: 'articles',
          recordId: existingRecord.id,
          article: existingRecord,
          validation,
          auditRecord,
          message: 'Idempotent skip: Existing article is already up to date.'
        };
      }

      // If exact same record or no new content, safely acknowledge idempotency
      if (
        existingRecord.title === item.title &&
        existingRecord.summary === item.summary &&
        existingRecord.source_url === item.sourceUrl
      ) {
        const auditRecord: ImportAuditRecord = {
          id: auditId,
          targetTable: 'articles',
          recordId: existingRecord.id,
          sourceUrl: item.sourceUrl,
          sourceName: item.sourceName,
          operation: 'SKIPPED_IDEMPOTENT',
          validationStatus: 'VALID',
          timestamp,
          details: `Idempotent execution: Identical validated article (${existingRecord.id}) already stored.`
        };
        this.auditLogs.unshift(auditRecord);
        return {
          success: true,
          operation: 'SKIPPED_IDEMPOTENT',
          targetTable: 'articles',
          recordId: existingRecord.id,
          article: existingRecord,
          validation,
          auditRecord,
          message: 'Idempotent skip: Identical article already exists in database.'
        };
      }

      // Safe In-Place Update
      const updatedArticle: ArticleDbRow = {
        ...existingRecord,
        title: item.title || existingRecord.title,
        slug,
        summary: item.summary || existingRecord.summary,
        content: contentParagraphs.length > 0 ? contentParagraphs : existingRecord.content,
        category: (item.category as any) || existingRecord.category,
        image_url: item.imageUrl || existingRecord.image_url,
        published_at: item.publishedAt || existingRecord.published_at,
        published_timestamp: item.publishedTimestamp || existingRecord.published_timestamp,
        is_breaking: Boolean(item.isBreaking && validation.freshness.canBeBreaking),
        ai_key_points: item.aiSummary?.keyPoints || existingRecord.ai_key_points,
        ai_credibility_score: item.aiSummary?.credibilityScore || existingRecord.ai_credibility_score,
        tags: item.tags || existingRecord.tags,
        location: item.location || existingRecord.location,
        source_url: item.sourceUrl || existingRecord.source_url,
        source_name: item.sourceName || existingRecord.source_name,
        language: (item.language as any) || existingRecord.language,
        updated_at: timestamp
      };

      this.articles.set(existingRecord.id, updatedArticle);

      // Synchronize Breaking News Table
      let breakingItem: BreakingNewsDbRow | undefined;
      if (updatedArticle.is_breaking) {
        breakingItem = this.upsertBreakingNewsItem(updatedArticle);
      }

      const auditRecord: ImportAuditRecord = {
        id: auditId,
        targetTable: 'articles',
        recordId: existingRecord.id,
        sourceUrl: updatedArticle.source_url,
        sourceName: updatedArticle.source_name,
        operation: 'UPDATED',
        validationStatus: 'VALID',
        timestamp,
        details: `Successfully updated existing article record (${existingRecord.id}) with fresh validated data.`
      };
      this.auditLogs.unshift(auditRecord);

      return {
        success: true,
        operation: 'UPDATED',
        targetTable: 'articles',
        recordId: existingRecord.id,
        article: updatedArticle,
        breakingNewsItem: breakingItem,
        validation,
        auditRecord,
        message: 'Successfully updated existing database record.'
      };
    }

    // Fresh Insert
    const newArticle: ArticleDbRow = {
      id: recordId,
      title: item.title!,
      slug,
      summary: item.summary || (contentParagraphs[0] ? contentParagraphs[0].slice(0, 200) : ''),
      content: contentParagraphs,
      category: (item.category as any) || 'World',
      sub_category: (item as any).subCategory || (item.category === 'World' ? 'Global Affairs' : 'General'),
      image_url:
        item.imageUrl ||
        'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&w=1200&q=80',
      image_caption: (item as any).imageCaption || `Reporting on ${item.title}`,
      author_name: (item as any).author?.name || `${item.sourceName || 'WANTIVA'} Wire Correspondent`,
      author_role: (item as any).author?.role || 'Verified News Desk',
      author_avatar: (item as any).author?.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=120&q=80',
      author_verified: true,
      author_bureau: (item as any).author?.bureau || item.location || 'Central Desk',
      published_at: formatPublishedDate(item.publishedAt || item.publishedTimestamp).timeStr,
      published_timestamp: formatPublishedDate(item.publishedAt || item.publishedTimestamp).timestamp,
      read_time_minutes: Math.max(1, Math.ceil((contentParagraphs.join(' ').length || 500) / 700)),
      is_breaking: Boolean(item.isBreaking && validation.freshness.canBeBreaking),
      is_featured: false,
      is_editors_pick: false,
      is_trending: true,
      views: 1,
      ai_key_points: item.aiSummary?.keyPoints || [
        'Live intelligence processed and validated via WANTIVA verified ingestion pipeline.'
      ],
      ai_credibility_score: item.aiSummary?.credibilityScore || 95,
      ai_sentiment: 'Objective',
      ai_fact_checked: true,
      ai_reading_difficulty: 'Intermediate',
      tags: item.tags || [`#${((item.category as string) || 'News').replace(/\s+/g, '')}`, '#WANTIVA'],
      location: item.location || 'Regional Bureau',
      source_url: item.sourceUrl,
      source_name: item.sourceName || 'Verified Wire',
      source_guid: (item as any).sourceGuid || recordId,
      language: (item.language as any) || 'en',
      crawled_at: timestamp,
      updated_at: timestamp,
      status: 'published'
    };

    this.articles.set(newArticle.id, newArticle);

    // Synchronize Breaking News Table if applicable
    let breakingItem: BreakingNewsDbRow | undefined;
    if (newArticle.is_breaking) {
      breakingItem = this.upsertBreakingNewsItem(newArticle);
    }

    const auditRecord: ImportAuditRecord = {
      id: auditId,
      targetTable: 'articles',
      recordId: newArticle.id,
      sourceUrl: newArticle.source_url,
      sourceName: newArticle.source_name,
      operation: 'INSERTED',
      validationStatus: 'VALID',
      timestamp,
      details: `Successfully inserted new validated article into "articles" table (${newArticle.id}).`
    };
    this.auditLogs.unshift(auditRecord);

    return {
      success: true,
      operation: 'INSERTED',
      targetTable: 'articles',
      recordId: newArticle.id,
      article: newArticle,
      breakingNewsItem: breakingItem,
      validation,
      auditRecord,
      message: 'Article successfully imported into WANTIVA production database.'
    };
  }

  /**
   * Helper to sync Breaking News Table
   */
  private upsertBreakingNewsItem(article: ArticleDbRow): BreakingNewsDbRow {
    const breakingId = `brk-${article.id.replace(/^art-/, '')}`;
    const pubDateInfo = formatPublishedDate(article.published_timestamp || article.published_at);
    const breakingRow: BreakingNewsDbRow = {
      id: breakingId,
      text: article.title,
      category: article.category,
      time_ago: pubDateInfo.timeStr,
      link_article_id: article.id,
      is_urgent: true,
      source_name: article.source_name,
      source_url: article.source_url,
      priority: 9,
      published_at: pubDateInfo.timeStr,
      created_at: new Date().toISOString()
    };
    this.breakingNews.set(breakingId, breakingRow);
    return breakingRow;
  }

  /**
   * Complete Pipeline Execution:
   * Takes Candidate Item -> Runs Step 5 Validation -> If Valid, Imports to Database -> Returns Full Diagnostics
   */
  public processAndImport(candidate: ItemToValidate): ImportResult {
    const existingCorpus = this.getAllArticlesAsValidationItems();
    const validation = validateAndClassifyContent(candidate, existingCorpus);
    return this.importValidatedArticle(candidate, validation);
  }

  /**
   * Returns current database stats and recent audit logs
   */
  public getStats(): DatabaseStateStats {
    return {
      totalArticles: this.articles.size,
      totalBreakingNews: this.breakingNews.size,
      totalMarketIndices: this.marketIndices.size,
      totalRegionalGazettes: this.regionalGazettes.size,
      totalTechMetrics: this.techMetrics.size,
      totalAIFactChecks: this.aiFactChecks.size,
      totalAuditLogs: this.auditLogs.length,
      totalHeldForReview: this.reviewQueue.length,
      lastImportAt: this.auditLogs[0]?.timestamp
    };
  }

  public getRecentAuditLogs(limit: number = 20): ImportAuditRecord[] {
    return this.auditLogs.slice(0, limit);
  }

  public getArticleById(id: string): ArticleDbRow | undefined {
    return this.articles.get(id);
  }

  /**
   * Retrieves all published articles from the database with filtering, search, and sorting
   * Only returns articles with status === 'published' (excludes invalid, stale, duplicate, or pending review)
   */
  public getPublishedArticles(options: {
    category?: string;
    search?: string;
    region?: string;
    onlyBreaking?: boolean;
    onlyFeatured?: boolean;
    onlyEditorsPick?: boolean;
    limit?: number;
    sort?: 'newest' | 'views' | 'trending';
  } = {}): ArticleDbRow[] {
    let result = Array.from(this.articles.values()).filter((art) => art.status === 'published');

    // 1. Filter by Category
    if (options.category && options.category !== 'All') {
      const targetCat = options.category.toLowerCase().trim();
      result = result.filter((art) => {
        const primaryCat = (art.category || '').toLowerCase().trim();
        const secondaryCat = (art.secondary_category || '').toLowerCase().trim();
        const subCat = (art.sub_category || '').toLowerCase().trim();
        const loc = (art.location || '').toLowerCase().trim();
        const tagMatch = art.tags?.some((t) => t.toLowerCase().includes(targetCat));
        
        if (targetCat === 'ai') {
          return primaryCat === 'ai' || primaryCat.includes('ai') || secondaryCat.includes('ai') || subCat.includes('ai') || tagMatch;
        }
        if (targetCat === 'technology') {
          return primaryCat === 'technology' || primaryCat.includes('tech') || secondaryCat.includes('tech') || subCat.includes('tech') || tagMatch;
        }
        if (targetCat === 'india') {
          return primaryCat === 'india' || secondaryCat === 'india' || subCat === 'india' || loc.includes('india') || loc.includes('delhi') || loc.includes('mumbai') || loc.includes('hyderabad') || loc.includes('bengaluru') || tagMatch;
        }
        if (targetCat === 'politics') {
          return primaryCat === 'politics' || secondaryCat === 'politics' || subCat === 'politics' || tagMatch;
        }
        if (targetCat === 'viral/trending' || targetCat.includes('trending') || targetCat.includes('viral')) {
          return art.is_trending || art.is_breaking || primaryCat === 'lifestyle' || (art.views && art.views > 15000) || tagMatch;
        }
        if (targetCat === 'yoga') {
          return primaryCat === 'yoga' || secondaryCat === 'yoga' || subCat === 'yoga' || tagMatch || (art.title && /yoga|pranayama|asana|meditation/i.test(art.title));
        }
        if (targetCat === 'telangana' || targetCat === 'andhra pradesh' || targetCat === 'world') {
          return primaryCat === targetCat || secondaryCat === targetCat || loc.includes(targetCat) || tagMatch;
        }
        return primaryCat === targetCat || secondaryCat === targetCat || subCat === targetCat || loc.includes(targetCat) || tagMatch;
      });
    }

    // 2. Filter by Search Query
    if (options.search && options.search.trim().length > 0) {
      const q = options.search.toLowerCase().trim();
      result = result.filter((art) => {
        const titleMatch = art.title.toLowerCase().includes(q);
        const summaryMatch = art.summary.toLowerCase().includes(q);
        const tagsMatch = art.tags?.some((t) => t.toLowerCase().includes(q));
        const locationMatch = art.location?.toLowerCase().includes(q);
        const sourceMatch = art.source_name?.toLowerCase().includes(q);
        return titleMatch || summaryMatch || tagsMatch || locationMatch || sourceMatch;
      });
    }

    // 3. Filter by Region
    if (options.region && options.region.trim().length > 0) {
      const r = options.region.toLowerCase().trim();
      result = result.filter((art) => art.location && art.location.toLowerCase().includes(r));
    }

    // 4. Filter by Breaking / Featured / Editor's Pick
    if (options.onlyBreaking) {
      result = result.filter((art) => art.is_breaking);
    }
    if (options.onlyFeatured) {
      result = result.filter((art) => art.is_featured);
    }
    if (options.onlyEditorsPick) {
      result = result.filter((art) => art.is_editors_pick);
    }

    // 5. Sorting: Prefer newest valid records (published_timestamp descending)
    const targetCat = options.category && options.category !== 'All' ? options.category.toLowerCase().trim() : null;
    
    if (options.sort === 'views') {
      result.sort((a, b) => {
        if (targetCat) {
          const aPrimary = (a.category || '').toLowerCase().trim() === targetCat ? 1 : 0;
          const bPrimary = (b.category || '').toLowerCase().trim() === targetCat ? 1 : 0;
          if (aPrimary !== bPrimary) return bPrimary - aPrimary;
        }
        return (b.views || 0) - (a.views || 0);
      });
    } else if (options.sort === 'trending') {
      result.sort((a, b) => {
        if (targetCat) {
          const aPrimary = (a.category || '').toLowerCase().trim() === targetCat ? 1 : 0;
          const bPrimary = (b.category || '').toLowerCase().trim() === targetCat ? 1 : 0;
          if (aPrimary !== bPrimary) return bPrimary - aPrimary;
        }
        if (a.is_trending && !b.is_trending) return -1;
        if (!a.is_trending && b.is_trending) return 1;
        return (b.published_timestamp || 0) - (a.published_timestamp || 0);
      });
    } else {
      // Default: Newest valid records first (published_timestamp descending)
      result.sort((a, b) => {
        if (targetCat) {
          const aPrimary = (a.category || '').toLowerCase().trim() === targetCat ? 1 : 0;
          const bPrimary = (b.category || '').toLowerCase().trim() === targetCat ? 1 : 0;
          if (aPrimary !== bPrimary) return bPrimary - aPrimary;
        }
        return (b.published_timestamp || 0) - (a.published_timestamp || 0);
      });
    }

    // 6. Limit
    if (options.limit && options.limit > 0) {
      result = result.slice(0, options.limit);
    }

    return result;
  }

  /**
   * Retrieves live breaking news items
   */
  public getBreakingNews(limit: number = 10): BreakingNewsDbRow[] {
    return Array.from(this.breakingNews.values())
      .sort((a, b) => (b.priority || 0) - (a.priority || 0))
      .slice(0, limit);
  }

  /**
   * Retrieves live market indices
   */
  public getMarketIndices(): MarketIndexDbRow[] {
    return Array.from(this.marketIndices.values());
  }
}

/**
 * Transforms an ArticleDbRow into the standard NewsArticle format consumed by the frontend
 */
export function mapDbRowToNewsArticle(row: ArticleDbRow): any {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    summary: row.summary,
    content: Array.isArray(row.content) ? row.content : [row.summary],
    category: row.category,
    secondaryCategory: row.secondary_category,
    subCategory: row.sub_category,
    imageUrl: row.image_url || 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&w=1200&q=80',
    imageCaption: row.image_caption,
    author: {
      name: row.author_name || 'WANTIVA Bureau',
      role: row.author_role || 'Senior Editorial Desk',
      avatar: row.author_avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      verified: row.author_verified ?? true,
      bureau: row.author_bureau || row.location || 'Editorial Bureau'
    },
    publishedAt: row.published_at,
    publishedTimestamp: row.published_timestamp,
    readTimeMinutes: row.read_time_minutes || 3,
    isBreaking: row.is_breaking,
    isFeatured: row.is_featured,
    isEditorsPick: row.is_editors_pick,
    isTrending: row.is_trending,
    trendingRank: row.trending_rank,
    views: row.views || 100,
    aiSummary: {
      keyPoints: row.ai_key_points || [],
      credibilityScore: row.ai_credibility_score || 95,
      sentiment: row.ai_sentiment || 'Objective',
      factChecked: row.ai_fact_checked ?? true,
      readingDifficulty: row.ai_reading_difficulty || 'Intermediate'
    },
    tags: row.tags || [],
    location: row.location,
    sourceUrl: row.source_url,
    sourceName: row.source_name,
    sourceGuid: row.source_guid,
    language: row.language || 'en',
    crawledAt: row.crawled_at,
    updatedAt: row.updated_at,
    status: row.status
  };
}

function enrichmentMapBreaking(): Map<string, BreakingNewsDbRow> {
  const map = new Map<string, BreakingNewsDbRow>();
  for (const item of BREAKING_NEWS_ITEMS) {
    map.set(item.id, {
      id: item.id,
      text: item.text,
      category: item.category,
      time_ago: item.timeAgo,
      link_article_id: item.linkId,
      is_urgent: item.isUrgent || false,
      priority: 5,
      published_at: item.timeAgo,
      created_at: new Date().toISOString()
    });
  }
  return map;
}

// Global Singleton Instance for Express server lifetime
export const wantivaDb = new WantivaDatabaseStore();
