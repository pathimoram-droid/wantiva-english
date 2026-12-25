/**
 * WANTIVA Content Validation & Duplicate Detection Engine (Step 5)
 * 
 * Pipeline:
 * [Collected / Structured Content] 
 *   -> [Field Completeness & Integrity Validation]
 *   -> [Freshness & Temporal Check]
 *   -> [Multi-Factor Duplicate & Event Clustering Detection]
 *   -> [Validation Status Assignment (VALID | DUPLICATE | REQUIRES_REVIEW | INVALID | STALE)]
 */

import { CategoryType, LanguageCode } from '../../src/types/news';

export type ValidationStatus = 'VALID' | 'DUPLICATE' | 'REQUIRES_REVIEW' | 'INVALID' | 'STALE';

export interface ValidationRuleViolation {
  ruleId: string;
  field: string;
  severity: 'FATAL' | 'WARNING';
  message: string;
}

export interface FreshnessAssessment {
  status: 'CURRENT_REALTIME' | 'RECENT_24H' | 'OLDER_RECENT' | 'STALE' | 'UNKNOWN';
  ageHours: number | null;
  isStale: boolean;
  canBeBreaking: boolean;
  assessedAt: string;
  publishedTimestamp: number | null;
  explanation: string;
}

export interface DuplicateDetectionResult {
  isDuplicate: boolean;
  duplicateType: 'EXACT_URL' | 'CANONICAL_ID' | 'IDENTICAL_TITLE' | 'EVENT_CLUSTER_DUPLICATE' | 'NONE';
  confidenceScore: number; // 0.0 - 1.0
  matchedArticleId?: string;
  matchedArticleTitle?: string;
  isLegitimateEventUpdate?: boolean;
  explanation: string;
}

export interface ItemToValidate {
  id?: string;
  title?: string;
  slug?: string;
  summary?: string;
  content?: string[] | string;
  category?: CategoryType | string;
  location?: string;
  language?: LanguageCode | string;
  sourceUrl?: string;
  sourceName?: string;
  sourceDomain?: string;
  sourceAttribution?: string;
  publishedAt?: string;
  publishedTimestamp?: number;
  retrievedAt?: string;
  isBreaking?: boolean;
  imageUrl?: string;
  tags?: string[];
  aiSummary?: {
    keyPoints?: string[];
    credibilityScore?: number;
    factChecked?: boolean;
  };
}

export interface FullValidationResult {
  status: ValidationStatus;
  isValidForImport: boolean;
  freshness: FreshnessAssessment;
  duplicate: DuplicateDetectionResult;
  violations: ValidationRuleViolation[];
  auditMetadata: {
    processedAt: string;
    rulesEvaluated: number;
    passedRules: number;
    failedRules: number;
  };
  normalizedItem?: ItemToValidate;
}

/**
 * Normalizes title text for similarity and fingerprinting
 * Strips punctuation, casing, filler words, and whitespace.
 */
