import React from 'react';
import { RefreshCw, SearchX } from 'lucide-react';
import { NewsArticle, PortalCategory } from '../../types/news';
import { formatRelativeTime } from '../../utils/editorialMedia';
import { NewsImage } from './NewsImage';

const FILTER_CATEGORIES: PortalCategory[] = ['All', 'India', 'World', 'AI & Tech', 'Business'];

interface NewsFeedSectionProps {
  title: string;
  articles: NewsArticle[];
  selectedCategory: PortalCategory;
  onSelectCategory: (cat: PortalCategory) => void;
  sortOrder: 'latest';
  onSelectArticle: (article: NewsArticle) => void;
  isLoading: boolean;
  searchQuery: string;
  onClearSearch: () => void;
  onRefresh: () => void;
}

export const NewsFeedSection: React.FC<NewsFeedSectionProps> = ({
  title,
  articles,
  selectedCategory,
  onSelectCategory,
  sortOrder,
  onSelectArticle,
  isLoading,
  searchQuery,
  onClearSearch,
  onRefresh,
}) => {
  return (
    <section
      aria-label="Latest News Feed"
      className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 py-10"
    >
      {/* Section Header & Filter Bar */}
      <div className="flex flex-col gap-4 pb-5 border-b border-neutral-200 dark:border-neutral-800 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 dark:text-white">
            {title}
          </h2>
          {searchQuery ? (
            <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
              Showing {articles.length} {articles.length === 1 ? 'result' : 'results'} for{' '}
              <span className="font-semibold text-neutral-900 dark:text-neutral-100">
                &ldquo;{searchQuery}&rdquo;
              </span>
              <button
                type="button"
                onClick={onClearSearch}
                className="ml-3 text-xs font-semibold text-red-700 dark:text-red-500 hover:underline cursor-pointer"
              >
                Clear search
              </button>
            </p>
          ) : (
            <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
              Verified English-language reporting across global and Indian desks.
            </p>
          )}
        </div>

        {/* Category Filter & Sort Control */}
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <div
            role="tablist"
            aria-label="Filter news by desk"
            className="flex items-center gap-1 overflow-x-auto no-scrollbar p-1 rounded-md bg-neutral-100 dark:bg-[#131922]"
          >
            {FILTER_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-white dark:bg-[#1F2937] text-neutral-950 dark:text-white shadow-xs'
                      : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400 whitespace-nowrap">
              Sort: <strong className="text-neutral-800 dark:text-neutral-200">{sortOrder === 'latest' ? 'Latest' : sortOrder}</strong>
            </span>
            <button
              type="button"
              onClick={onRefresh}
              disabled={isLoading}
              aria-label="Refresh news feed"
              className="inline-flex h-8 items-center gap-1.5 px-2.5 text-xs font-medium text-neutral-700 dark:text-neutral-300 border border-neutral-300 dark:border-neutral-700 rounded-md hover:bg-neutral-50 dark:hover:bg-neutral-800 disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
          </div>
        </div>
      </div>

      {/* Loading Skeleton */}
      {isLoading && articles.length === 0 ? (
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {[1, 2, 3, 4, 5, 6].map((idx) => (
            <div key={idx} className="animate-pulse">
              <div className="aspect-[16/10] w-full rounded-sm bg-neutral-200 dark:bg-neutral-800" />
              <div className="mt-3 h-3 w-20 bg-neutral-200 dark:bg-neutral-800 rounded-xs" />
              <div className="mt-2 h-5 w-full bg-neutral-200 dark:bg-neutral-800 rounded-xs" />
              <div className="mt-1.5 h-5 w-4/5 bg-neutral-200 dark:bg-neutral-800 rounded-xs" />
              <div className="mt-3 h-3 w-full bg-neutral-200 dark:bg-neutral-800 rounded-xs" />
            </div>
          ))}
        </div>
      ) : articles.length === 0 ? (
        <div className="py-16 text-center">
          <SearchX className="mx-auto h-10 w-10 text-neutral-400 dark:text-neutral-600" />
          <h3 className="mt-4 font-editorial text-xl font-semibold text-neutral-900 dark:text-neutral-100">
            No matching stories found
          </h3>
          <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400 max-w-md mx-auto">
            {searchQuery
              ? `We could not find articles matching "${searchQuery}". Try a broader term or switch desks.`
              : 'No stories are currently available in this section. Refresh to fetch the latest dispatches.'}
          </p>
          <div className="mt-6 flex items-center justify-center gap-3">
            {searchQuery && (
              <button
                type="button"
                onClick={onClearSearch}
                className="px-4 py-2 text-xs font-semibold bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 rounded-md hover:opacity-90 transition-opacity cursor-pointer"
              >
                Clear search
              </button>
            )}
            <button
              type="button"
              onClick={() => onSelectCategory('All')}
              className="px-4 py-2 text-xs font-semibold border border-neutral-300 dark:border-neutral-700 text-neutral-800 dark:text-neutral-200 rounded-md hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              View all news
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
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
              className="flex flex-col group cursor-pointer pb-6 border-b border-neutral-200 dark:border-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 rounded-sm"
            >
              <NewsImage
                src={article.imageUrl}
                alt={article.title}
                category={article.category}
                seed={article.id}
                aspectClassName="aspect-[16/10]"
                className="rounded-sm"
              />

              <div className="mt-4 flex flex-1 flex-col">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  <span className="text-red-700 dark:text-red-500">{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-meta normal-case tracking-normal font-normal">
                    {formatRelativeTime(article.publishedTimestamp, article.publishedAt)}
                  </span>
                </div>

                <h3 className="mt-2 font-editorial text-xl font-bold leading-snug text-neutral-950 dark:text-white group-hover:text-red-800 dark:group-hover:text-red-400 transition-colors headline-balance line-clamp-3">
                  {article.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300 line-clamp-2 flex-1">
                  {article.summary}
                </p>

                <div className="mt-4 flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
                  <span className="font-medium text-neutral-700 dark:text-neutral-300 truncate max-w-[180px]">
                    {article.sourceName || article.author?.name || 'The Wantiva Desk'}
                  </span>
                  <span className="shrink-0">{article.readTimeMinutes} min read</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};
