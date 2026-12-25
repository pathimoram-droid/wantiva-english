import React, { useState } from 'react';
import { 
  Clock, 
  Eye, 
  Bookmark, 
  Share2, 
  Sparkles, 
  ShieldCheck, 
  CheckCircle2, 
  Filter, 
  ArrowRight,
  TrendingUp,
  Flame,
  ChevronDown
} from 'lucide-react';
import { NewsArticle, CategoryType } from '../types/news';
import { getSafeArticleImageUrl, getCategoryFallbackImage, formatArticlePublishedDate } from '../utils/imageFallback';

interface LatestNewsSectionProps {
  articles: NewsArticle[];
  selectedCategory: CategoryType;
  onSelectCategory: (category: CategoryType) => void;
  onSelectArticle: (article: NewsArticle) => void;
  savedArticleIds: string[];
  onToggleSave: (id: string) => void;
  onViewAllNews: () => void;
}

export const LatestNewsSection: React.FC<LatestNewsSectionProps> = ({
  articles,
  selectedCategory,
  onSelectCategory,
  onSelectArticle,
  savedArticleIds,
  onToggleSave,
  onViewAllNews,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'All' | 'Telangana' | 'Andhra Pradesh' | 'AI' | 'Technology' | 'Business'>('All');

  // Filter articles based on section tabs
  const filteredArticles = articles.filter((article) => {
    if (activeSubTab === 'All') return true;
    return article.category === activeSubTab || article.secondaryCategory === activeSubTab;
  });

  return (
    <section className="w-full bg-slate-50 py-8 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Quick Sub-Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-6 bg-blue-900 rounded-xs"></span>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 font-display">
                Latest News & Regional Feed
              </h2>
              <p className="text-xs text-slate-500 font-medium">Real-time reports verified across bureaus</p>
            </div>
          </div>

          {/* Quick Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {(['All', 'Telangana', 'Andhra Pradesh', 'AI', 'Technology', 'Business'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveSubTab(tab)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  activeSubTab === tab
                    ? 'bg-[#0f2744] text-white shadow-xs'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {tab === 'AI' ? '✨ AI & Tech' : tab}
              </button>
            ))}
          </div>
        </div>

        {/* 3-Column Grid for News Articles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.slice(0, 6).map((article, idx) => {
            const isSaved = savedArticleIds.includes(article.id);
            const safeImgSrc = getSafeArticleImageUrl(article, idx);
            return (
              <article
                key={article.id}
                className="bg-white rounded-xl border border-slate-200 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between overflow-hidden group"
              >
                {/* Image Container */}
                <div 
                  className="relative aspect-16/10 overflow-hidden cursor-pointer bg-slate-100"
                  onClick={() => onSelectArticle(article)}
                >
                  <img
                    key={`latest-img-${article.id}-${safeImgSrc}`}
                    src={safeImgSrc}
                    alt={article.title}
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      const fallback = getCategoryFallbackImage(article.category, idx);
                      if (target.src !== fallback) {
                        target.src = fallback;
                      }
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className="bg-[#0f2744] text-white text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded shadow-xs">
                      {article.category}
                    </span>
                    {article.location && (
                      <span className="bg-slate-900/80 backdrop-blur-xs text-amber-300 text-[10px] font-medium px-2 py-0.5 rounded">
                        {article.location.split('/')[0].trim()}
                      </span>
                    )}
                  </div>

                  <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-xs text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-xs border border-emerald-200">
                    <ShieldCheck className="w-3 h-3 text-emerald-600" />
                    <span>{article.aiSummary.credibilityScore}% AI Verified</span>
                  </div>
                </div>

                {/* Article Body */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Meta Bar */}
                    <div className="flex items-center justify-between text-xs text-slate-500 mb-2 font-medium">
                      <span className="text-slate-700 font-semibold">{article.author.name}</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-slate-400" />
                        {formatArticlePublishedDate(article.publishedAt, article.publishedTimestamp)}
                      </span>
                    </div>

                    {/* Headline */}
                    <h3 
                      onClick={() => onSelectArticle(article)}
                      className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-blue-900 transition-colors line-clamp-2 leading-snug cursor-pointer mb-2 font-serif-headline"
                    >
                      {article.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-3">
                      {article.summary}
                    </p>

                    {/* AI Key Point Bullet */}
                    <div className="bg-blue-50/70 border border-blue-100 rounded-lg p-2.5 mb-3 flex items-start gap-2">
                      <Sparkles className="w-3.5 h-3.5 text-blue-700 shrink-0 mt-0.5" />
                      <p className="text-[11px] text-blue-950 font-medium line-clamp-2">
                        <span className="font-bold text-blue-900">AI Key Point: </span>
                        {article.aiSummary.keyPoints[0]}
                      </p>
                    </div>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="flex items-center justify-between pt-3 border-t border-slate-100 mt-2 text-xs">
                    <div className="flex items-center gap-3 text-slate-500">
                      <span className="flex items-center gap-1">
                        <Eye className="w-3.5 h-3.5" />
                        {article.views.toLocaleString()}
                      </span>
                      <span>•</span>
                      <span>{article.readTimeMinutes}m read</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => onToggleSave(article.id)}
                        className={`p-1.5 rounded-md border transition-colors cursor-pointer ${
                          isSaved 
                            ? 'bg-amber-400 text-slate-950 border-amber-400' 
                            : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
                        }`}
                        title="Save to Reading List"
                      >
                        <Bookmark className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => onSelectArticle(article)}
                        className="bg-slate-900 hover:bg-blue-900 text-white font-bold px-3 py-1.5 rounded-md text-xs transition-colors cursor-pointer flex items-center gap-1"
                      >
                        <span>Read</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                </div>
              </article>
            );
          })}
        </div>

        {/* View All Feed CTA Button */}
        <div className="mt-8 text-center">
          <button
            id="latest-view-all-news-btn"
            onClick={onViewAllNews}
            className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-[#0f2744] border-2 border-[#0f2744] px-6 py-2.5 rounded-xl font-bold text-sm shadow-xs transition-all cursor-pointer"
          >
            <span>Explore All 16 News Categories in News Hub</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
