import React from 'react';
import { RefreshCw, SearchX } from 'lucide-react';
import { NewsArticle, PortalCategory } from '../../types/news';
import { formatRelativeTime } from '../../utils/editorialMedia';
import { NewsImage } from './NewsImage';

interface NewsFeedSectionProps {
  title: string;
  articles: NewsArticle[];
  onSelectArticle: (article: NewsArticle) => void;
  isLoading: boolean;
  searchQuery: string;
  onClearSearch: () => void;
  onRefresh: () => void;
  onResetHome: () => void;
  activeCategory: PortalCategory;
}

export const NewsFeedSection: React.FC<NewsFeedSectionProps> = ({
  title,
  articles,
  onSelectArticle,
  isLoading,
  searchQuery,
  onClearSearch,
  onRefresh,
  onResetHome,
  activeCategory,
}) => {
  return (
    <section
      aria-label={title}
      className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-9"
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-3 border-b-2 border-neutral-950 dark:border-white">
        <div>
          <h2 className="font-editorial text-2xl sm:text-[26px] font-bold tracking-tight text-neutral-950 dark:text-white">
            {title}
          </h2>
          {searchQuery && (
            <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400">
              {articles.length} {articles.length === 1 ? 'result' : 'results'} for{' '}
              <span className="font-semibold text-neutral-950 dark:text-white">
                &ldquo;{searchQuery}&rdquo;
              </span>
              <button
                type="button"
                onClick={onClearSearch}
                className="ml-2.5 font-semibold text-red-700 dark:text-red-500 hover:underline cursor-pointer"
              >
                Clear search
              </button>
            </p>
          )}
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400 whitespace-nowrap">
            Latest
          </span>
          <button
            type="button"
            onClick={onRefresh}
            disabled={isLoading}
            aria-label="Refresh stories"
            className="inline-flex h-8 items-center gap-1.5 px-2.5 text-xs font-medium text-neutral-700 dark:text-neutral-300 border border-neutral-300 dark:border-neutral-700 rounded-sm hover:bg-neutral-50 dark:hover:bg-neutral-800 disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Loading Skeleton */}
      {isLoading && articles.length === 0 ? (
        <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((idx) => (
            <div key={idx} className="animate-pulse">
              <div className="aspect-[16/9] w-full bg-neutral-200 dark:bg-neutral-800" />
              <div className="mt-3 h-4 w-full bg-neutral-200 dark:bg-neutral-800" />
              <div className="mt-1.5 h-4 w-3/4 bg-neutral-200 dark:bg-neutral-800" />
              <div className="mt-2 h-3 w-1/2 bg-neutral-200 dark:bg-neutral-800" />
            </div>
          ))}
        </div>
      ) : articles.length === 0 ? (
        <div className="py-16 text-center">
          <SearchX className="mx-auto h-10 w-10 text-neutral-400 dark:text-neutral-600" />
          <h3 className="mt-4 font-editorial text-xl font-bold text-neutral-900 dark:text-neutral-100">
            No stories found
          </h3>
          <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400 max-w-md mx-auto">
            {searchQuery
              ? `No articles matched "${searchQuery}". Try another keyword or browse another section.`
              : `No additional dispatches are available under ${activeCategory} right now.`}
          </p>
          <div className="mt-5 flex items-center justify-center gap-3">
            {searchQuery && (
              <button
                type="button"
                onClick={onClearSearch}
                className="px-4 py-2 text-xs font-semibold bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 rounded-sm cursor-pointer"
              >
                Clear search
              </button>
            )}
            <button
              type="button"
              onClick={onResetHome}
              className="px-4 py-2 text-xs font-semibold border border-neutral-300 dark:border-neutral-700 text-neutral-800 dark:text-neutral-200 rounded-sm hover:bg-neutral-50 dark:hover:bg-neutral-800 cursor-pointer"
            >
              Return to Home
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-9">
          {articles.map((article) => (
            <article
              key={article.id}
              onClick={() => onSelectArticle(article)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectArticle(article);
                }
              }}
              tabIndex={0}
              role="link"
              className="flex flex-col group cursor-pointer pb-5 border-b border-neutral-200 dark:border-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 rounded-sm"
            >
              <NewsImage
                src={article.imageUrl}
                alt={article.title}
                category={article.category}
                seed={article.id}
                cacheKey={article.publishedTimestamp}
                aspectClassName="aspect-[16/9]"
                className="rounded-xs"
              />

              <div className="mt-3 flex flex-1 flex-col">
                <h3 className="font-editorial text-lg font-bold leading-snug text-neutral-950 dark:text-white group-hover:text-red-800 dark:group-hover:text-red-400 transition-colors headline-balance line-clamp-3">
                  {article.title}
                </h3>

                <p className="mt-1.5 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400 line-clamp-2 flex-1">
                  {article.summary}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] text-neutral-500 dark:text-neutral-400">
                  <span className="font-mono-meta">
                    {formatRelativeTime(article.publishedTimestamp, article.publishedAt)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-neutral-700 dark:text-neutral-300">
                    {article.location || article.category}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};
