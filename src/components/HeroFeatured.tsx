import React, { useState } from 'react';
import { 
  Sparkles, 
  Clock, 
  Eye, 
  Bookmark, 
  Share2, 
  Volume2, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  ChevronRight,
  TrendingUp,
  MapPin,
  FileText
} from 'lucide-react';
import { NewsArticle } from '../types/news';
import { getSafeArticleImageUrl, getCategoryFallbackImage, formatArticlePublishedDate } from '../utils/imageFallback';

interface HeroFeaturedProps {
  articles: NewsArticle[];
  onSelectArticle: (article: NewsArticle) => void;
  savedArticleIds: string[];
  onToggleSave: (id: string) => void;
  onOpenAudioBrief: () => void;
}

export const HeroFeatured: React.FC<HeroFeaturedProps> = ({
  articles,
  onSelectArticle,
  savedArticleIds,
  onToggleSave,
  onOpenAudioBrief,
}) => {
  const leadArticle = articles.find((a) => a.isFeatured) || articles[0];
  const secondaryArticles = articles.filter((a) => a.id !== leadArticle.id).slice(0, 3);
  const [showAiSummaryPreview, setShowAiSummaryPreview] = useState(false);

  return (
    <section className="w-full bg-white py-6 sm:py-8 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Live Tag */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-6 bg-[#0f2744] rounded-xs"></span>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 font-display">
              Featured Coverage & Lead Intelligence
            </h2>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <span className="hidden sm:inline">AI Credibility Scored</span>
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
          </div>
        </div>

        {/* Hero Grid Layout: 7 Cols for Main Lead + 5 Cols for Secondary & AI Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Main Lead Story (Left Column - 7/12) */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-slate-900 rounded-2xl overflow-hidden shadow-lg border border-slate-800 text-white group relative">
            
            {/* Visual Container */}
            <div className="relative aspect-16/9 sm:aspect-21/10 overflow-hidden cursor-pointer bg-slate-950" onClick={() => onSelectArticle(leadArticle)}>
              <img
                key={`hero-lead-${leadArticle.id}-${leadArticle.imageUrl}`}
                src={getSafeArticleImageUrl(leadArticle)}
                alt={leadArticle.title}
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  const fallback = getCategoryFallbackImage(leadArticle.category);
                  if (target.src !== fallback) {
                    target.src = fallback;
                  }
                }}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>

              {/* Badges Over Image */}
              <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2">
                <span className="bg-amber-400 text-slate-950 text-xs font-black uppercase tracking-wider px-3 py-1 rounded-md shadow-md">
                  {leadArticle.category}
                </span>
                {leadArticle.isBreaking && (
                  <span className="bg-rose-600 text-white text-xs font-black uppercase tracking-wider px-2.5 py-1 rounded-md flex items-center gap-1 shadow-md">
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping"></span>
                    Breaking Story
                  </span>
                )}
                {leadArticle.location && (
                  <span className="bg-slate-900/80 backdrop-blur-md text-slate-200 text-xs font-medium px-2.5 py-1 rounded-md flex items-center gap-1 border border-slate-700">
                    <MapPin className="w-3 h-3 text-amber-400" />
                    {leadArticle.location}
                  </span>
                )}
              </div>

              {/* Floating Credibility Score */}
              <div className="absolute top-4 right-4 bg-slate-900/90 backdrop-blur-md text-slate-200 border border-emerald-500/40 px-2.5 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-md">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">{leadArticle.aiSummary.credibilityScore}% Verified</span>
              </div>
            </div>

            {/* Content Body */}
            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
              <div>
                <h1 
                  onClick={() => onSelectArticle(leadArticle)}
                  className="text-2xl sm:text-3xl font-bold tracking-tight text-white hover:text-amber-400 transition-colors cursor-pointer leading-tight mb-3 font-serif-headline"
                >
                  {leadArticle.title}
                </h1>
                
                <p className="text-slate-300 text-sm sm:text-base line-clamp-3 mb-4 leading-relaxed font-normal">
                  {leadArticle.summary}
                </p>

                {/* AI TL;DR Expandable Accordion */}
                <div className="mb-4 bg-slate-800/80 rounded-xl p-3.5 border border-slate-700/80">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-400" />
                      <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                        AI Key Takeaways
                      </span>
                    </div>
                    <button
                      onClick={() => setShowAiSummaryPreview(!showAiSummaryPreview)}
                      className="text-[11px] font-semibold text-slate-300 hover:text-white underline cursor-pointer"
                    >
                      {showAiSummaryPreview ? 'Hide Brief' : 'Show 30s Brief'}
                    </button>
                  </div>

                  {showAiSummaryPreview && (
                    <ul className="mt-3 space-y-2 text-xs text-slate-200 border-t border-slate-700 pt-2.5">
                      {leadArticle.aiSummary.keyPoints.slice(0, 3).map((pt, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              {/* Author & Action Bar */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-800 mt-auto">
                <div className="flex items-center gap-3">
                  <img
                    src={leadArticle.author.avatar}
                    alt={leadArticle.author.name}
                    className="w-9 h-9 rounded-full object-cover border border-slate-600"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
                      <span>{leadArticle.author.name}</span>
                      {leadArticle.author.verified && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-slate-400">
                      <span>{formatArticlePublishedDate(leadArticle.publishedAt, leadArticle.publishedTimestamp)}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {leadArticle.readTimeMinutes} min read
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    id={`hero-save-btn-${leadArticle.id}`}
                    onClick={() => onToggleSave(leadArticle.id)}
                    className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                      savedArticleIds.includes(leadArticle.id)
                        ? 'bg-amber-400 text-slate-950 border-amber-400'
                        : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                    }`}
                    title="Bookmark Story"
                  >
                    <Bookmark className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => onSelectArticle(leadArticle)}
                    className="flex items-center gap-1.5 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 px-4 py-2 rounded-lg text-xs font-bold shadow-md cursor-pointer transition-all"
                  >
                    <span>Read Full Story</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>
          </div>

          {/* Secondary Lead Column (Right Column - 5/12) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            
            {/* Quick Audio Newsroom Card */}
            <div className="bg-gradient-to-r from-[#0f2744] to-[#1e3a8a] text-white p-4 rounded-xl shadow-md border border-blue-900/60 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center font-bold shadow-inner">
                  <Volume2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white font-display">WANTIVA Morning AI Audio Digest</h4>
                  <p className="text-xs text-blue-200">5-minute morning briefing in English & Telugu</p>
                </div>
              </div>
              <button
                id="hero-play-audio-digest"
                onClick={onOpenAudioBrief}
                className="bg-white/10 hover:bg-white/20 text-amber-300 border border-amber-400/30 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap"
              >
                Listen Now
              </button>
            </div>

            {/* Secondary Articles Stack */}
            <div className="flex-1 flex flex-col gap-3.5">
              {secondaryArticles.map((article) => {
                const isSaved = savedArticleIds.includes(article.id);
                return (
                  <div
                    key={article.id}
                    className="bg-slate-50 hover:bg-slate-100/90 border border-slate-200 rounded-xl p-3.5 transition-all duration-200 flex gap-3.5 group cursor-pointer shadow-xs"
                    onClick={() => onSelectArticle(article)}
                  >
                    {/* Thumbnail */}
                    <div className="w-24 sm:w-28 h-20 sm:h-24 rounded-lg overflow-hidden shrink-0 relative bg-slate-100">
                      <img
                        key={`hero-sec-${article.id}-${article.imageUrl}`}
                        src={getSafeArticleImageUrl(article)}
                        alt={article.title}
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          const fallback = getCategoryFallbackImage(article.category);
                          if (target.src !== fallback) {
                            target.src = fallback;
                          }
                        }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute bottom-1 left-1 bg-slate-900/80 backdrop-blur-xs text-amber-400 text-[9px] font-bold px-1.5 py-0.5 rounded">
                        {article.category}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-1.5 text-[11px] text-slate-500 mb-1">
                          <span className="font-semibold text-slate-700">{article.author.name}</span>
                          <span>•</span>
                          <span>{formatArticlePublishedDate(article.publishedAt, article.publishedTimestamp)}</span>
                        </div>
                        
                        <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-900 transition-colors line-clamp-2 leading-snug">
                          {article.title}
                        </h3>
                      </div>

                      <div className="flex items-center justify-between mt-2 pt-1 border-t border-slate-200 text-[11px] text-slate-500">
                        <span className="flex items-center gap-1 font-medium text-emerald-700">
                          <ShieldCheck className="w-3 h-3 text-emerald-600" />
                          {article.aiSummary.credibilityScore}% Score
                        </span>
                        
                        <span className="flex items-center gap-1 text-slate-400 group-hover:text-blue-900 font-semibold transition-colors">
                          <span>Read</span>
                          <ChevronRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
