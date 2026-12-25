import React, { useState } from 'react';
import { 
  Briefcase, 
  Trophy, 
  Film, 
  Rocket, 
  TrendingUp, 
  ArrowRight, 
  Clock, 
  ShieldCheck, 
  Bookmark,
  Sparkles,
  ChevronRight,
  Eye
} from 'lucide-react';
import { NewsArticle, CategoryType } from '../types/news';
import { getSafeArticleImageUrl, getCategoryFallbackImage, formatArticlePublishedDate } from '../utils/imageFallback';

interface SpecializedHighlightsProps {
  articles: NewsArticle[];
  onSelectArticle: (article: NewsArticle) => void;
  onSelectCategory: (category: CategoryType) => void;
  onNavigateToNews: () => void;
  savedArticleIds: string[];
  onToggleSave: (id: string) => void;
}

export const SpecializedHighlights: React.FC<SpecializedHighlightsProps> = ({
  articles,
  onSelectArticle,
  onSelectCategory,
  onNavigateToNews,
  savedArticleIds,
  onToggleSave,
}) => {
  const [activeSpecialty, setActiveSpecialty] = useState<'All' | 'Business' | 'Sports' | 'Entertainment' | 'Science'>('All');

  // Filter category subsets
  const businessArticles = articles.filter((a) => a.category === 'Business' || a.category === 'Markets');
  const sportsArticles = articles.filter((a) => a.category === 'Sports');
  const entertainmentArticles = articles.filter((a) => a.category === 'Entertainment');
  const scienceArticles = articles.filter((a) => a.category === 'Science');

  const specialtyCards = [
    {
      id: 'business',
      name: 'Business & Markets',
      icon: <Briefcase className="w-5 h-5 text-emerald-600" />,
      accentColor: 'border-emerald-500',
      badgeColor: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      category: 'Business' as CategoryType,
      articles: businessArticles.length > 0 ? businessArticles : articles.slice(0, 2),
      stat: 'Sensex +540 pts | Rupee ₹84.12',
    },
    {
      id: 'sports',
      name: 'Sports & Cricket',
      icon: <Trophy className="w-5 h-5 text-rose-600" />,
      accentColor: 'border-rose-500',
      badgeColor: 'bg-rose-50 text-rose-800 border-rose-200',
      category: 'Sports' as CategoryType,
      articles: sportsArticles.length > 0 ? sportsArticles : articles.slice(1, 3),
      stat: 'Team India | IPL & Pro Kabaddi',
    },
    {
      id: 'entertainment',
      name: 'Tollywood & Indian Cinema',
      icon: <Film className="w-5 h-5 text-pink-600" />,
      accentColor: 'border-pink-500',
      badgeColor: 'bg-pink-50 text-pink-800 border-pink-200',
      category: 'Entertainment' as CategoryType,
      articles: entertainmentArticles.length > 0 ? entertainmentArticles : articles.slice(2, 4),
      stat: 'Box Office & Pan-India Cinema',
    },
    {
      id: 'science',
      name: 'ISRO Space & Deep Science',
      icon: <Rocket className="w-5 h-5 text-purple-600" />,
      accentColor: 'border-purple-500',
      badgeColor: 'bg-purple-50 text-purple-800 border-purple-200',
      category: 'Science' as CategoryType,
      articles: scienceArticles.length > 0 ? scienceArticles : articles.slice(3, 5),
      stat: 'Gaganyaan & Cryogenic Tests',
    },
  ];

  return (
    <section className="w-full bg-slate-50 py-10 sm:py-12 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#0f2744] text-white rounded-xl shadow-xs">
              <TrendingUp className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 font-display">
                Business • Sports • Entertainment • Science
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Comprehensive reporting across economy, Indian cinema, athletic triumphs, and ISRO discoveries
              </p>
            </div>
          </div>

          <button
            onClick={onNavigateToNews}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0f2744] hover:text-amber-600 transition-colors cursor-pointer self-start sm:self-auto"
          >
            <span>Explore All Specialized Sections</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 4-Column Specialized Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {specialtyCards.map((spec) => {
            const topArticle = spec.articles[0];
            const secondaryArticle = spec.articles[1];
            const isSaved = topArticle ? savedArticleIds.includes(topArticle.id) : false;

            return (
              <div
                key={spec.id}
                className={`bg-white border rounded-2xl p-4 sm:p-5 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between border-slate-200 hover:border-slate-300`}
              >
                <div>
                  {/* Header */}
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 bg-slate-100 rounded-lg">
                        {spec.icon}
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 font-display truncate">
                        {spec.name}
                      </h3>
                    </div>
                  </div>

                  {/* Top Highlight Article */}
                  {topArticle && (
                    <div className="mb-4">
                      <div 
                        className="relative aspect-16/10 rounded-xl overflow-hidden mb-2.5 cursor-pointer group bg-slate-100"
                        onClick={() => onSelectArticle(topArticle)}
                      >
                        <img
                          key={`spec-img-${topArticle.id}-${topArticle.imageUrl}`}
                          src={getSafeArticleImageUrl(topArticle)}
                          alt={topArticle.title}
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            const fallback = getCategoryFallbackImage(topArticle.category);
                            if (target.src !== fallback) {
                              target.src = fallback;
                            }
                          }}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          referrerPolicy="no-referrer"
                        />
                        <span className="absolute bottom-2 left-2 bg-slate-950/85 backdrop-blur-xs text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded">
                          {topArticle.category}
                        </span>
                      </div>

                      <h4 
                        onClick={() => onSelectArticle(topArticle)}
                        className="text-sm font-bold text-slate-900 hover:text-blue-900 transition-colors line-clamp-2 leading-snug cursor-pointer mb-1.5"
                      >
                        {topArticle.title}
                      </h4>

                      <p className="text-xs text-slate-600 line-clamp-2 mb-2 leading-relaxed">
                        {topArticle.summary}
                      </p>

                      <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                        <span className="flex items-center gap-1 font-medium">
                          <Clock className="w-3 h-3 text-slate-400" />
                          {formatArticlePublishedDate(topArticle.publishedAt, topArticle.publishedTimestamp)}
                        </span>
                        <span className="text-emerald-700 font-bold flex items-center gap-1">
                          <ShieldCheck className="w-3 h-3 text-emerald-600" />
                          {topArticle.aiSummary.credibilityScore}% Score
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Secondary Item (if available) */}
                  {secondaryArticle && (
                    <div 
                      onClick={() => onSelectArticle(secondaryArticle)}
                      className="pt-2.5 border-t border-slate-100 cursor-pointer group hover:bg-slate-50 p-1.5 rounded-lg transition-colors"
                    >
                      <span className="text-[10px] font-bold uppercase text-slate-400 block mb-0.5">Also Covering</span>
                      <p className="text-xs font-semibold text-slate-800 group-hover:text-blue-900 line-clamp-2 leading-tight">
                        {secondaryArticle.title}
                      </p>
                    </div>
                  )}
                </div>

                {/* Card Footer Button */}
                <div className="pt-3 border-t border-slate-100 mt-4 flex items-center justify-between">
                  <span className="text-[11px] font-medium text-slate-500 truncate max-w-[140px]">
                    {spec.stat}
                  </span>

                  <button
                    onClick={() => {
                      onSelectCategory(spec.category);
                      onNavigateToNews();
                    }}
                    className="text-xs font-bold text-[#0f2744] hover:text-amber-600 flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <span>View Section</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
