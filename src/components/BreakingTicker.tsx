import React, { useState, useEffect } from 'react';
import { Radio, ChevronLeft, ChevronRight, Pause, Play, Volume2, Sparkles, Flame, ShieldAlert } from 'lucide-react';
import { BREAKING_NEWS_ITEMS } from '../data/newsData';
import { BreakingNewsItem } from '../types/news';
import { formatArticlePublishedDate } from '../utils/imageFallback';

interface BreakingTickerProps {
  items?: BreakingNewsItem[];
  onSelectArticleById: (id: string) => void;
  onOpenAudioBrief: () => void;
}

export const BreakingTicker: React.FC<BreakingTickerProps> = ({
  items = BREAKING_NEWS_ITEMS,
  onSelectArticleById,
  onOpenAudioBrief,
}) => {
  const activeItems = items && items.length > 0 ? items : BREAKING_NEWS_ITEMS;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  // Keep index within bounds if items change
  useEffect(() => {
    if (currentIndex >= activeItems.length) {
      setCurrentIndex(0);
    }
  }, [activeItems.length, currentIndex]);

  useEffect(() => {
    if (!isPlaying || activeItems.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % activeItems.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isPlaying, activeItems.length]);

  const currentItem = activeItems[currentIndex] || activeItems[0];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % activeItems.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + activeItems.length) % activeItems.length);
  };

  return (
    <div className="w-full bg-slate-900 border-b border-slate-800 text-white shadow-inner">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-3">
        
        {/* Left: Breaking News Label with Pulse */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="flex items-center gap-2 bg-rose-600 text-white text-xs font-black uppercase tracking-wider px-2.5 py-1 rounded shadow-xs">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-90"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
            </span>
            <span>BREAKING</span>
          </div>

          <span className="hidden md:inline-flex items-center gap-1 text-[11px] font-bold text-amber-400 bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
            <Sparkles className="w-3 h-3 text-amber-400" />
            AI Live Radar
          </span>
        </div>

        {/* Center: Live Ticker Content */}
        <div className="flex-1 min-w-[280px] flex items-center gap-2.5 overflow-hidden">
          <span className="text-[11px] font-bold uppercase bg-blue-950 text-blue-300 px-2 py-0.5 rounded border border-blue-800/80 shrink-0">
            {currentItem.category}
          </span>

          <button
            id={`ticker-item-${currentItem.id}`}
            onClick={() => onSelectArticleById(currentItem.linkId)}
            className="text-xs sm:text-sm font-medium text-slate-100 hover:text-amber-400 transition-colors text-left truncate cursor-pointer flex-1 group"
          >
            <span className="group-hover:underline underline-offset-2">{currentItem.text}</span>
            <span className="ml-2 text-[11px] text-slate-400 font-normal">({formatArticlePublishedDate(currentItem.timeAgo)})</span>
          </button>
        </div>

        {/* Right: Controls (Prev/Next/Pause + Audio Digest) */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="flex items-center bg-slate-800/90 rounded border border-slate-700 p-0.5">
            <button
              onClick={handlePrev}
              className="p-1 text-slate-300 hover:text-white hover:bg-slate-700 rounded transition-colors cursor-pointer"
              title="Previous breaking item"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-1 text-slate-300 hover:text-white hover:bg-slate-700 rounded transition-colors cursor-pointer"
              title={isPlaying ? 'Pause ticker' : 'Play ticker'}
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={handleNext}
              className="p-1 text-slate-300 hover:text-white hover:bg-slate-700 rounded transition-colors cursor-pointer"
              title="Next breaking item"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            id="ticker-audio-bulletin-btn"
            onClick={onOpenAudioBrief}
            className="flex items-center gap-1.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs px-3 py-1 rounded shadow-xs transition-all cursor-pointer"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Play AI Bulletin</span>
          </button>
        </div>

      </div>
    </div>
  );
};
