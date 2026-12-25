/**
 * WANTIVA Automatic Scheduling & Background Sync Engine (Step 7)
 * 
 * Pipeline:
 * [Recurring Timer / Event Trigger]
 *        ↓
 * [Fetch Fresh Content via Step 4 aiContentProcessor]
 *        ↓
 * [Validate & Check Duplicates via Step 5 contentValidationService]
 *        ↓ (ONLY VALID content)
 * [Store / Upsert via Step 6 databaseImportService]
 *        ↓
 * [Record Sync Audit Metrics & Next Schedule]
 */

import { CURRENT_NEWS_SOURCES, NewsSourceDefinition } from '../config/sources';
import { collectAndProcessNews } from './aiContentProcessor';
import { validateAndClassifyContent, ItemToValidate } from './contentValidationService';
import { wantivaDb, ImportResult, ImportOperationType } from './databaseImportService';

export interface SyncCycleResult {
  syncId: string;
  startedAt: string;
  completedAt: string;
  durationMs: number;
  sourcesEvaluated: number;
  itemsFetched: number;
  itemsValid: number;
  itemsInserted: number;
  itemsUpdated: number;
  itemsSkipped: number;
  duplicatesRejected: number;
  invalidRejected: number;
  staleRejected: number;
  heldForReview: number;
  status: 'SUCCESS' | 'PARTIAL_SUCCESS' | 'FAILED';
  errors: string[];
  processedItems: Array<{
    title: string;
    source: string;
    category: string;
    operation: ImportOperationType;
    details: string;
  }>;
}

export interface SchedulerStatus {
  isRunning: boolean;
  intervalMinutes: number;
  nextScheduledRunAt: string | null;
  lastSyncStartedAt: string | null;
  lastSyncCompletedAt: string | null;
  lastSyncStatus: 'SUCCESS' | 'PARTIAL_SUCCESS' | 'FAILED' | 'IDLE' | 'IN_PROGRESS';
  totalCyclesExecuted: number;
  totalArticlesImported: number;
  totalArticlesUpdated: number;
  totalDuplicatesRejected: number;
  lastError: string | null;
  activeCycleId: string | null;
}

class BackgroundSyncScheduler {
  private timer: NodeJS.Timeout | null = null;
  private intervalMinutes: number = 15;
  private isRunning: boolean = false;
  private isSyncInProgress: boolean = false;
  private activeCycleId: string | null = null;
  private nextScheduledRunAt: string | null = null;

  // History & Telemetry
  private lastSyncStartedAt: string | null = null;
  private lastSyncCompletedAt: string | null = null;
  private lastSyncStatus: 'SUCCESS' | 'PARTIAL_SUCCESS' | 'FAILED' | 'IDLE' | 'IN_PROGRESS' = 'IDLE';
  private totalCyclesExecuted: number = 0;
  private totalArticlesImported: number = 0;
  private totalArticlesUpdated: number = 0;
  private totalDuplicatesRejected: number = 0;
  private lastError: string | null = null;
  private cycleHistory: SyncCycleResult[] = [];

  constructor() {
    // Automatically start background timer with safe stagger
    this.startScheduler(15);
  }

  /**
   * Starts or reconfigures the background timer
   */
  public startScheduler(intervalMinutes: number = 15): void {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }

    this.intervalMinutes = Math.max(2, intervalMinutes);
    this.isRunning = true;
    this.scheduleNextRun(this.intervalMinutes * 60 * 1000);

    this.timer = setInterval(() => {
      this.executeScheduledSyncCycle().catch((err) => {
        console.error('[BackgroundSyncScheduler] Uncaught error in scheduled run:', err);
      });
    }, this.intervalMinutes * 60 * 1000);

