import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  Mail,
  Printer,
} from 'lucide-react';
import { NewsArticle, PortalCategory } from '../../types/news';
import {
  formatIstTimestamp,
  formatRelativeTime,
  formatUtcTimestamp,
} from '../../utils/editorialMedia';
import { NewsImage } from './NewsImage';

interface ArticleReaderViewProps {
  article: NewsArticle;
  relatedArticles: NewsArticle[];
  onBack: () => void;
  onSelectArticle: (article: NewsArticle) => void;
  onSelectCategory: (cat: PortalCategory) => void;
}

export const ArticleReaderView: React.FC<ArticleReaderViewProps> = ({
  article,
  relatedArticles,
  onBack,
  onSelectArticle,
  onSelectCategory,
}) => {
  const [copied, setCopied] = useState(false);

  const shareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/#article/${encodeURIComponent(article.id)}`
      : `https://en.wantiva.in/#article/${encodeURIComponent(article.id)}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const shareOnX = () => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(article.title)}&url=${encodeURIComponent(shareUrl)}`;
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.click();
  };

  const shareOnLinkedIn = () => {
    const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.click();
  };

  const shareByEmail = () => {
    window.location.href = `mailto:?subject=${encodeURIComponent(article.title)}&body=${encodeURIComponent(`${article.summary}\n\nRead on The Wantiva: ${shareUrl}`)}`;
  };

  const paragraphs = article.content && article.content.length > 0 ? article.content : [article.summary];
  const summaryPoints = (article.aiSummary?.keyPoints || []).filter(
    (pt) => pt && !pt.toLowerCase().includes('google search grounding')
  );
  const hasExternalSource = Boolean(
    article.sourceUrl &&
      article.sourceUrl.startsWith('http') &&
      !article.sourceUrl.includes('wantiva.in')
  );

  const handleCategoryClick = () => {
    const valid: PortalCategory[] = [
      'Home',
      'News',
      'Sport',
      'Business',
      'Technology',
      'Health',
      'Culture',
      'World',
      'India',
    ];
    const target = valid.includes(article.category as PortalCategory)
      ? (article.category as PortalCategory)
      : 'News';
    onSelectCategory(target);
  };

  return (
    <article className="bg-white dark:bg-[#0B0F14] transition-colors">
      {/* Dark / High-Contrast News Banner Bar */}
      <div className="bg-neutral-950 text-white border-b border-neutral-800 no-print">
        <div className="mx-auto flex max-w-[1140px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 h-12">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-200 hover:text-white transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back</span>
            </button>
            <span aria-hidden="true" className="text-neutral-600">|</span>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider truncate">
              {article.isLive ? (
                <span className="bg-red-600 text-white px-1.5 py-0.5 text-[10px] leading-none tracking-widest">
                  LIVE
                </span>
              ) : (
                <span className="text-red-400">UPDATED</span>
              )}
              <button
                type="button"
                onClick={handleCategoryClick}
                className="text-white hover:underline cursor-pointer truncate"
              >
                {article.category}
              </button>
            </span>
          </div>

          <span className="hidden sm:inline text-[11px] font-mono-meta text-neutral-400 shrink-0">
            {formatRelativeTime(article.publishedTimestamp, article.publishedAt)}
          </span>
        </div>
      </div>

      {/* Article Header */}
      <header className="mx-auto max-w-[820px] px-4 sm:px-6 pt-9 pb-7">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-neutral-600 dark:text-neutral-400">
          <span className="font-semibold uppercase tracking-wider text-red-700 dark:text-red-500">
            {article.location || article.category}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-mono-meta">{formatIstTimestamp(article.publishedTimestamp)}</span>
          <span aria-hidden="true">|</span>
          <span className="font-mono-meta">{formatUtcTimestamp(article.publishedTimestamp)}</span>
          <span aria-hidden="true">·</span>
          <span>{article.readTimeMinutes} min read</span>
        </div>

        <h1 className="mt-3 font-editorial text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.12] tracking-tight text-neutral-950 dark:text-white headline-balance">
          {article.title}
        </h1>

        <p className="mt-4 text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">
          {article.summary}
        </p>

        {/* Byline + Share Bar */}
        <div className="mt-6 pt-4 border-t border-neutral-200 dark:border-neutral-800 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
            {article.author?.name || article.sourceName || 'The Wantiva Desk'}
          </div>

          <div className="flex items-center gap-1.5 no-print" aria-label="Share story">
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex h-8 items-center gap-1.5 px-2.5 text-xs font-medium border border-neutral-300 dark:border-neutral-700 rounded-sm text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy link</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={shareOnX}
              aria-label="Share on X"
              className="inline-flex h-8 w-8 items-center justify-center border border-neutral-300 dark:border-neutral-700 rounded-sm text-xs font-bold text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              X
            </button>
            <button
              type="button"
              onClick={shareOnLinkedIn}
              aria-label="Share on LinkedIn"
              className="inline-flex h-8 w-8 items-center justify-center border border-neutral-300 dark:border-neutral-700 rounded-sm text-xs font-bold text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              in
            </button>
            <button
              type="button"
              onClick={shareByEmail}
              aria-label="Share via email"
              className="inline-flex h-8 w-8 items-center justify-center border border-neutral-300 dark:border-neutral-700 rounded-sm text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              <Mail className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              aria-label="Print article"
              className="hidden sm:inline-flex h-8 w-8 items-center justify-center border border-neutral-300 dark:border-neutral-700 rounded-sm text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Lead 16:9 Image */}
      <figure className="mx-auto max-w-[1000px] px-4 sm:px-6 lg:px-8">
        <NewsImage
          src={article.imageUrl}
          alt={article.title}
          category={article.category}
          seed={article.id}
          cacheKey={article.publishedTimestamp}
          aspectClassName="aspect-[16/9]"
          priority
          className="rounded-xs"
        />
        {(article.imageCaption || article.sourceName) && (
          <figcaption className="mt-2.5 text-xs text-neutral-500 dark:text-neutral-400">
            {article.imageCaption || `Image credit: ${article.sourceName}`}
          </figcaption>
        )}
      </figure>

      {/* Summary Takeaway Box + Body Prose */}
      <div className="mx-auto max-w-[720px] px-4 sm:px-6 py-9">
        {summaryPoints.length > 0 && (
          <aside
            aria-label="Summary"
            className="mb-8 p-5 sm:p-6 bg-neutral-50 dark:bg-[#131922] border border-neutral-200 dark:border-neutral-800 rounded-xs"
          >
            <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-950 dark:text-white pb-2.5 border-b border-neutral-200 dark:border-neutral-700">
              Summary
            </h2>
            <ul className="mt-3.5 space-y-2.5 text-sm leading-relaxed text-neutral-800 dark:text-neutral-200">
              {summaryPoints.slice(0, 4).map((pt, i) => (
                <li key={i} className="flex gap-2.5">
                  <span aria-hidden="true" className="font-bold text-red-700 dark:text-red-500 shrink-0">
                    •
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </aside>
        )}

        <div className="space-y-6 text-[17px] leading-[1.8] text-neutral-800 dark:text-neutral-200">
          {paragraphs.map((para, idx) => (
            <p
              key={idx}
              className={
                idx === 0
                  ? 'first-letter:font-editorial first-letter:text-5xl first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.88] first-letter:text-neutral-950 dark:first-letter:text-white'
                  : ''
              }
            >
              {para}
            </p>
          ))}
        </div>

        {hasExternalSource && (
          <div className="mt-10 pt-5 border-t border-neutral-200 dark:border-neutral-800 flex flex-wrap items-center justify-between gap-3 text-sm">
            <span className="text-neutral-600 dark:text-neutral-400">
              Source:{' '}
              <strong className="text-neutral-950 dark:text-white">
                {article.sourceName || 'Verified Wire'}
              </strong>
            </span>
            <a
              href={article.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-700 dark:text-red-500 hover:underline no-print"
            >
              <span>Read original source</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        )}
      </div>

      {/* Horizontal Photo Strip Below */}
      {relatedArticles.length > 0 && (
        <section
          aria-label="In Pictures and Related Coverage"
          className="border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#0F141B] py-10 no-print"
        >
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
            <div className="flex items-baseline justify-between pb-3 border-b-2 border-neutral-950 dark:border-white">
              <h2 className="font-editorial text-xl sm:text-2xl font-bold text-neutral-950 dark:text-white">
                More from The Wantiva
              </h2>
              <span className="text-xs text-neutral-500 dark:text-neutral-400">
                Scroll to browse
              </span>
            </div>

            <div className="mt-6 flex gap-5 overflow-x-auto pb-3 snap-x snap-mandatory">
              {relatedArticles.slice(0, 6).map((rel) => (
                <article
                  key={rel.id}
                  onClick={() => onSelectArticle(rel)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectArticle(rel);
                    }
                  }}
                  tabIndex={0}
                  role="link"
                  className="snap-start shrink-0 w-[260px] sm:w-[290px] group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 rounded-sm"
                >
                  <NewsImage
                    src={rel.imageUrl}
                    alt={rel.title}
                    category={rel.category}
                    seed={rel.id}
                    cacheKey={rel.publishedTimestamp}
                    aspectClassName="aspect-[16/10]"
                    className="rounded-xs"
                  />
                  <div className="mt-2.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    <span className="text-red-700 dark:text-red-500">{rel.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-meta normal-case tracking-normal font-normal">
                      {formatRelativeTime(rel.publishedTimestamp, rel.publishedAt)}
                    </span>
                  </div>
                  <h3 className="mt-1 font-editorial text-base font-bold leading-snug text-neutral-900 dark:text-neutral-100 group-hover:text-red-800 dark:group-hover:text-red-400 transition-colors line-clamp-2 headline-balance">
                    {rel.title}
                  </h3>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
};
