import React from 'react';
import { X, Bookmark, Trash2, ArrowRight, Clock, ShieldCheck, BookOpen } from 'lucide-react';
import { NewsArticle } from '../types/news';
import { getSafeArticleImageUrl, getCategoryFallbackImage } from '../utils/imageFallback';

interface BookmarksDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedArticles: NewsArticle[];
  onRemoveSave: (id: string) => void;
  onSelectArticle: (article: NewsArticle) => void;
}

export const BookmarksDrawer: React.FC<BookmarksDrawerProps> = ({
  isOpen,
  onClose,
  savedArticles,
  onRemoveSave,
  onSelectArticle,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-950/60 backdrop-blur-xs flex justify-end animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-300">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between bg-slate-900 text-white">
          <div className="flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-amber-400" />
            <h3 className="font-bold text-base font-display">Saved Reading List</h3>
            <span className="bg-amber-400 text-slate-950 text-xs font-bold px-2 py-0.5 rounded-full">
              {savedArticles.length}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {savedArticles.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <BookOpen className="w-12 h-12 text-slate-300 mx-auto" />
              <p className="text-sm font-bold text-slate-700">Your reading list is empty</p>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Click the bookmark icon on any article card to save stories for offline reading.
              </p>
            </div>
          ) : (
            savedArticles.map((article) => (
              <div
                key={article.id}
                className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex gap-3 group relative hover:border-slate-300 transition-all"
              >
                <div 
                  className="w-20 h-20 rounded-lg overflow-hidden shrink-0 cursor-pointer bg-slate-100"
                  onClick={() => {
                    onSelectArticle(article);
                    onClose();
                  }}
                >
                  <img
                    key={`bm-img-${article.id}-${article.imageUrl}`}
                    src={getSafeArticleImageUrl(article)}
                    alt={article.title}
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      const fallback = getCategoryFallbackImage(article.category);
                      if (target.src !== fallback) {
                        target.src = fallback;
                      }
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="flex-1 flex flex-col justify-between min-w-0">
                  <div>
                    <span className="text-[10px] font-bold text-blue-800 uppercase block">
                      {article.category}
                    </span>
                    <h4
                      onClick={() => {
                        onSelectArticle(article);
                        onClose();
                      }}
                      className="text-xs font-bold text-slate-900 group-hover:text-blue-900 line-clamp-2 cursor-pointer leading-snug"
                    >
                      {article.title}
                    </h4>
                  </div>

                  <div className="flex items-center justify-between pt-1 text-[11px] text-slate-500">
                    <span>{article.readTimeMinutes} min read</span>
                    <button
                      onClick={() => onRemoveSave(article.id)}
                      className="text-slate-400 hover:text-rose-600 p-1 transition-colors cursor-pointer"
                      title="Remove bookmark"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Bottom */}
        <div className="p-4 border-t border-slate-200 bg-slate-50 text-xs text-slate-500 flex items-center justify-between">
          <span>Synced locally</span>
          <button
            onClick={onClose}
            className="text-blue-900 font-bold hover:underline cursor-pointer"
          >
            Close Drawer
          </button>
        </div>

      </div>
    </div>
  );
};
