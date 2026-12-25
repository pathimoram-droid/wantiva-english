import React, { useState } from 'react';
import { 
  X, 
  Bookmark, 
  Share2, 
  Volume2, 
  Sparkles, 
  ShieldCheck, 
  Clock, 
  Eye, 
  CheckCircle2, 
  MapPin, 
  Type, 
  CornerDownRight,
  ThumbsUp,
  MessageSquare,
  Copy,
  Check
} from 'lucide-react';
import { NewsArticle } from '../types/news';
import { getSafeArticleImageUrl, getCategoryFallbackImage, formatArticlePublishedDate } from '../utils/imageFallback';

interface ArticleModalProps {
  article: NewsArticle | null;
  onClose: () => void;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onSelectRelatedArticle: (article: NewsArticle) => void;
  allArticles: NewsArticle[];
}

export const ArticleModal: React.FC<ArticleModalProps> = ({
  article,
  onClose,
  isSaved,
  onToggleSave,
  onSelectRelatedArticle,
  allArticles,
}) => {
  if (!article) return null;

  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'xlarge'>('normal');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [likesCount, setLikesCount] = useState(142);
  const [hasLiked, setHasLiked] = useState(false);

  const relatedStories = allArticles
    .filter((a) => a.id !== article.id && (a.category === article.category || a.secondaryCategory === article.secondaryCategory))
    .slice(0, 3);

  const handleShare = () => {
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleLike = () => {
    if (!hasLiked) {
      setLikesCount((prev) => prev + 1);
      setHasLiked(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex justify-center p-2 sm:p-4 md:p-6 animate-in fade-in duration-200">
      
      {/* Modal Container */}
      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden border border-slate-200 my-auto flex flex-col max-h-[92vh]">
        
        {/* Modal Top Control Bar */}
        <div className="bg-slate-900 text-white px-4 sm:px-6 py-3 flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-2">
            <span className="bg-amber-400 text-slate-950 text-[10px] font-black uppercase px-2 py-0.5 rounded">
              {article.category}
            </span>
            <span className="text-xs text-slate-300 hidden sm:inline">• WANTIVA Verified Dispatch</span>
          </div>

          <div className="flex items-center gap-2">
            {/* Font Size Controls */}
            <div className="flex items-center bg-slate-800 rounded p-0.5 border border-slate-700 text-xs text-slate-300">
              <button
                onClick={() => setFontSize('normal')}
                className={`px-2 py-0.5 rounded font-bold cursor-pointer ${fontSize === 'normal' ? 'bg-amber-400 text-slate-950' : 'hover:text-white'}`}
                title="Normal text size"
              >
                A
              </button>
              <button
                onClick={() => setFontSize('large')}
                className={`px-2 py-0.5 rounded font-bold text-sm cursor-pointer ${fontSize === 'large' ? 'bg-amber-400 text-slate-950' : 'hover:text-white'}`}
                title="Large text size"
              >
                A+
              </button>
            </div>

            {/* Bookmark */}
            <button
              onClick={() => onToggleSave(article.id)}
              className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                isSaved ? 'bg-amber-400 text-slate-950 border-amber-400' : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
              }`}
              title="Save story"
            >
              <Bookmark className="w-4 h-4" />
            </button>

            {/* Share */}
            <button
              onClick={handleShare}
              className="p-1.5 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700 transition-colors cursor-pointer flex items-center gap-1 text-xs"
              title="Copy share link"
            >
              {copiedLink ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
            </button>

            {/* Close */}
            <button
              id="article-modal-close-btn"
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-600 text-slate-300 hover:text-white transition-colors cursor-pointer ml-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Reader Content */}
        <div className="overflow-y-auto p-4 sm:p-8 space-y-6">
          
          {/* Article Header */}
          <div>
            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight mb-4 font-serif-headline">
              {article.title}
            </h1>

            {/* Sub-summary */}
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal mb-4">
              {article.summary}
            </p>

            {/* Author and Metadata Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 py-3 border-y border-slate-200 text-xs text-slate-600">
              <div className="flex items-center gap-3">
                <img
                  src={article.author.avatar}
                  alt={article.author.name}
                  className="w-10 h-10 rounded-full object-cover border border-slate-300"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <div className="flex items-center gap-1.5 font-bold text-slate-900">
                    <span>{article.author.name}</span>
                    {article.author.verified && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                    )}
                  </div>
                  <span className="text-slate-500">{article.author.role} • {article.author.bureau || 'National Desk'}</span>
                </div>
              </div>

              <div className="flex items-center gap-3 text-slate-500">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {formatArticlePublishedDate(article.publishedAt, article.publishedTimestamp)}
                </span>
                <span>•</span>
                <span>{article.readTimeMinutes} min read</span>
                <span>•</span>
                <span className="flex items-center gap-1 text-emerald-700 font-bold">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  {article.aiSummary.credibilityScore}% Verified
                </span>
              </div>
            </div>
          </div>

          {/* AI Quick Briefing Card */}
          <div className="bg-slate-900 text-white rounded-2xl p-5 border border-slate-800 shadow-md">
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                  WANTIVA AI Studio • Executive Takeaways
                </span>
              </div>
              <span className="text-[11px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded border border-slate-700">
                Sentiment: {article.aiSummary.sentiment}
              </span>
            </div>

            <ul className="space-y-2 text-xs sm:text-sm text-slate-200">
              {article.aiSummary.keyPoints.map((point, index) => (
                <li key={index} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            {/* Audio Speech Player Simulation */}
            <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between flex-wrap gap-2">
              <button
                onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                className="flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold px-3.5 py-1.5 rounded-lg text-xs transition-colors cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                <span>{isPlayingAudio ? 'Pause AI Narration' : 'Listen with AI Voice (English/Telugu)'}</span>
              </button>
              <span className="text-[11px] text-slate-400">
                Neural Voice Model: Indic-Voice v2.4 (3 min 12 sec)
              </span>
            </div>
          </div>

          {/* Hero Image in Article */}
          <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
            <img
              key={`modal-img-${article.id}-${article.imageUrl}`}
              src={getSafeArticleImageUrl(article)}
              alt={article.title}
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                const fallback = getCategoryFallbackImage(article.category);
                if (target.src !== fallback) {
                  target.src = fallback;
                }
              }}
              className="w-full max-h-[420px] object-cover"
              referrerPolicy="no-referrer"
            />
            {article.imageCaption && (
              <p className="p-2.5 bg-slate-100 text-slate-500 text-xs text-center italic border-t border-slate-200">
                {article.imageCaption}
              </p>
            )}
          </div>

          {/* Article Full Paragraphs */}
          <div className={`space-y-4 text-slate-800 font-serif leading-relaxed ${
            fontSize === 'normal' ? 'text-base sm:text-lg' : fontSize === 'large' ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl'
          }`}>
            {article.content.map((paragraph, idx) => (
              <p key={idx} className="leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Tags */}
          <div className="pt-4 border-t border-slate-200">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
              Related Topics & Tags:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold px-3 py-1 rounded-full cursor-pointer transition-colors"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Source Verification & Attribution */}
          {article.sourceName && (
            <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200 text-xs text-slate-600 flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  Source: <strong className="text-slate-800">{article.sourceName}</strong> • Verified by WANTIVA AI Engine
                </span>
              </div>
              {article.sourceUrl && (
                <a
                  href={article.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 font-semibold hover:underline flex items-center gap-1"
                >
                  <span>View Original Dispatch</span>
                  <CornerDownRight className="w-3 h-3 rotate-[-45deg]" />
                </a>
              )}
            </div>
          )}

          {/* Reader Feedback & Engagement */}
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={handleLike}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                  hasLiked ? 'bg-amber-400 text-slate-950 border-amber-400' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <ThumbsUp className="w-3.5 h-3.5" />
                <span>Helpful ({likesCount})</span>
              </button>

              <button
                onClick={handleShare}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-white text-slate-700 border border-slate-200 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>{copiedLink ? 'Link Copied!' : 'Share'}</span>
              </button>
            </div>

            <span className="text-xs text-slate-500 font-medium">
              Published on WANTIVA.IN
            </span>
          </div>

          {/* Related Stories */}
          {relatedStories.length > 0 && (
            <div className="pt-6 border-t border-slate-200">
              <h3 className="text-base font-bold text-slate-900 mb-4 font-display">
                Related Investigative Stories
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {relatedStories.map((rel) => (
                  <div
                    key={rel.id}
                    onClick={() => onSelectRelatedArticle(rel)}
                    className="bg-slate-50 hover:bg-slate-100 p-3 rounded-xl border border-slate-200 cursor-pointer transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <span className="text-[10px] font-bold text-blue-800 uppercase block mb-1">
                        {rel.category}
                      </span>
                      <h4 className="text-xs font-bold text-slate-900 group-hover:text-blue-900 line-clamp-2">
                        {rel.title}
                      </h4>
                    </div>
                    <span className="text-[11px] text-slate-500 mt-2 block">{formatArticlePublishedDate(rel.publishedAt, rel.publishedTimestamp)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
