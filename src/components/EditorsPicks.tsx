import React from 'react';
import { Award, Bookmark, ArrowRight, ShieldCheck, Clock, CheckCircle2, Sparkles, BookOpen } from 'lucide-react';
import { NewsArticle } from '../types/news';
import { getSafeArticleImageUrl, getCategoryFallbackImage } from '../utils/imageFallback';

interface EditorsPicksProps {
  articles: NewsArticle[];
  onSelectArticle: (article: NewsArticle) => void;
  savedArticleIds: string[];
  onToggleSave: (id: string) => void;
}

export const EditorsPicks: React.FC<EditorsPicksProps> = ({
  articles,
  onSelectArticle,
  savedArticleIds,
  onToggleSave,
}) => {
  const editorsArticles = articles.filter((a) => a.isEditorsPick || a.aiSummary.readingDifficulty === 'Deep Dive').slice(0, 4);

  return (
    <section className="w-full bg-white py-10 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex items-center justify-between mb-6 pb-2 border-b border-slate-200">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 bg-blue-900 text-amber-400 rounded-md">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 font-display">
                Editor's Picks & Longform Deep Dives
              </h2>
              <p className="text-xs text-slate-500 font-medium">
                Curated analytical essays, investigative series, and policy critiques
              </p>
            </div>
          </div>

          <span className="hidden sm:inline-flex items-center gap-1 text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            Editorial Board Approved
          </span>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {editorsArticles.map((article, idx) => {
            const isSaved = savedArticleIds.includes(article.id);
            const safeImgSrc = getSafeArticleImageUrl(article, idx);
            return (
              <div
                key={article.id}
                className="bg-slate-50 hover:bg-white border border-slate-200 hover:border-slate-300 rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between group"
              >
                <div>
                  {/* Image */}
                  <div 
                    className="relative aspect-16/10 overflow-hidden cursor-pointer bg-slate-100"
                    onClick={() => onSelectArticle(article)}
                  >
                    <img
                      key={`edit-img-${article.id}-${safeImgSrc}`}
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
                    <span className="absolute top-2.5 left-2.5 bg-[#0f2744] text-amber-400 text-[10px] font-black uppercase px-2 py-0.5 rounded shadow-xs">
                      Deep Dive
                    </span>
                  </div>

                  {/* Body */}
                  <div className="p-4">
                    <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1.5">
                      <span className="font-semibold text-slate-700">{article.author.name}</span>
                      <span>{article.readTimeMinutes} min read</span>
                    </div>

                    <h3 
                      onClick={() => onSelectArticle(article)}
                      className="text-sm font-bold text-slate-900 group-hover:text-blue-900 transition-colors line-clamp-2 leading-snug cursor-pointer mb-2 font-serif-headline"
                    >
                      {article.title}
                    </h3>

                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {article.summary}
                    </p>
                  </div>
                </div>

                {/* Footer */}
                <div className="p-4 pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-[11px] text-emerald-700 font-bold flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    {article.aiSummary.credibilityScore}% Verified
                  </span>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => onToggleSave(article.id)}
                      className={`p-1 rounded border transition-colors cursor-pointer ${
                        isSaved ? 'bg-amber-400 text-slate-950 border-amber-400' : 'bg-white text-slate-500 border-slate-200'
                      }`}
                      title="Save"
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onSelectArticle(article)}
                      className="text-blue-900 hover:text-amber-600 font-bold text-xs flex items-center gap-0.5 cursor-pointer"
                    >
                      <span>Read</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