export function normalizeTitleFingerprint(title: string): string {
  if (!title) return '';
  return title
    .toLowerCase()
    .replace(/[^\w\s\d]/g, ' ')
    .replace(/\b(the|a|an|in|on|at|of|for|to|with|and|by|is|are|was|were|as|from)\b/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Calculates Token Jaccard Similarity between two strings (0.0 to 1.0)
 */
export function calculateTextSimilarity(textA: string, textB: string): number {
  const normA = normalizeTitleFingerprint(textA);
  const normB = normalizeTitleFingerprint(textB);
  if (!normA || !normB) return 0;
  if (normA === normB) return 1.0;

  const tokensA = new Set(normA.split(' '));
  const tokensB = new Set(normB.split(' '));

  let intersection = 0;
  for (const token of tokensA) {
    if (tokensB.has(token)) intersection++;
  }

  const union = new Set([...tokensA, ...tokensB]).size;
  return union === 0 ? 0 : intersection / union;
}

/**
 * Extracts event keywords from title and summary to distinguish updates from exact duplicates
 */
export function extractEventDisambiguators(title: string, summary: string = ''): Set<string> {
  const combined = `${title} ${summary}`.toLowerCase();
  const disambiguators = new Set<string>();

  const updateMarkers = [
    'death toll', 'rescued', 'evacuated', 'operations', 'warning', 'red alert',
    'financial aid', 'compensation', 'dam water level', 'helpline', 'pm announces',
    'cm review', 'initial report', 'preliminary', 'ground dispatch', 'live updates',
    'survivors', 'damage assessment', 'infrastructure repairs'
  ];

  for (const marker of updateMarkers) {
    if (combined.includes(marker)) {
      disambiguators.add(marker);
    }
  }

  // Look for numbers/metrics (e.g. "15 dead", "500 rescued", "₹100 crore")
  const numbers = combined.match(/\b\d+(\.\d+)?\b/g);
  if (numbers) {
    for (const num of numbers.slice(0, 3)) {
      disambiguators.add(`num:${num}`);
    }
  }

  return disambiguators;
}

/**
 * Validates mandatory content fields and factual integrity
 */
export function validateContentFields(item: ItemToValidate): ValidationRuleViolation[] {
  const violations: ValidationRuleViolation[] = [];

  // 1. Title Validation
  if (!item.title || item.title.trim().length === 0) {
    violations.push({
      ruleId: 'REQ_TITLE_MISSING',
      field: 'title',
      severity: 'FATAL',
      message: 'Article title is required and cannot be empty.'
    });
  } else if (item.title.trim().length < 8) {
    violations.push({
      ruleId: 'REQ_TITLE_TOO_SHORT',
      field: 'title',
      severity: 'FATAL',
      message: 'Article title is insufficiently descriptive (less than 8 characters).'
    });
  }

  // 2. Source URL Validation
  if (!item.sourceUrl || item.sourceUrl.trim().length === 0) {
    violations.push({
      ruleId: 'REQ_SOURCE_URL_MISSING',
      field: 'sourceUrl',
      severity: 'FATAL',
      message: 'Source URL is missing. Every news item must have verifiable web attribution.'
    });
  } else {
    try {
      const parsedUrl = new URL(item.sourceUrl);
      if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
        violations.push({
          ruleId: 'REQ_SOURCE_URL_INVALID',
          field: 'sourceUrl',
          severity: 'FATAL',
          message: 'Source URL must use valid HTTP or HTTPS protocol.'
        });
      }
    } catch {
      violations.push({
        ruleId: 'REQ_SOURCE_URL_MALFORMED',
        field: 'sourceUrl',
        severity: 'FATAL',
        message: 'Source URL is malformed or unparseable.'
      });
    }
  }

  // 3. Source Name & Domain Identifiability
  if (!item.sourceName && !item.sourceDomain) {
    violations.push({
      ruleId: 'WARN_SOURCE_NAME_MISSING',
      field: 'sourceName',
      severity: 'WARNING',
      message: 'Source publishing outlet name or domain is unclassified.'
    });
  }

  // 4. Content / Summary Existence
  const hasSummary = Boolean(item.summary && item.summary.trim().length > 15);
  const hasContent = Boolean(
    (Array.isArray(item.content) && item.content.length > 0 && item.content[0].trim().length > 20) ||
    (typeof item.content === 'string' && item.content.trim().length > 20)
  );

  if (!hasSummary && !hasContent) {
    violations.push({
      ruleId: 'REQ_CONTENT_BODY_MISSING',
      field: 'content',
      severity: 'FATAL',
      message: 'Article has neither a valid summary nor content body paragraphs.'
    });
  }

  // 5. Category Validity
  const validCategories: string[] = [
    'India', 'Andhra Pradesh', 'Telangana', 'Technology', 'AI', 'World',
    'Politics', 'Business', 'Science', 'Sports', 'Entertainment', 'Health',
    'Education', 'Yoga', 'Lifestyle', 'Viral/Trending', 'General'
  ];
  if (!item.category || !validCategories.includes(item.category as string)) {
    violations.push({
      ruleId: 'WARN_CATEGORY_UNCLASSIFIED',
      field: 'category',
      severity: 'WARNING',
      message: `Category "${item.category || ''}" is not recognized in standard WANTIVA taxonomy.`
    });
  }

  // 6. Language Identifiability
  if (!item.language) {
    violations.push({
      ruleId: 'WARN_LANGUAGE_MISSING',
      field: 'language',
      severity: 'WARNING',
      message: 'Content language was not explicitly identified (defaulting to English).'
    });
  }

  return violations;
}

/**
 * Validates Content Freshness & Temporal Authenticity
 */
export function assessContentFreshness(item: ItemToValidate, maxFreshnessHours: number = 72): FreshnessAssessment {
  const now = Date.now();
  const assessedAt = new Date().toISOString();

  // If timestamp is not provided, evaluate publication string or mark unknown
  if (!item.publishedTimestamp || isNaN(item.publishedTimestamp)) {
    // Check if relative string indicates recent
    const pubStr = (item.publishedAt || '').toLowerCase();
    if (pubStr.includes('minute') || pubStr.includes('hour') || pubStr.includes('today') || pubStr.includes('just now')) {
      return {
        status: 'CURRENT_REALTIME',
        ageHours: 1,
        isStale: false,
        canBeBreaking: true,
        assessedAt,
        publishedTimestamp: null,
        explanation: `Publication indicated as recent ("${item.publishedAt}").`
      };
    }

    return {
      status: 'UNKNOWN',
      ageHours: null,
      isStale: false,
      canBeBreaking: false,
      assessedAt,
      publishedTimestamp: null,
      explanation: 'Publication timestamp was not provided by source; requires editorial review.'
    };
  }

  const ageMs = now - item.publishedTimestamp;
  const ageHours = Math.max(0, ageMs / (1000 * 60 * 60));

  if (ageHours <= 6) {
    return {
      status: 'CURRENT_REALTIME',
      ageHours: Math.round(ageHours * 10) / 10,
      isStale: false,
      canBeBreaking: true,
      assessedAt,
      publishedTimestamp: item.publishedTimestamp,
      explanation: `Article is current and newly published (${Math.round(ageHours * 10) / 10} hours old). Eligible for breaking news radar.`
    };
  }

  if (ageHours <= 24) {
    return {
      status: 'RECENT_24H',
      ageHours: Math.round(ageHours * 10) / 10,
      isStale: false,
      canBeBreaking: true,
      assessedAt,
      publishedTimestamp: item.publishedTimestamp,
      explanation: `Article is recent (${Math.round(ageHours)} hours old). Suitable for primary category feeds.`
    };
  }

  if (ageHours <= maxFreshnessHours) {
    return {
      status: 'OLDER_RECENT',
      ageHours: Math.round(ageHours),
      isStale: false,
      canBeBreaking: false,
      assessedAt,
      publishedTimestamp: item.publishedTimestamp,
      explanation: `Article is within the extended freshness window (${Math.round(ageHours)} hours old). Cannot be marked as breaking.`
    };
  }

  return {
    status: 'STALE',
    ageHours: Math.round(ageHours),
    isStale: true,
    canBeBreaking: false,
    assessedAt,
    publishedTimestamp: item.publishedTimestamp,
    explanation: `Article is stale (${Math.round(ageHours)} hours old, exceeding ${maxFreshnessHours}h limit). Must not be ingested as current news.`
  };
}

/**
 * Checks for Duplicates against existing/known dataset
 * Evaluates exact URLs, canonical IDs, normalized title similarity, and event clustering
 */
export function detectDuplicateContent(
  candidate: ItemToValidate,
  existingItems: ItemToValidate[]
): DuplicateDetectionResult {
  if (!existingItems || existingItems.length === 0) {
    return {
      isDuplicate: false,
      duplicateType: 'NONE',
      confidenceScore: 0,
      explanation: 'No existing articles in index to compare against.'
    };
  }

  const candUrl = candidate.sourceUrl?.trim().toLowerCase().replace(/\/$/, '');
  const candTitle = candidate.title || '';
  const candFingerprint = normalizeTitleFingerprint(candTitle);
  const candDisambiguators = extractEventDisambiguators(candTitle, candidate.summary);

  for (const existing of existingItems) {
    const existUrl = existing.sourceUrl?.trim().toLowerCase().replace(/\/$/, '');
    const existTitle = existing.title || '';
    const existFingerprint = normalizeTitleFingerprint(existTitle);

    // 1. Exact Source URL Match
    if (candUrl && existUrl && candUrl === existUrl) {
      return {
        isDuplicate: true,
        duplicateType: 'EXACT_URL',
        confidenceScore: 1.0,
        matchedArticleId: existing.id,
        matchedArticleTitle: existing.title,
        isLegitimateEventUpdate: false,
        explanation: `Exact source URL match with existing article "${existing.title}" (${existing.id}).`
      };
    }

    // 2. Canonical ID Match
    if (candidate.id && existing.id && candidate.id === existing.id) {
      return {
        isDuplicate: true,
        duplicateType: 'CANONICAL_ID',
        confidenceScore: 1.0,
        matchedArticleId: existing.id,
        matchedArticleTitle: existing.title,
        isLegitimateEventUpdate: false,
        explanation: `Exact canonical article identifier match with "${existing.id}".`
      };
    }

    // 3. Exact Normalized Title Match
    if (candFingerprint && existFingerprint && candFingerprint === existFingerprint) {
      return {
        isDuplicate: true,
        duplicateType: 'IDENTICAL_TITLE',
        confidenceScore: 0.98,
        matchedArticleId: existing.id,
        matchedArticleTitle: existing.title,
        isLegitimateEventUpdate: false,
        explanation: `Identical normalized headline found in existing article "${existing.title}".`
      };
    }

    // 4. High Semantic / Token Similarity (> 0.70) — Event Clustering vs Legitimate Update Check
    const similarity = calculateTextSimilarity(candTitle, existTitle);
    if (similarity >= 0.65) {
      const existDisambiguators = extractEventDisambiguators(existTitle, existing.summary);

      // Check if both articles cover the same event but contain distinct update markers
      let hasDistinctMarkers = false;
      for (const marker of candDisambiguators) {
        if (!existDisambiguators.has(marker)) {
          hasDistinctMarkers = true;
          break;
        }
      }
      for (const marker of existDisambiguators) {
        if (!candDisambiguators.has(marker)) {
          hasDistinctMarkers = true;
          break;
        }
      }

      if (hasDistinctMarkers && similarity < 0.85) {
        // Legitimate separate development / update about the same ongoing event
        return {
          isDuplicate: false,
          duplicateType: 'NONE',
          confidenceScore: similarity,
          matchedArticleId: existing.id,
          matchedArticleTitle: existing.title,
          isLegitimateEventUpdate: true,
          explanation: `Related to ongoing event "${existing.title}", but contains distinct update markers/metrics (similarity: ${(similarity * 100).toFixed(1)}%). Kept as distinct news update.`
        };
      }

      // If similarity is extremely high or no distinct update markers exist -> Cluster Duplicate
      return {
        isDuplicate: true,
        duplicateType: 'EVENT_CLUSTER_DUPLICATE',
        confidenceScore: similarity,
        matchedArticleId: existing.id,
        matchedArticleTitle: existing.title,
        isLegitimateEventUpdate: false,
        explanation: `Reports the same underlying event as "${existing.title}" without new distinct development markers (similarity: ${(similarity * 100).toFixed(1)}%). Deduplicated to prevent homepage card clutter.`
      };
    }
  }

  return {
    isDuplicate: false,
    duplicateType: 'NONE',
    confidenceScore: 0,
    explanation: 'Article is unique and distinct from all existing indexed content.'
  };
}

/**
 * Master Step 5 Validation Function:
 * Runs all validation rules, freshness checks, duplicate detection, and computes final status.
 */
export function validateAndClassifyContent(
  candidate: ItemToValidate,
  existingCorpus: ItemToValidate[] = [],
  options: { maxFreshnessHours?: number; allowOlderAsReview?: boolean } = {}
): FullValidationResult {
  const { maxFreshnessHours = 72, allowOlderAsReview = true } = options;
  const processedAt = new Date().toISOString();

  // 1. Run Content Field Integrity Rules
  const violations = validateContentFields(candidate);
  const hasFatalViolations = violations.some((v) => v.severity === 'FATAL');
  const hasWarningViolations = violations.some((v) => v.severity === 'WARNING');

  // 2. Assess Time Freshness
  const freshness = assessContentFreshness(candidate, maxFreshnessHours);

  // 3. Run Duplicate & Cluster Detection
  const duplicate = detectDuplicateContent(candidate, existingCorpus);

  // 4. Compute Final Validation Status
  let status: ValidationStatus = 'VALID';
  let isValidForImport = true;

  if (hasFatalViolations) {
    status = 'INVALID';
    isValidForImport = false;
  } else if (duplicate.isDuplicate) {
    status = 'DUPLICATE';
    isValidForImport = false;
  } else if (freshness.status === 'STALE') {
    status = 'STALE';
    isValidForImport = false;
  } else if (freshness.status === 'UNKNOWN' || hasWarningViolations) {
    status = 'REQUIRES_REVIEW';
    isValidForImport = false; // Hold in pending_review
  } else {
    status = 'VALID';
    isValidForImport = true;
  }

  // Ensure breaking flag is stripped if item is not current
  const normalizedCandidate: ItemToValidate = {
    ...candidate,
    isBreaking: candidate.isBreaking && freshness.canBeBreaking,
    retrievedAt: candidate.retrievedAt || processedAt
  };

  const totalRules = 10;
  const failedRules = violations.length + (duplicate.isDuplicate ? 1 : 0) + (freshness.isStale ? 1 : 0);
  const passedRules = Math.max(0, totalRules - failedRules);

  return {
    status,
    isValidForImport,
    freshness,
    duplicate,
    violations,
    auditMetadata: {
      processedAt,
      rulesEvaluated: totalRules,
      passedRules,
      failedRules
    },
    normalizedItem: normalizedCandidate
  };
}