    console.log(`[BackgroundSyncScheduler] Initialized. Background sync active every ${this.intervalMinutes} minutes.`);
  }

  /**
   * Stops the background timer safely
   */
  public stopScheduler(): void {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    this.isRunning = false;
    this.nextScheduledRunAt = null;
    console.log('[BackgroundSyncScheduler] Stopped.');
  }

  private scheduleNextRun(delayMs: number): void {
    this.nextScheduledRunAt = new Date(Date.now() + delayMs).toISOString();
  }

  /**
   * Executes a single, controlled sync cycle across configured sources or custom queries.
   * Enforces mutual exclusion to prevent overlapping background jobs.
   */
  public async executeScheduledSyncCycle(options: {
    sourcesToRun?: NewsSourceDefinition[];
    customQueries?: string[];
    candidateItems?: ItemToValidate[];
    forceCategory?: string;
  } = {}): Promise<SyncCycleResult> {
    if (this.isSyncInProgress) {
      console.warn('[BackgroundSyncScheduler] Sync already in progress, skipping overlapping execution.');
      return {
        syncId: `sync-skipped-${Date.now()}`,
        startedAt: new Date().toISOString(),
        completedAt: new Date().toISOString(),
        durationMs: 0,
        sourcesEvaluated: 0,
        itemsFetched: 0,
        itemsValid: 0,
        itemsInserted: 0,
        itemsUpdated: 0,
        itemsSkipped: 0,
        duplicatesRejected: 0,
        invalidRejected: 0,
        staleRejected: 0,
        heldForReview: 0,
        status: 'FAILED',
        errors: ['Sync already in progress; skipped overlapping run.'],
        processedItems: []
      };
    }

    this.isSyncInProgress = true;
    const syncId = `sync-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    this.activeCycleId = syncId;
    const startedAtTime = Date.now();
    const startedAt = new Date(startedAtTime).toISOString();
    this.lastSyncStartedAt = startedAt;
    this.lastSyncStatus = 'IN_PROGRESS';

    const sources = options.sourcesToRun || CURRENT_NEWS_SOURCES.slice(0, 4); // Default to top priority sources per cycle to manage throughput
    const customQueries = options.customQueries || [];

    const cycleResult: SyncCycleResult = {
      syncId,
      startedAt,
      completedAt: '',
      durationMs: 0,
      sourcesEvaluated: sources.length + (customQueries.length > 0 ? 1 : 0),
      itemsFetched: 0,
      itemsValid: 0,
      itemsInserted: 0,
      itemsUpdated: 0,
      itemsSkipped: 0,
      duplicatesRejected: 0,
      invalidRejected: 0,
      staleRejected: 0,
      heldForReview: 0,
      status: 'SUCCESS',
      errors: [],
      processedItems: []
    };

    try {
      // 1. Process custom queries if supplied (e.g. breaking news / test queries)
      for (const query of customQueries) {
        try {
          const fetchResult = await collectAndProcessNews({
            query,
            category: (options.forceCategory as any) || 'World',
            region: 'Global',
            language: 'en'
          });

          if (fetchResult.success && fetchResult.article) {
            cycleResult.itemsFetched++;
            const importRes = this.processItemThroughPipeline(fetchResult.article, cycleResult);
            cycleResult.processedItems.push({
              title: fetchResult.article.title || query,
              source: fetchResult.article.sourceName || 'Web Grounding',
              category: fetchResult.article.category || 'World',
              operation: importRes.operation,
              details: importRes.message
            });
          } else if (fetchResult.isNoResult) {
            console.log(`[BackgroundSyncScheduler] Query "${query}" yielded no actionable news events.`);
          }
        } catch (err: any) {
          cycleResult.errors.push(`Custom query "${query}" failed: ${err.message}`);
        }
      }

      // 2. Process directly injected candidate items if provided (e.g. verified test articles or webhook payloads)
      if (options.candidateItems && options.candidateItems.length > 0) {
        for (const cand of options.candidateItems) {
          cycleResult.itemsFetched++;
          const importRes = this.processItemThroughPipeline(cand, cycleResult);
          cycleResult.processedItems.push({
            title: cand.title || 'Candidate Article',
            source: cand.sourceName || 'Injected Candidate',
            category: (cand.category as string) || 'World',
            operation: importRes.operation,
            details: importRes.message
          });
        }
      }

      // 3. Process configured news sources
      for (const source of sources) {
        const queryToExecute = source.primarySearchQueries[0] || `${source.name} news`;
        try {
          const fetchResult = await collectAndProcessNews({
            query: queryToExecute,
            category: source.category,
            region: source.region || 'India',
            language: source.language || 'en'
          });

          if (fetchResult.success && fetchResult.article) {
            cycleResult.itemsFetched++;
            const importRes = this.processItemThroughPipeline(fetchResult.article, cycleResult);
            cycleResult.processedItems.push({
              title: fetchResult.article.title || source.name,
              source: fetchResult.article.sourceName || source.name,
              category: source.category,
              operation: importRes.operation,
              details: importRes.message
            });
          }
        } catch (sourceErr: any) {
          cycleResult.errors.push(`Source "${source.name}" sync issue: ${sourceErr.message}`);
        }
      }

      cycleResult.status = cycleResult.errors.length === 0 ? 'SUCCESS' : cycleResult.itemsFetched > 0 ? 'PARTIAL_SUCCESS' : 'FAILED';
      this.lastSyncStatus = cycleResult.status;
      this.lastError = cycleResult.errors.length > 0 ? cycleResult.errors[0] : null;
    } catch (cycleErr: any) {
      console.error('[BackgroundSyncScheduler] Critical cycle failure:', cycleErr);
      cycleResult.status = 'FAILED';
      cycleResult.errors.push(cycleErr.message || 'Fatal cycle error');
      this.lastSyncStatus = 'FAILED';
      this.lastError = cycleErr.message;
    } finally {
      const completedAtTime = Date.now();
      cycleResult.completedAt = new Date(completedAtTime).toISOString();
      cycleResult.durationMs = completedAtTime - startedAtTime;
      this.lastSyncCompletedAt = cycleResult.completedAt;
      this.isSyncInProgress = false;
      this.activeCycleId = null;
      this.totalCyclesExecuted++;
      this.scheduleNextRun(this.intervalMinutes * 60 * 1000);

      // Record in history (cap at 20 runs)
      this.cycleHistory.unshift(cycleResult);
      if (this.cycleHistory.length > 20) {
        this.cycleHistory.pop();
      }
    }

    return cycleResult;
  }

  /**
   * Routes a candidate item through Step 5 Validation and Step 6 Database Import
   */
  private processItemThroughPipeline(candidate: ItemToValidate, cycleResult: SyncCycleResult): ImportResult {
    const existingCorpus = wantivaDb.getAllArticlesAsValidationItems();
    const validation = validateAndClassifyContent(candidate, existingCorpus);

    if (validation.status === 'VALID') {
      cycleResult.itemsValid++;
    } else if (validation.status === 'DUPLICATE') {
      cycleResult.duplicatesRejected++;
    } else if (validation.status === 'INVALID') {
      cycleResult.invalidRejected++;
    } else if (validation.status === 'STALE') {
      cycleResult.staleRejected++;
    } else if (validation.status === 'REQUIRES_REVIEW') {
      cycleResult.heldForReview++;
    }

    const importRes = wantivaDb.importValidatedArticle(candidate, validation);

    if (importRes.operation === 'INSERTED') {
      cycleResult.itemsInserted++;
      this.totalArticlesImported++;
    } else if (importRes.operation === 'UPDATED') {
      cycleResult.itemsUpdated++;
      this.totalArticlesUpdated++;
    } else if (importRes.operation === 'SKIPPED_IDEMPOTENT') {
      cycleResult.itemsSkipped++;
    } else if (importRes.operation === 'REJECTED_DUPLICATE') {
      this.totalDuplicatesRejected++;
    }

    return importRes;
  }

  /**
   * Returns current scheduler health and telemetry
   */
  public getSchedulerStatus(): SchedulerStatus {
    return {
      isRunning: this.isRunning,
      intervalMinutes: this.intervalMinutes,
      nextScheduledRunAt: this.nextScheduledRunAt,
      lastSyncStartedAt: this.lastSyncStartedAt,
      lastSyncCompletedAt: this.lastSyncCompletedAt,
      lastSyncStatus: this.lastSyncStatus,
      totalCyclesExecuted: this.totalCyclesExecuted,
      totalArticlesImported: this.totalArticlesImported,
      totalArticlesUpdated: this.totalArticlesUpdated,
      totalDuplicatesRejected: this.totalDuplicatesRejected,
      lastError: this.lastError,
      activeCycleId: this.activeCycleId
    };
  }

  public getCycleHistory(limit: number = 10): SyncCycleResult[] {
    return this.cycleHistory.slice(0, limit);
  }
}

// Global Singleton Instance
export const backgroundSyncScheduler = new BackgroundSyncScheduler();
