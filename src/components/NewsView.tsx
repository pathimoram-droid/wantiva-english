import React, { useState, useMemo, useEffect } from 'react';
import { 
  Search, 
  Filter, 
  Grid, 
  List, 
  Clock, 
  Eye, 
  Bookmark, 
  ShieldCheck, 
  Sparkles, 
  ArrowRight,
  TrendingUp,
  MapPin,
  CheckCircle2,
  ChevronDown,
  Loader2
} from 'lucide-react';
import { NewsArticle, CategoryType } from '../types/news';
import { CATEGORIES_LIST } from '../data/newsData';
import { getLiveArticles } from '../services/newsDataService';
import { getSafeArticleImageUrl, getCategoryFallbackImage, formatArticlePublishedDate } from '../utils/imageFallback';

interface NewsViewProps {
  articles: NewsArticle[];
  selectedCategory: CategoryType;
  onSelectCategory: (category: CategoryType) => void;
  onSelectArticle: (article: NewsArticle) => void;
  savedArticleIds: string[];
  onToggleSave: (id: string) => void;
}

export const NewsView: React.FC<NewsViewProps> = ({
  articles,
  selectedCategory,
  onSelectCategory,
  onSelectArticle,
  savedArticleIds,
  onToggleSave,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'latest' | 'views' | 'credibility' | 'trending'>('latest');
  const [layoutMode, setLayoutMode] = useState<'grid' | 'list'>('grid');
  const [categoryArticles, setCategoryArticles] = useState<NewsArticle[]>([]);
  const [isLoadingCategory, setIsLoadingCategory] = useState(true);

  // Fetch real category-specific news from backend /api/news whenever category changes
  useEffect(() => {
    let isMounted = true;

    async function loadCategoryNews() {
      // Clear previous category articles and images immediately upon switching
      setCategoryArticles([]);
      setIsLoadingCategory(true);

      try {
        const res = await getLiveArticles({
          category: selectedCategory,
          limit: 12,
          forceRefresh: true
        });

        if (isMounted) {
          if (res.articles && res.articles.length > 0) {
            setCategoryArticles(res.articles);
          } else {
            // Fall back to client filtering on base articles if API returned empty
            const fallbackFiltered = articles.filter(
              (a) => selectedCategory === 'All' || a.category === selectedCategory || a.secondaryCategory === selectedCategory
            );
            setCategoryArticles(fallbackFiltered);
          }
        }
      } catch (err: any) {
        console.warn('[NewsView] Error loading category news:', err);
        if (isMounted) {
          const fallbackFiltered = articles.filter(
            (a) => selectedCategory === 'All' || a.category === selectedCategory || a.secondaryCategory === selectedCategory
          );
          setCategoryArticles(fallbackFiltered);
        }
      } finally {
        if (isMounted) {
          setIsLoadingCategory(false);
        }
      }
    }

    loadCategoryNews();

    return () => {
      isMounted = false;
    };
  }, [selectedCategory, articles]);

  const filteredArticles = useMemo(() => {
    return categoryArticles
      .filter((article) => {
        // Search query filter
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          return (
            article.title.toLowerCase().includes(q) ||
            article.summary.toLowerCase().includes(q) ||
            article.tags?.some((t) => t.toLowerCase().includes(q)) ||
            article.author?.name?.toLowerCase().includes(q) ||
            (article.location && article.location.toLowerCase().includes(q))
          );
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'views') return (b.views || 0) - (a.views || 0);
        if (sortBy === 'credibility') return (b.aiSummary?.credibilityScore || 95) - (a.aiSummary?.credibilityScore || 95);
        if (sortBy === 'trending') return (b.trendingRank || 99) - (a.trendingRank || 99);
        return (b.publishedTimestamp || 0) - (a.publishedTimestamp || 0);
      });
  }, [categoryArticles, searchQuery, sortBy]);

  return (
    <div className="w-full bg-slate-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="bg-[#0f2744] text-white rounded-2xl p-6 sm:p-8 mb-8 shadow-md border border-blue-900">
          <div className="max-w-3xl">
            <span className="bg-amber-400 text-slate-950 text-xs font-black uppercase tracking-wider px-3 py-1 rounded-md inline-block mb-3">
              WANTIVA Newsroom Feed
            </span>
            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-white font-display mb-2">
              Explore Verified News Across 16 Categories
            </h1>
            <p className="text-slate-300 text-sm sm:text-base">
              Comprehensive ground reporting covering Telangana, Andhra Pradesh, National India, AI & Technology, Global Affairs, Business, and Science.
            </p>
          </div>
        </div>

        {/* Filter & Control Bar */}
        <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs mb-8 space-y-4">
          
          {/* Search + Sort + Layout Controls */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative w-full md:w-96">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search headlines, keywords, authors..."
                className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-10 pr-4 py-2 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-blue-900"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Sort Dropdown + View Toggle */}
            <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-500">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-slate-50 border border-slate-200 text-xs font-bold text-slate-800 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-900 cursor-pointer"
                >
                  <option value="latest">Most Recent</option>
                  <option value="views">Most Read</option>
                  <option value="credibility">Highest AI Score</option>
                  <option value="trending">Trending Rank</option>
                </select>
              </div>

              {/* Grid / List Switcher */}
              <div className="flex items-center bg-slate-100 p-1 rounded-lg border border-slate-200">
                <button
                  onClick={() => setLayoutMode('grid')}
                  className={`p-1.5 rounded cursor-pointer ${layoutMode === 'grid' ? 'bg-white shadow-xs text-slate-900' : 'text-slate-500 hover:text-slate-900'}`}
                  title="Grid view"
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setLayoutMode('list')}
                  className={`p-1.5 rounded cursor-pointer ${layoutMode === 'list' ? 'bg-white shadow-xs text-slate-900' : 'text-slate-500 hover:text-slate-900'}`}
                  title="List view"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>

          {/* Category Tabs Scroll */}
          <div className="pt-3 border-t border-slate-100 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {CATEGORIES_LIST.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => onSelectCategory(cat as CategoryType)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#0f2744] text-white shadow-xs'
                      : 'bg-slate-50 text-slate-700 hover:bg-slate-100 hover:text-slate-900 border border-slate-200'
                  }`}
                >
                  {cat === 'AI' ? '✨ AI' : cat}
                </button>
              );
            })}
          </div>

        </div>

        {/* Results Count & Current Filter */}
        <div className="flex items-center justify-between mb-6 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span>
              Showing <strong className="text-slate-800">{isLoadingCategory ? '...' : filteredArticles.length}</strong> stories in <strong className="text-blue-900">{selectedCategory}</strong>
            </span>
            {isLoadingCategory && (
              <span className="flex items-center gap-1 text-blue-700 bg-blue-50 px-2 py-0.5 rounded text-[11px] font-medium animate-pulse">
                <Loader2 className="w-3 h-3 animate-spin text-blue-600" />
                Loading {selectedCategory} news...
              </span>
            )}
          </div>
          {searchQuery && (
            <span>Filtered by: "{searchQuery}"</span>
          )}
        </div>

        {/* Article Cards Grid / List Display */}
        {isLoadingCategory ? (
          <div className={layoutMode === 'grid' ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"}>
            {Array.from({ length: 6 }).map((_, idx) => (
              layoutMode === 'grid' ? (
                <div key={`skel-grid-${idx}`} className="bg-white rounded-xl border border-slate-200 overflow-hidden animate-pulse flex flex-col justify-between">
                  <div className="aspect-16/10 bg-slate-200 w-full" />
                  <div className="p-4 space-y-3">
                    <div className="flex justify-between items-center">
                      <div className="h-3 w-20 bg-slate-200 rounded" />
                      <div className="h-3 w-14 bg-slate-200 rounded" />
                    </div>
                    <div className="h-4 bg-slate-200 rounded w-5/6" />
                    <div className="h-4 bg-slate-200 rounded w-4/6" />
                    <div className="space-y-1.5 pt-1">
                      <div className="h-3 bg-slate-100 rounded w-full" />
                      <div className="h-3 bg-slate-100 rounded w-3/4" />
                    </div>
                    <div className="pt-3 border-t border-slate-100 flex justify-between items-center">
                      <div className="h-3 w-16 bg-slate-200 rounded" />
                      <div className="h-6 w-14 bg-slate-200 rounded" />
                    </div>
                  </div>
                </div>
              ) : (
                <div key={`skel-list-${idx}`} className="bg-white rounded-xl border border-slate-200 p-4 animate-pulse flex flex-col sm:flex-row gap-4 justify-between items-start">
                  <div className="flex-1 space-y-3 w-full">
                    <div className="h-3 w-24 bg-slate-200 rounded" />
                    <div className="h-5 bg-slate-200 rounded w-4/5" />
                    <div className="h-3 bg-slate-100 rounded w-full" />
                    <div className="h-3 bg-slate-100 rounded w-2/3" />
                  </div>
                  <div className="w-full sm:w-44 h-28 bg-slate-200 rounded-lg shrink-0" />
                </div>
              )
            ))}
          </div>
        ) : filteredArticles.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 space-y-3">
            <Search className="w-8 h-8 text-slate-400 mx-auto" />
            <h3 className="text-lg font-bold text-slate-800">No stories found</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              We couldn't find any articles matching your search query or category filter. Try clearing your filters.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                onSelectCategory('All');
              }}
              className="bg-blue-900 text-white text-xs font-bold px-4 py-2 rounded-lg"
            >
              Reset Filters
            </button>
          </div>
        ) : layoutMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article, idx) => {
              const isSaved = savedArticleIds.includes(article.id);
              const safeImgSrc = getSafeArticleImageUrl(article, idx);
              return (
                <div
                  key={article.id}
                  className="bg-white rounded-xl border border-slate-200 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between overflow-hidden group"
                >
                  <div 
                    className="relative aspect-16/10 overflow-hidden cursor-pointer bg-slate-100"
                    onClick={() => onSelectArticle(article)}
                  >
                    <img
                      key={`card-img-${article.id}-${safeImgSrc}`}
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
                    <span className="absolute top-2.5 left-2.5 bg-[#0f2744] text-white text-[10px] font-bold uppercase px-2.5 py-0.5 rounded shadow-xs">
                      {article.category}
                    </span>
                    <div className="absolute top-2.5 right-2.5 bg-white/90 backdrop-blur-xs text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 border border-emerald-200">
                      <ShieldCheck className="w-3 h-3 text-emerald-600" />
                      <span>{article.aiSummary.credibilityScore}%</span>
                    </div>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1.5">
                        <span className="font-semibold text-slate-700">{article.author.name}</span>
                        <span>{formatArticlePublishedDate(article.publishedAt, article.publishedTimestamp)}</span>
                      </div>

                      <h3 
                        onClick={() => onSelectArticle(article)}
                        className="text-base font-bold text-slate-900 group-hover:text-blue-900 transition-colors line-clamp-2 leading-snug cursor-pointer mb-2 font-serif-headline"
                      >
                        {article.title}
                      </h3>

                      <p className="text-xs text-slate-600 line-clamp-2 mb-3">
                        {article.summary}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        <Eye className="w-3.5 h-3.5" />
                        {article.views.toLocaleString()}
                      </span>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => onToggleSave(article.id)}
                          className={`p-1.5 rounded border cursor-pointer ${
                            isSaved ? 'bg-amber-400 text-slate-950 border-amber-400' : 'bg-slate-50 text-slate-600 border-slate-200'
                          }`}
                        >
                          <Bookmark className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => onSelectArticle(article)}
                          className="bg-slate-900 hover:bg-blue-900 text-white font-bold px-3 py-1.5 rounded text-xs transition-colors cursor-pointer"
                        >
                          Read
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* List Mode */
          <div className="space-y-4">
            {filteredArticles.map((article, idx) => {
              const isSaved = savedArticleIds.includes(article.id);
              const safeImgSrc = getSafeArticleImageUrl(article, idx);
              return (
                <div
                  key={article.id}
                  className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs hover:shadow-md transition-all flex flex-col sm:flex-row gap-4 justify-between items-start group"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-1.5">
                      <span className="bg-blue-50 text-blue-900 font-bold px-2 py-0.5 rounded text-[10px] uppercase">
                        {article.category}
                      </span>
                      <span>•</span>
                      <span className="font-semibold text-slate-700">{article.author.name}</span>
                      <span>•</span>
                      <span>{formatArticlePublishedDate(article.publishedAt, article.publishedTimestamp)}</span>
                    </div>

                    <h3
                      onClick={() => onSelectArticle(article)}
                      className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-blue-900 transition-colors cursor-pointer mb-2 font-serif-headline"
                    >
                      {article.title}
                    </h3>

                    <p className="text-xs text-slate-600 line-clamp-2 mb-3">
                      {article.summary}
                    </p>

                    <div className="flex items-center gap-4 text-xs text-slate-500">
                      <span className="text-emerald-700 font-bold flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                        {article.aiSummary.credibilityScore}% Verified
                      </span>
                      <span>{article.readTimeMinutes} min read</span>
                      <span>{article.views.toLocaleString()} reads</span>
                    </div>
                  </div>

                  <div className="w-full sm:w-44 h-28 rounded-lg overflow-hidden shrink-0 relative bg-slate-100">
                    <img
                      key={`list-img-${article.id}-${safeImgSrc}`}
                      src={safeImgSrc}
                      alt={article.title}
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        const fallback = getCategoryFallbackImage(article.category, idx);
                        if (target.src !== fallback) {
                          target.src = fallback;
                        }
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                    <div className="absolute bottom-2 right-2 flex items-center gap-1">
                      <button
                        onClick={() => onToggleSave(article.id)}
                        className={`p-1.5 rounded-md shadow-xs transition-colors cursor-pointer ${
                          isSaved ? 'bg-amber-400 text-slate-950' : 'bg-slate-900/80 text-white hover:bg-slate-900'
                        }`}
                      >
                        <Bookmark className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onSelectArticle(article)}
                        className="bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs px-2.5 py-1.5 rounded-md shadow-xs cursor-pointer"
                      >
                        Read
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>
    </div>
  );
};
