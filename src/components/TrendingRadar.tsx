import React from 'react';
import { Flame, TrendingUp, Sparkles, ArrowRight, Eye, ShieldCheck, ChevronRight, Zap } from 'lucide-react';
import { NewsArticle } from '../types/news';

interface TrendingRadarProps {
  articles: NewsArticle[];
  onSelectArticle: (article: NewsArticle) => void;
}

export const TrendingRadar: React.FC<TrendingRadarProps> = ({
  articles,
  onSelectArticle,
}) => {
  // Sort or pick trending articles
  const trendingArticles = articles
    .filter((a) => a.isTrending || a.views > 14000)
    .sort((a, b) => (b.views || 0) - (a.views || 0))
    .slice(0, 5);

  const hotKeywords = [
    '#IndiaAIMission',
    '#AmaravatiPhase2',
    '#TelanganaORR',
    '#Sensex82K',
    '#ISROCryo',
    '#TollywoodAI',
    '#CreatorEconomy'
  ];

  return (
    <section className="w-full bg-slate-900 text-white py-8 sm:py-10 border-b border-slate-800 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-amber-500 to-rose-500 flex items-center justify-center shadow-md">
              <Flame className="w-5 h-5 text-slate-950" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white font-display">
                  Trending Radar & Viral Intelligence
                </h2>
                <span className="bg-rose-600/90 text-white text-[10px] font-black uppercase px-2 py-0.5 rounded-full animate-pulse">
                  HOT
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium">Ranked by real-time reader engagement & algorithmic velocity</p>
            </div>
          </div>

          {/* Trending Hashtag Cloud */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
            {hotKeywords.map((tag) => (
              <span
                key={tag}
                className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-800/90 text-amber-300 border border-slate-700/80 shrink-0 hover:bg-slate-750 transition-colors"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* 5-Column Ranked Cards Stack */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {trendingArticles.map((article, index) => {
            const rank = (index + 1).toString().padStart(2, '0');
            return (
              <div
                key={article.id}
                onClick={() => onSelectArticle(article)}
                className="bg-slate-800/80 hover:bg-slate-800 border border-slate-700 hover:border-amber-400/50 rounded-xl p-4 transition-all duration-200 flex flex-col justify-between group cursor-pointer relative shadow-sm"
              >
                {/* Top Rank Badge & Category */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl font-black text-amber-400 font-display tracking-tight group-hover:scale-110 transition-transform">
                      {rank}
                    </span>
                    <span className="bg-slate-900 text-blue-300 text-[10px] font-bold uppercase px-2 py-0.5 rounded border border-blue-900">
                      {article.category}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-100 group-hover:text-amber-400 transition-colors line-clamp-3 leading-snug mb-3">
                    {article.title}
                  </h3>
                </div>

                {/* Card Meta Bottom */}
                <div className="pt-3 border-t border-slate-700/80 flex items-center justify-between text-[11px] text-slate-400">
                  <span className="flex items-center gap-1 text-slate-300 font-medium">
                    <Eye className="w-3 h-3 text-amber-400" />
                    {(article.views / 1000).toFixed(1)}k reads
                  </span>
                  
                  <span className="flex items-center gap-0.5 text-amber-400 font-bold group-hover:translate-x-0.5 transition-transform">
                    <span>Read</span>
                    <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
