import React from 'react';
import { NewsArticle } from '../../types/news';
import { formatRelativeTime } from '../../utils/editorialMedia';
import { NewsImage } from './NewsImage';

interface NewsHeroSectionProps {
  leadArticle: NewsArticle | null;
  topStories: NewsArticle[];
  onSelectArticle: (article: NewsArticle) => void;
}

export const NewsHeroSection: React.FC<NewsHeroSectionProps> = ({
  leadArticle,
  topStories,
  onSelectArticle,
}) => {
  if (!leadArticle) return null;

  return (
    <section
      aria-label="Top Stories"
      className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 pt-8 pb-10 border-b border-neutral-200 dark:border-neutral-800"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Left: Featured Lead Story */}
        <article
          onClick={() => onSelectArticle(leadArticle)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelectArticle(leadArticle);
            }
          }}
          tabIndex={0}
          role="link"
          className="lg:col-span-8 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 rounded-sm"
        >
          <NewsImage
            src={leadArticle.imageUrl}
            alt={leadArticle.title}
            category={leadArticle.category}
            seed={leadArticle.id}
            aspectClassName="aspect-[16/9]"
            priority
            className="rounded-sm bg-neutral-100 dark:bg-neutral-900"
          />

          <div className="mt-4">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-neutral-500 dark:text-neutral-400">
              <span className="text-red-700 dark:text-red-500 uppercase tracking-wider">
                {leadArticle.category}
              </span>
              <span aria-hidden="true">·</span>
              <span>Lead Story</span>
            </div>

            <h1 className="mt-2 font-editorial text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.14] tracking-tight text-neutral-950 dark:text-white group-hover:text-red-800 dark:group-hover:text-red-400 transition-colors headline-balance">
              {leadArticle.title}
            </h1>

            <p className="mt-3 text-base sm:text-[17px] leading-relaxed text-neutral-600 dark:text-neutral-300 line-clamp-2 max-w-3xl">
              {leadArticle.summary}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-neutral-500 dark:text-neutral-400">
              <span className="font-semibold text-neutral-800 dark:text-neutral-200">
                {leadArticle.author?.name || leadArticle.sourceName || 'The Wantiva Desk'}
              </span>
              {leadArticle.author?.bureau && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{leadArticle.author.bureau}</span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span className="font-mono-meta">
                {formatRelativeTime(leadArticle.publishedTimestamp, leadArticle.publishedAt)}
              </span>
              <span aria-hidden="true">·</span>
              <span>{leadArticle.readTimeMinutes} min read</span>
            </div>
          </div>
        </article>

        {/* Right: 3 Stacked Top Stories */}
        <aside className="lg:col-span-4 lg:border-l lg:border-neutral-200 lg:dark:border-neutral-800 lg:pl-8">
          <div className="flex items-center justify-between pb-3 border-b border-neutral-900 dark:border-neutral-200">
            <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-900 dark:text-neutral-100">
              Top Stories
            </h2>
            <span className="text-xs font-mono-meta text-neutral-500 dark:text-neutral-400">
              Latest
            </span>
          </div>

          <div className="divide-y divide-neutral-200 dark:divide-neutral-800">
            {topStories.slice(0, 3).map((story) => (
              <article
                key={story.id}
                onClick={() => onSelectArticle(story)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectArticle(story);
                  }
                }}
                tabIndex={0}
                role="link"
                className="py-5 first:pt-5 last:pb-0 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 rounded-sm"
              >
                <div className="grid grid-cols-12 gap-4 items-start">
                  <div className="col-span-8 min-w-0">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-red-700 dark:text-red-500">
                      {story.category}
                    </div>
                    <h3 className="mt-1.5 font-editorial text-[19px] font-semibold leading-snug text-neutral-900 dark:text-neutral-100 group-hover:text-red-800 dark:group-hover:text-red-400 transition-colors headline-balance line-clamp-3">
                      {story.title}
                    </h3>
                    <div className="mt-2 flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400">
                      <span className="truncate max-w-[140px]">
                        {story.sourceName || story.author?.name || 'The Wantiva Desk'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-meta shrink-0">
                        {formatRelativeTime(story.publishedTimestamp, story.publishedAt)}
                      </span>
                    </div>
                  </div>
                  <div className="col-span-4">
                    <NewsImage
                      src={story.imageUrl}
                      alt={story.title}
                      category={story.category}
                      seed={story.id}
                      aspectClassName="aspect-[4/3]"
                      className="rounded-sm"
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
};
