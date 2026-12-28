import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  Mail,
  Printer,
  Share2,
} from 'lucide-react';
import { NewsArticle } from '../../types/news';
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
  onSelectCategory: (cat: string) => void;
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
  const keyPoints = (article.aiSummary?.keyPoints || []).filter(
    (pt) => pt && !pt.toLowerCase().includes('google search grounding')
  );
  const hasExternalSource = Boolean(
    article.sourceUrl &&
      article.sourceUrl.startsWith('http') &&
      !article.sourceUrl.includes('wantiva.in')
  );

  return (
    <article className="bg-white dark:bg-[#0B0F14] transition-colors">
      {/* Top Back Navigation Strip */}
      <div className="border-b border-neutral-200 dark:border-neutral-800 no-print">
        <div className="mx-auto flex max-w-[1040px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 h-12">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-700 dark:text-neutral-300 hover:text-red-700 dark:hover:text-red-400 transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to headlines</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectCategory(article.category)}
            className="text-xs font-semibold uppercase tracking-wider text-red-700 dark:text-red-500 hover:underline cursor-pointer"
          >
            {article.category}
          </button>
        </div>
      </div>

      {/* Article Header */}
      <header className="mx-auto max-w-[820px] px-4 sm:px-6 pt-10 pb-8 text-left">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
          <button
            type="button"
            onClick={() => onSelectCategory(article.category)}
            className="text-red-700 dark:text-red-500 hover:underline cursor-pointer"
          >
            {article.category}
          </button>
          <span aria-hidden="true">·</span>
          <span className="normal-case tracking-normal font-medium">
            {article.readTimeMinutes} min read
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-mono-meta normal-case tracking-normal font-normal">
            {formatRelativeTime(article.publishedTimestamp, article.publishedAt)}
          </span>
        </div>

        <h1 className="mt-4 font-editorial text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.12] tracking-tight text-neutral-950 dark:text-white headline-balance">
          {article.title}
        </h1>

        <p className="mt-4 text-lg sm:text-xl leading-relaxed text-neutral-600 dark:text-neutral-300">
          {article.summary}
        </p>

        {/* Byline + Dual Timezone Timestamp + Share Actions */}
        <div className="mt-7 pt-5 border-t border-neutral-200 dark:border-neutral-800 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
              {article.author?.name || article.sourceName || 'The Wantiva Newsroom'}
              {article.author?.bureau ? (
                <span className="font-normal text-neutral-500 dark:text-neutral-400">
                  {' '}
                  · {article.author.bureau}
                </span>
              ) : null}
            </div>
            <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-mono-meta text-neutral-500 dark:text-neutral-400">
              <span>{formatIstTimestamp(article.publishedTimestamp)}</span>
              <span aria-hidden="true">|</span>
              <span>{formatUtcTimestamp(article.publishedTimestamp)}</span>
            </div>
          </div>

          {/* Share Controls */}
          <div className="flex items-center gap-1.5 no-print" aria-label="Share article">
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex h-9 items-center gap-1.5 px-3 text-xs font-medium border border-neutral-300 dark:border-neutral-700 rounded-md text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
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
              title="Share on X"
              className="inline-flex h-9 w-9 items-center justify-center border border-neutral-300 dark:border-neutral-700 rounded-md text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer text-xs font-bold"
            >
              X
            </button>
            <button
              type="button"
              onClick={shareOnLinkedIn}
              aria-label="Share on LinkedIn"
              title="Share on LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center border border-neutral-300 dark:border-neutral-700 rounded-md text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer text-xs font-bold"
            >
              in
            </button>
            <button
              type="button"
              onClick={shareByEmail}
              aria-label="Share via email"
              title="Email article"
              className="inline-flex h-9 w-9 items-center justify-center border border-neutral-300 dark:border-neutral-700 rounded-md text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              <Mail className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              aria-label="Print article"
              title="Print"
              className="hidden sm:inline-flex h-9 w-9 items-center justify-center border border-neutral-300 dark:border-neutral-700 rounded-md text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Large Hero Image */}
      <figure className="mx-auto max-w-[1040px] px-4 sm:px-6 lg:px-8">
        <NewsImage
          src={article.imageUrl}
          alt={article.title}
          category={article.category}
          seed={article.id}
          aspectClassName="aspect-[16/9]"
          priority
          className="rounded-sm"
        />
        {(article.imageCaption || article.sourceName) && (
          <figcaption className="mt-2.5 text-xs text-neutral-500 dark:text-neutral-400">
            {article.imageCaption || `Reporting via ${article.sourceName}`}
          </figcaption>
        )}
      </figure>

      {/* Main Article Prose */}
      <div className="mx-auto max-w-[720px] px-4 sm:px-6 py-10">
        {keyPoints.length > 0 && (
          <aside className="mb-9 py-5 border-y border-neutral-200 dark:border-neutral-800">
            <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-900 dark:text-neutral-100">
              Key Takeaways
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
              {keyPoints.slice(0, 3).map((pt, i) => (
                <li key={i} className="flex gap-2.5">
                  <span aria-hidden="true" className="text-red-700 dark:text-red-500 font-bold shrink-0">
                    —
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

        {/* Source Attribution & Topics */}
        <div className="mt-10 pt-6 border-t border-neutral-200 dark:border-neutral-800 space-y-4">
          {hasExternalSource && (
            <div className="flex flex-wrap items-center justify-between gap-3 py-3 border-b border-neutral-100 dark:border-neutral-800/80 text-sm">
              <span className="text-neutral-600 dark:text-neutral-400">
                Source attribution:{' '}
                <strong className="text-neutral-900 dark:text-neutral-100">
                  {article.sourceName || 'Verified Wire'}
                </strong>
              </span>
              <a
                href={article.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-700 dark:text-red-500 hover:underline no-print"
              >
                <span>Read full dispatch at source</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          )}

          {article.tags && article.tags.length > 0 && (
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-neutral-500 dark:text-neutral-400">
              <span className="font-semibold text-neutral-700 dark:text-neutral-300">Topics:</span>
              {article.tags
                .filter((t) => !t.toLowerCase().includes('wantiva') && !t.toLowerCase().includes('telangana') && !t.toLowerCase().includes('andhra'))
                .slice(0, 5)
                .map((tag, i) => (
                  <React.Fragment key={tag}>
                    {i > 0 && <span aria-hidden="true">·</span>}
                    <span>{tag.replace(/^#/, '')}</span>
                  </React.Fragment>
                ))}
            </div>
          )}

          <div className="pt-2 flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400 no-print">
            <Share2 className="h-3.5 w-3.5" />
            <span>Share this story from en.wantiva.in</span>
          </div>
        </div>
      </div>

      {/* Related Stories */}
      {relatedArticles.length > 0 && (
        <section
          aria-label="Related Stories"
          className="border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#0F141B] py-12 no-print"
        >
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <h2 className="font-editorial text-2xl font-bold text-neutral-950 dark:text-white pb-4 border-b border-neutral-200 dark:border-neutral-800">
              Related Stories
            </h2>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedArticles.slice(0, 3).map((rel) => (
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
                  className="group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 rounded-sm"
                >
                  <NewsImage
                    src={rel.imageUrl}
                    alt={rel.title}
                    category={rel.category}
                    seed={rel.id}
                    aspectClassName="aspect-[16/10]"
                    className="rounded-sm"
                  />
                  <div className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-red-700 dark:text-red-500">
                    {rel.category}
                  </div>
                  <h3 className="mt-1.5 font-editorial text-lg font-bold leading-snug text-neutral-900 dark:text-neutral-100 group-hover:text-red-800 dark:group-hover:text-red-400 transition-colors line-clamp-2 headline-balance">
                    {rel.title}
                  </h3>
                  <div className="mt-2 text-xs text-neutral-500 dark:text-neutral-400 font-mono-meta">
                    {formatRelativeTime(rel.publishedTimestamp, rel.publishedAt)}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
};
