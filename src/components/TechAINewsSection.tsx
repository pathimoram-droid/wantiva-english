import React, { useState } from 'react';
import { 
  Cpu, 
  Sparkles, 
  Zap, 
  ShieldCheck, 
  ArrowRight, 
  Bookmark, 
  Clock, 
  Eye, 
  CheckCircle2, 
  Layers, 
  Server,
  Code2,
  Lock
} from 'lucide-react';
import { NewsArticle, CategoryType } from '../types/news';
import { getSafeArticleImageUrl, getCategoryFallbackImage, formatArticlePublishedDate } from '../utils/imageFallback';

interface TechAINewsSectionProps {
  articles: NewsArticle[];
  onSelectArticle: (article: NewsArticle) => void;
  onSelectCategory: (category: CategoryType) => void;
  onNavigateToNews: () => void;
  savedArticleIds: string[];
  onToggleSave: (id: string) => void;
}

export const TechAINewsSection: React.FC<TechAINewsSectionProps> = ({
  articles,
  onSelectArticle,
  onSelectCategory,
  onNavigateToNews,
  savedArticleIds,
  onToggleSave,
}) => {
  const techAiArticles = articles.filter(
    (a) => a.category === 'AI' || a.category === 'Technology' || a.secondaryCategory === 'Technology' || a.tags.some(t => t.includes('AI') || t.includes('Tech'))
  );

  const mainTechLead = techAiArticles[0] || articles[0];
  const secondaryTechStories = techAiArticles.slice(1, 4);

  const techIndices = [
    { name: 'India AI Compute Pool', value: '10,000 GPUs', change: 'Deployed', status: 'Live' },
    { name: 'Semiconductor Fabs', value: '4 Active Plants', change: 'Dholera & Sanand', status: 'Expanding' },
    { name: 'Indic Foundational LLMs', value: '18 Models', change: 'Telugu/Hindi/Tamil', status: 'Benchmarked' },
    { name: 'Deep Tech Startups', value: '₹4,800 Cr', change: 'Q1 Seeded', status: 'Growing' },
  ];

  return (
    <section className="w-full bg-[#08162b] text-white py-10 sm:py-12 border-b border-slate-800 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-1/3 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-indigo-500 to-blue-600 text-white rounded-xl shadow-md border border-indigo-400/30">
              <Cpu className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white font-display">
                  Technology & AI Intelligence Desk
                </h2>
                <span className="bg-indigo-900/80 text-indigo-200 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-indigo-700 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-amber-400" />
                  Sovereign Tech
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium">
                Frontier LLMs, India AI Mission, Semiconductor Fabs & Deep Tech Startups
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              onSelectCategory('AI');
              onNavigateToNews();
            }}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:text-amber-300 transition-colors cursor-pointer self-start md:self-auto"
          >
            <span>Explore All AI & Tech News</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Tech Ecosystem Stat Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          {techIndices.map((item, idx) => (
            <div key={idx} className="bg-slate-900/90 border border-slate-800 p-3 rounded-xl">
              <span className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">{item.name}</span>
              <div className="flex items-baseline justify-between">
                <span className="text-base sm:text-lg font-black text-white font-display">{item.value}</span>
                <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-950/60 px-1.5 py-0.2 rounded border border-emerald-800/60">
                  {item.status}
                </span>
              </div>
              <span className="text-[11px] text-slate-400 font-medium mt-0.5 block">{item.change}</span>
            </div>
          ))}
        </div>

        {/* Main Grid: 7 Cols Main Tech Story + 5 Cols Secondary Tech Stack */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Main Lead Story (Left - 7 Cols) */}
          <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl flex flex-col justify-between group">
            <div 
              className="relative aspect-16/9 overflow-hidden cursor-pointer bg-slate-950"
              onClick={() => onSelectArticle(mainTechLead)}
            >
              <img
                key={`tech-lead-${mainTechLead.id}-${mainTechLead.imageUrl}`}
                src={getSafeArticleImageUrl(mainTechLead)}
                alt={mainTechLead.title}
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  const fallback = getCategoryFallbackImage(mainTechLead.category);
                  if (target.src !== fallback) {
                    target.src = fallback;
                  }
                }}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
              
              <div className="absolute top-3 left-3 flex items-center gap-2">
                <span className="bg-indigo-600 text-white text-[11px] font-black uppercase px-2.5 py-0.5 rounded shadow-xs">
                  {mainTechLead.category}
                </span>
                <span className="bg-slate-900/80 backdrop-blur-xs text-amber-400 text-[10px] font-bold px-2 py-0.5 rounded border border-slate-700">
                  Lead Intelligence
                </span>
              </div>

              <div className="absolute top-3 right-3 bg-slate-900/90 text-emerald-400 text-[10px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 border border-emerald-500/40">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>{mainTechLead.aiSummary.credibilityScore}% Verified</span>
              </div>
            </div>

            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
                  <span className="font-semibold text-slate-200">{mainTechLead.author.name}</span>
                  <span>•</span>
                  <span>{formatArticlePublishedDate(mainTechLead.publishedAt, mainTechLead.publishedTimestamp)}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1 text-slate-300">
                    <Clock className="w-3 h-3" />
                    {mainTechLead.readTimeMinutes} min read
                  </span>
                </div>

                <h3 
                  onClick={() => onSelectArticle(mainTechLead)}
                  className="text-xl sm:text-2xl font-bold text-white hover:text-amber-400 transition-colors line-clamp-2 leading-tight cursor-pointer mb-3 font-serif-headline"
                >
                  {mainTechLead.title}
                </h3>

                <p className="text-slate-300 text-xs sm:text-sm line-clamp-3 leading-relaxed mb-4">
                  {mainTechLead.summary}
                </p>

                {/* AI Key Insights Box */}
                <div className="bg-slate-950/80 border border-indigo-900/60 rounded-xl p-3 mb-4">
                  <div className="flex items-center gap-1.5 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>AI Technical Breakdown</span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {mainTechLead.aiSummary.keyPoints.slice(0, 2).map((pt, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span className="line-clamp-2">{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Bottom Row */}
              <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {mainTechLead.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded font-mono">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onToggleSave(mainTechLead.id)}
                    className={`p-1.5 rounded-md border transition-colors cursor-pointer ${
                      savedArticleIds.includes(mainTechLead.id)
                        ? 'bg-amber-400 text-slate-950 border-amber-400'
                        : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                    }`}
                    title="Bookmark"
                  >
                    <Bookmark className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => onSelectArticle(mainTechLead)}
                    className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-4 py-1.5 rounded-md text-xs transition-colors cursor-pointer flex items-center gap-1"
                  >
                    <span>Read Full Intelligence</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>
          </div>

          {/* Secondary Tech Articles Stack (Right - 5 Cols) */}
          <div className="lg:col-span-5 flex flex-col gap-3.5">
            {secondaryTechStories.map((article, idx) => {
              const isSaved = savedArticleIds.includes(article.id);
              const safeImgSrc = getSafeArticleImageUrl(article, idx);
              return (
                <div
                  key={article.id}
                  onClick={() => onSelectArticle(article)}
                  className="bg-slate-900/90 hover:bg-slate-850 border border-slate-800 hover:border-indigo-500/60 rounded-xl p-3.5 transition-all duration-200 flex gap-3.5 group cursor-pointer shadow-sm"
                >
                  <div className="w-24 sm:w-28 h-22 rounded-lg overflow-hidden shrink-0 relative bg-slate-950">
                    <img
                      key={`tech-sec-${article.id}-${safeImgSrc}`}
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
                    />
                    <span className="absolute bottom-1 left-1 bg-slate-950/90 text-amber-400 text-[9px] font-bold px-1.5 py-0.2 rounded">
                      {article.category}
                    </span>
                  </div>

                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      <div className="flex items-center gap-2 text-[11px] text-slate-400 mb-1">
                        <span className="font-semibold text-slate-200">{article.author.name}</span>
                        <span>•</span>
                        <span>{formatArticlePublishedDate(article.publishedAt, article.publishedTimestamp)}</span>
                      </div>

                      <h4 className="text-sm font-bold text-slate-100 group-hover:text-amber-400 transition-colors line-clamp-2 leading-snug mb-1">
                        {article.title}
                      </h4>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-slate-800">
                      <span className="text-emerald-400 font-medium">
                        {article.aiSummary.credibilityScore}% Score
                      </span>
                      <span className="text-amber-400 font-bold flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
                        <span>Read</span>
                        <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Quick Deep Tech Callout Box */}
            <div className="bg-gradient-to-r from-indigo-950/80 to-blue-950/80 border border-indigo-800/60 rounded-xl p-4 text-xs space-y-2">
              <div className="flex items-center gap-2 font-bold text-amber-400 uppercase tracking-wide">
                <Server className="w-4 h-4" />
                <span>Next-Gen Indic LLMs & Neural Speech Hub</span>
              </div>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                WANTIVA AI Studio is actively integrating multilingual models supporting Telugu, Hindi, Tamil, Kannada, and Marathi for automatic regional speech broadcast.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
