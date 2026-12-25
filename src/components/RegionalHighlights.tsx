import React, { useState } from 'react';
import { 
  MapPin, 
  Building2, 
  ArrowRight, 
  ShieldCheck, 
  Clock, 
  TrendingUp, 
  Bookmark, 
  Sparkles, 
  CheckCircle2,
  Landmark,
  Radio,
  FileText
} from 'lucide-react';
import { NewsArticle, CategoryType } from '../types/news';
import { getSafeArticleImageUrl, getCategoryFallbackImage, formatArticlePublishedDate } from '../utils/imageFallback';

interface RegionalHighlightsProps {
  articles: NewsArticle[];
  onSelectArticle: (article: NewsArticle) => void;
  onSelectCategory: (category: CategoryType) => void;
  onNavigateToNews: () => void;
  savedArticleIds: string[];
  onToggleSave: (id: string) => void;
}

export const RegionalHighlights: React.FC<RegionalHighlightsProps> = ({
  articles,
  onSelectArticle,
  onSelectCategory,
  onNavigateToNews,
  savedArticleIds,
  onToggleSave,
}) => {
  const [activeRegionTab, setActiveRegionTab] = useState<'All' | 'Telangana' | 'Andhra Pradesh' | 'India'>('All');

  // Filter regional articles with desk-specific criteria
  const telanganaArticles = articles.filter((a) => a.category === 'Telangana' || a.secondaryCategory === 'Telangana');
  const apArticles = articles.filter((a) => a.category === 'Andhra Pradesh' || a.secondaryCategory === 'Andhra Pradesh');
  const indiaArticles = articles.filter((a) => a.category === 'India' || a.secondaryCategory === 'India');

  const rawArticles = activeRegionTab === 'Telangana'
    ? (telanganaArticles.length > 0 ? telanganaArticles : articles.filter((a) => a.location?.includes('Telangana') || a.location?.includes('Hyderabad')))
    : activeRegionTab === 'Andhra Pradesh'
    ? (apArticles.length > 0 ? apArticles : articles.filter((a) => a.location?.includes('Andhra') || a.location?.includes('Amaravati') || a.location?.includes('Visakhapatnam')))
    : activeRegionTab === 'India'
    ? (indiaArticles.length > 0 ? indiaArticles : articles.filter((a) => a.location?.includes('New Delhi') || a.location?.includes('National')))
    : [...telanganaArticles.slice(0, 2), ...apArticles.slice(0, 2), ...indiaArticles.slice(0, 2)];

  // Deduplicate articles to guarantee unique React keys
  const seenIds = new Set<string>();
  const displayedArticles = rawArticles.filter((item) => {
    if (seenIds.has(item.id)) return false;
    seenIds.add(item.id);
    return true;
  });

  const regionalGazettes = [
    { title: 'Telangana State Master Plan 2035: ORR Life Sciences & EV Corridor gazette released', date: 'Today, 11:30 AM', bureau: 'Hyderabad' },
    { title: 'AP Capital Region Development Authority (APCRDA) greenlights ₹14,000 Cr Amaravati infrastructure works', date: 'Today, 09:15 AM', bureau: 'Amaravati' },
    { title: 'Union Cabinet approves expansion of National High-Speed Rail & Digital Public Infrastructure (DPI)', date: 'Yesterday, 06:40 PM', bureau: 'New Delhi' },
  ];

  return (
    <section className="w-full bg-white py-10 sm:py-12 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-3 border-b-2 border-amber-500">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-amber-500 to-amber-600 text-slate-950 rounded-xl shadow-xs">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 font-display">
                  India • Telangana • Andhra Pradesh Highlights
                </h2>
                <span className="bg-amber-100 text-amber-900 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-amber-300">
                  Regional Bureaus
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium">
                Deep ground reporting from Hyderabad, Amaravati, Visakhapatnam, Warangal, and New Delhi
              </p>
            </div>
          </div>

          {/* Region Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {(['All', 'Telangana', 'Andhra Pradesh', 'India'] as const).map((tab) => (
              <button
                key={tab}
                id={`region-tab-${tab.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => setActiveRegionTab(tab)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  activeRegionTab === tab
                    ? 'bg-[#0f2744] text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                }`}
              >
                {tab === 'All' ? 'All Highlights' : `${tab} Desk`}
              </button>
            ))}
          </div>
        </div>

        {/* Live Gazette / Government Docket Bar */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 mb-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-800 shrink-0">
            <FileText className="w-4 h-4 text-amber-600" />
            <span className="uppercase tracking-wider">Official State Gazettes & Policy Dockets:</span>
          </div>

          <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-2 w-full text-xs">
            {regionalGazettes.map((g, idx) => (
              <div key={idx} className="bg-white p-2 rounded-lg border border-slate-200 text-[11px] text-slate-700 flex items-center justify-between gap-2 shadow-2xs">
                <span className="truncate font-medium">{g.title}</span>
                <span className="text-[10px] font-bold text-blue-900 bg-blue-50 px-1.5 py-0.5 rounded shrink-0">{g.bureau}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 3-Column Regional Article Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedArticles.slice(0, 6).map((article, idx) => {
            const isSaved = savedArticleIds.includes(article.id);
            const safeImgSrc = getSafeArticleImageUrl(article, idx);
            return (
              <div
                key={article.id}
                className="bg-slate-50 hover:bg-white border border-slate-200 hover:border-amber-400 rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between group"
              >
                <div>
                  {/* Article Image */}
                  <div 
                    className="relative aspect-16/10 overflow-hidden cursor-pointer bg-slate-100"
                    onClick={() => onSelectArticle(article)}
                  >
                    <img
                      key={`regional-img-${article.id}-${safeImgSrc}`}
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
                    <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                      <span className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded shadow-xs text-white ${
                        article.category === 'Telangana' 
                          ? 'bg-amber-600' 
                          : article.category === 'Andhra Pradesh' 
                          ? 'bg-blue-600' 
                          : 'bg-emerald-700'
                      }`}>
                        {article.category}
                      </span>
                      {article.location && (
                        <span className="bg-slate-900/80 backdrop-blur-xs text-slate-200 text-[10px] font-medium px-2 py-0.5 rounded">
                          {article.location}
                        </span>
                      )}
                    </div>

                    <div className="absolute top-2.5 right-2.5 bg-white/95 backdrop-blur-xs text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-xs border border-emerald-200">
                      <ShieldCheck className="w-3 h-3 text-emerald-600" />
                      <span>{article.aiSummary.credibilityScore}%</span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-4 sm:p-5">
                    <div className="flex items-center justify-between text-xs text-slate-500 mb-2 font-medium">
                      <span className="text-slate-700 font-semibold">{article.author.name}</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-slate-400" />
                        {formatArticlePublishedDate(article.publishedAt, article.publishedTimestamp)}
                      </span>
                    </div>

                    <h3 
                      onClick={() => onSelectArticle(article)}
                      className="text-base font-bold text-slate-900 group-hover:text-blue-900 transition-colors line-clamp-2 leading-snug cursor-pointer mb-2 font-serif-headline"
                    >
                      {article.title}
                    </h3>

                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-3">
                      {article.summary}
                    </p>

                    {/* Regional Takeaway */}
                    <div className="bg-amber-50/70 border border-amber-200/80 rounded-lg p-2 text-[11px] text-amber-950 flex items-start gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                      <span className="line-clamp-1 font-medium">{article.aiSummary.keyPoints[0]}</span>
                    </div>
                  </div>
                </div>

                {/* Card Bottom Bar */}
                <div className="p-4 pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500 text-[11px]">
                    Bureau: <strong className="text-slate-700">{article.author.bureau.split(' ')[0]}</strong>
                  </span>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => onToggleSave(article.id)}
                      className={`p-1 rounded-md border transition-colors cursor-pointer ${
                        isSaved ? 'bg-amber-400 text-slate-950 border-amber-400' : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
                      }`}
                      title="Save"
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => onSelectArticle(article)}
                      className="bg-[#0f2744] hover:bg-blue-900 text-white font-bold px-3 py-1 rounded-md text-xs transition-colors cursor-pointer flex items-center gap-1"
                    >
                      <span>Read Story</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Footer Jump Buttons */}
        <div className="mt-8 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <span className="font-bold text-slate-800">Explore Bureau Pages:</span>
            <button 
              onClick={() => { onSelectCategory('Telangana'); onNavigateToNews(); }}
              className="text-amber-700 hover:underline font-semibold cursor-pointer"
            >
              Telangana News Desk →
            </button>
            <span>•</span>
            <button 
              onClick={() => { onSelectCategory('Andhra Pradesh'); onNavigateToNews(); }}
              className="text-blue-700 hover:underline font-semibold cursor-pointer"
            >
              Andhra Pradesh News Desk →
            </button>
            <span>•</span>
            <button 
              onClick={() => { onSelectCategory('India'); onNavigateToNews(); }}
              className="text-emerald-700 hover:underline font-semibold cursor-pointer"
            >
              India National Desk →
            </button>
          </div>

          <button
            onClick={onNavigateToNews}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 hover:text-amber-600 transition-colors cursor-pointer"
          >
            <span>View All 80+ Regional Reports</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </section>
  );
};
