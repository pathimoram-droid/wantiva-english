import React from 'react';
import { NewsArticle } from '../../types/news';
import { formatRelativeTime } from '../../utils/editorialMedia';
import { NewsImage } from './NewsImage';

interface NewsHeroSectionProps {
  leadArticle: NewsArticle | null;
  secondaryLead?: NewsArticle | null;
  railStories: NewsArticle[];
  onSelectArticle: (article: NewsArticle) => void;
  sectionLabel?: string;
}

export const NewsHeroSection: React.FC<NewsHeroSectionProps> = ({
  leadArticle,
  secondaryLead,
  railStories,
  onSelectArticle,
  sectionLabel,
}) => {
  if (!leadArticle) return null;

  const openOnKey = (e: React.KeyboardEvent, art: NewsArticle) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelectArticle(art);
    }
  };

  return (
    <section
      aria-label={sectionLabel ? `${sectionLabel} Top Stories` : 'Front Page'}
      className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 pt-6 pb-8 border-b border-neutral-200 dark:border-neutral-800"
    >
      {sectionLabel && sectionLabel !== 'Home' && (
        <div className="mb-5 pb-2 border-b-2 border-neutral-950 dark:border-white flex items-baseline justify-between">
          <h1 className="font-editorial text-2xl sm:text-3xl font-bold tracking-tight text-neutral-950 dark:text-white">
            {sectionLabel}
          </h1>
          <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
            The Wantiva
          </span>
        </div>
      )}

      {/* 3-Column Editorial Grid: Left Lead Text | Center Widescreen Image | Right Stacked Rail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-start">
        {/* Column 1 (Left): Lead Story Headline + Optional LIVE indicator + Short Summary */}
        <div className="lg:col-span-3 order-2 lg:order-1 flex flex-col gap-6">
          <article
            onClick={() => onSelectArticle(leadArticle)}
            onKeyDown={(e) => openOnKey(e, leadArticle)}
            tabIndex={0}
            role="link"
            className="group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 rounded-sm"
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
              {leadArticle.isLive && (
                <span className="bg-red-700 text-white px-1.5 py-0.5 text-[10px] leading-none tracking-widest">
                  LIVE
                </span>
              )}
              <span className="text-red-700 dark:text-red-500">{leadArticle.category}</span>
            </div>

            <h2 className="mt-2 font-editorial text-2xl sm:text-[26px] font-bold leading-[1.16] tracking-tight text-neutral-950 dark:text-white group-hover:text-red-800 dark:group-hover:text-red-400 transition-colors headline-balance">
              {leadArticle.title}
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300 line-clamp-4">
              {leadArticle.summary}
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-neutral-500 dark:text-neutral-400">
              <span className="font-mono-meta">
                {formatRelativeTime(leadArticle.publishedTimestamp, leadArticle.publishedAt)}
              </span>
              <span aria-hidden="true">·</span>
              <span>{leadArticle.location || leadArticle.category}</span>
            </div>
          </article>

          {secondaryLead && (
            <article
              onClick={() => onSelectArticle(secondaryLead)}
              onKeyDown={(e) => openOnKey(e, secondaryLead)}
              tabIndex={0}
              role="link"
              className="pt-5 border-t border-neutral-200 dark:border-neutral-800 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 rounded-sm"
            >
              <div className="grid grid-cols-12 gap-3 items-start">
                <div className="col-span-7 min-w-0">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    <span className="text-red-700 dark:text-red-500">{secondaryLead.category}</span>
                  </div>
                  <h3 className="mt-1 font-editorial text-base font-bold leading-snug text-neutral-900 dark:text-neutral-100 group-hover:text-red-800 dark:group-hover:text-red-400 transition-colors headline-balance line-clamp-3">
                    {secondaryLead.title}
                  </h3>
                  <div className="mt-1.5 text-[11px] font-mono-meta text-neutral-500 dark:text-neutral-400">
                    {formatRelativeTime(secondaryLead.publishedTimestamp, secondaryLead.publishedAt)}
                  </div>
                </div>
                <div className="col-span-5">
                  <NewsImage
                    src={secondaryLead.imageUrl}
                    alt={secondaryLead.title}
                    category={secondaryLead.category}
                    seed={secondaryLead.id}
                    aspectClassName="aspect-[16/10]"
                    className="rounded-xs"
                  />
                </div>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400 line-clamp-2">
                {secondaryLead.summary}
              </p>
            </article>
          )}
        </div>

        {/* Column 2 (Center): Large Widescreen Headline Image */}
        <div className="lg:col-span-5 order-1 lg:order-2">
          <figure
            onClick={() => onSelectArticle(leadArticle)}
            onKeyDown={(e) => openOnKey(e, leadArticle)}
            tabIndex={0}
            role="link"
            className="group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 rounded-sm"
          >
            <NewsImage
              src={leadArticle.imageUrl}
              alt={leadArticle.title}
              category={leadArticle.category}
              seed={leadArticle.id}
              cacheKey={leadArticle.publishedTimestamp}
              aspectClassName="aspect-[16/9]"
              priority
              className="rounded-xs"
            />
            {leadArticle.imageCaption && (
              <figcaption className="mt-2 text-xs leading-snug text-neutral-500 dark:text-neutral-400">
                {leadArticle.imageCaption}
              </figcaption>
            )}
          </figure>
        </div>

        {/* Column 3 (Right Rail): Stacked Secondary Stories with Thumbnails, Timestamps & Region/Category Tags */}
        <aside className="lg:col-span-4 order-3 lg:border-l lg:border-neutral-200 lg:dark:border-neutral-800 lg:pl-6">
          <div className="divide-y divide-neutral-200 dark:divide-neutral-800">
            {railStories.slice(0, 4).map((story) => (
              <article
                key={story.id}
                onClick={() => onSelectArticle(story)}
                onKeyDown={(e) => openOnKey(e, story)}
                tabIndex={0}
                role="link"
                className="py-4 first:pt-0 last:pb-0 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 rounded-sm"
              >
                <div className="grid grid-cols-12 gap-3.5 items-start">
                  <div className="col-span-7 min-w-0">
                    <h3 className="font-editorial text-[16px] font-bold leading-snug text-neutral-900 dark:text-neutral-100 group-hover:text-red-800 dark:group-hover:text-red-400 transition-colors headline-balance line-clamp-3">
                      {story.title}
                    </h3>
                    <div className="mt-2 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] text-neutral-500 dark:text-neutral-400">
                      <span className="font-mono-meta">
                        {formatRelativeTime(story.publishedTimestamp, story.publishedAt)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-neutral-700 dark:text-neutral-300">
                        {story.location || story.category}
                      </span>
                    </div>
                  </div>
                  <div className="col-span-5">
                    <NewsImage
                      src={story.imageUrl}
                      alt={story.title}
                      category={story.category}
                      seed={story.id}
                      cacheKey={story.publishedTimestamp}
                      aspectClassName="aspect-[16/10]"
                      className="rounded-xs"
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
