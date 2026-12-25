import React, { useState } from 'react';
import { 
  MapPin, 
  Cpu, 
  Landmark, 
  Sparkles, 
  TrendingUp, 
  ArrowRight, 
  CheckCircle2, 
  Eye, 
  Clock, 
  ShieldCheck,
  Building,
  Radio
} from 'lucide-react';
import { NewsArticle, CategoryType } from '../types/news';
import { getSafeArticleImageUrl, getCategoryFallbackImage } from '../utils/imageFallback';

interface CategoryHighlightsProps {
  articles: NewsArticle[];
  onSelectArticle: (article: NewsArticle) => void;
  onSelectCategory: (category: CategoryType) => void;
  onNavigateToNews: () => void;
}

export const CategoryHighlights: React.FC<CategoryHighlightsProps> = ({
  articles,
  onSelectArticle,
  onSelectCategory,
  onNavigateToNews,
}) => {
  // Segregate articles for spotlight category blocks
  const regionalArticles = articles.filter(
    (a) => a.category === 'Telangana' || a.category === 'Andhra Pradesh'
  );
  const techAiArticles = articles.filter(
    (a) => a.category === 'AI' || a.category === 'Technology' || a.category === 'Science'
  );
  const nationalGlobalArticles = articles.filter(
    (a) => a.category === 'India' || a.category === 'World' || a.category === 'Business' || a.category === 'Politics'
  );

  return (
    <section className="w-full bg-white py-10 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* ============================================================ */}
        {/* BLOCK 1: Regional Spotlight (Telangana & Andhra Pradesh) */}
        {/* ============================================================ */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b-2 border-amber-500 mb-6">
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 bg-amber-500 text-slate-950 rounded-md shadow-xs">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 font-display">
                  Telangana & Andhra Pradesh Regional Pulse
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  Hyderabad IT Corridor, Amaravati Capital, Polavaram & Regional Governance
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  onSelectCategory('Telangana');
                  onNavigateToNews();
                }}
                className="px-3 py-1 rounded-md bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-bold transition-colors cursor-pointer border border-amber-200"
              >
                Telangana Bureau
              </button>
              <button
                onClick={() => {
                  onSelectCategory('Andhra Pradesh');
                  onNavigateToNews();
                }}
                className="px-3 py-1 rounded-md bg-blue-50 hover:bg-blue-100 text-blue-900 text-xs font-bold transition-colors cursor-pointer border border-blue-200"
              >
                Andhra Pradesh Bureau
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regionalArticles.slice(0, 3).map((article, idx) => {
              const safeImgSrc = getSafeArticleImageUrl(article, idx);
              return (
                <div
                  key={article.id}
                  onClick={() => onSelectArticle(article)}
                  className="bg-slate-50 hover:bg-amber-50/30 border border-slate-200 hover:border-amber-400 rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between group cursor-pointer"
                >
                  <div className="relative aspect-16/10 overflow-hidden bg-slate-100">
                    <img
                      key={`regional-spotlight-${article.id}-${safeImgSrc}`}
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
                    <span className="absolute top-2.5 left-2.5 bg-amber-400 text-slate-950 text-[11px] font-black uppercase px-2.5 py-0.5 rounded shadow-xs">
                      {article.category}
                    </span>
                    {article.location && (
                      <span className="absolute bottom-2.5 left-2.5 bg-slate-900/80 backdrop-blur-xs text-slate-100 text-[10px] font-medium px-2 py-0.5 rounded">
                        {article.location}
                      </span>
                    )}
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="text-base font-bold text-slate-900 group-hover:text-blue-900 transition-colors line-clamp-2 leading-snug mb-2 font-serif-headline">
                        {article.title}
                      </h4>
                      <p className="text-xs text-slate-600 line-clamp-2 mb-3">
                        {article.summary}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
                      <span className="font-semibold text-slate-700">{article.author.name}</span>
                      <span className="text-amber-700 font-bold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                        <span>Full Story</span>
                        <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ============================================================ */}
        {/* BLOCK 2: Technology & AI Intelligence */}
        {/* ============================================================ */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b-2 border-blue-900 mb-6">
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 bg-[#0f2744] text-amber-400 rounded-md shadow-xs">
                <Cpu className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 font-display">
                  Technology, AI & Deep Science
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  Frontier Models, India Semiconductor Fab, ISRO Space Missions & Quantum Computing
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                onSelectCategory('AI');
                onNavigateToNews();
              }}
              className="inline-flex items-center gap-1 text-xs font-bold text-[#0f2744] hover:text-amber-600 transition-colors"
            >
              <span>View All AI & Tech Intelligence</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {techAiArticles.slice(0, 3).map((article, idx) => {
              const safeImgSrc = getSafeArticleImageUrl(article, idx);
              return (
                <div
                  key={article.id}
                  onClick={() => onSelectArticle(article)}
                  className="bg-slate-900 text-white rounded-xl overflow-hidden border border-slate-800 hover:border-blue-500 shadow-md transition-all duration-200 flex flex-col justify-between group cursor-pointer"
                >
                  <div className="relative aspect-16/10 overflow-hidden bg-slate-950">
                    <img
                      key={`tech-spotlight-${article.id}-${safeImgSrc}`}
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
                    <span className="absolute top-2.5 left-2.5 bg-blue-600 text-white text-[11px] font-black uppercase px-2.5 py-0.5 rounded shadow-xs">
                      {article.category}
                    </span>
                    <div className="absolute top-2.5 right-2.5 bg-slate-950/80 backdrop-blur-xs text-emerald-400 text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1 border border-emerald-500/30">
                      <Sparkles className="w-3 h-3 text-emerald-400" />
                      <span>{article.aiSummary.credibilityScore}% Score</span>
                    </div>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors line-clamp-2 leading-snug mb-2 font-serif-headline">
                        {article.title}
                      </h4>
                      <p className="text-xs text-slate-300 line-clamp-2 mb-3">
                        {article.summary}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                      <span className="text-slate-300 font-medium">{article.author.name}</span>
                      <span className="text-amber-400 font-bold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                        <span>Explore</span>
                        <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
