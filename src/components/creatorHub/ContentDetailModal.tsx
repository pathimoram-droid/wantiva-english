import React from 'react';
import { 
  X, 
  Eye, 
  Flame, 
  Share2, 
  ExternalLink, 
  Calendar, 
  Clock, 
  Tag, 
  ShieldCheck, 
  Sparkles,
  FileText,
  ThumbsUp,
  MessageSquare,
  Bookmark
} from 'lucide-react';
import { CreatorItem } from '../../types/creatorHub';

interface ContentDetailModalProps {
  item: CreatorItem | null;
  onClose: () => void;
  onEdit: (item: CreatorItem) => void;
}

export const ContentDetailModal: React.FC<ContentDetailModalProps> = ({
  item,
  onClose,
  onEdit
}) => {
  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 animate-in fade-in duration-200">
      <div className="bg-[#0b1424] border border-blue-900/50 w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col text-slate-200 max-h-[90vh]">
        
        {/* Header with image */}
        <div className="relative aspect-video w-full bg-slate-950">
          <img
            src={item.thumbnailUrl}
            alt={item.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b1424] via-[#0b1424]/40 to-transparent" />

          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-slate-950/80 hover:bg-slate-800 text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-5 right-5 space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-400 text-slate-950 uppercase tracking-wider">
                {item.category}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-950 text-blue-300 border border-blue-800/60">
                {item.type}
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white font-display leading-snug">
              {item.title}
            </h3>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-4 flex-1">
          
          {/* Performance strip */}
          <div className="grid grid-cols-4 gap-2 text-center text-xs">
            <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="text-[10px] text-slate-400 block mb-0.5">Views</span>
              <span className="font-bold text-white text-sm">{item.viewsFormatted}</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="text-[10px] text-slate-400 block mb-0.5">Engagement</span>
              <span className="font-bold text-amber-300 text-sm">{item.engagementRate}</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="text-[10px] text-slate-400 block mb-0.5">Likes</span>
              <span className="font-bold text-emerald-400 text-sm">{item.likes.toLocaleString()}</span>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="text-[10px] text-slate-400 block mb-0.5">Estimated Rev</span>
              <span className="font-bold text-amber-400 text-sm">{item.estimatedEarnings}</span>
            </div>
          </div>

          {/* Synopsis */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Synopsis & Executive Summary
            </h4>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-slate-950/40 p-3.5 rounded-xl border border-slate-800/80">
              {item.summary}
            </p>
          </div>

          {/* Tags */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <Tag className="w-3.5 h-3.5 text-slate-500" />
            {item.tags.map((t, idx) => (
              <span key={idx} className="px-2 py-0.5 rounded-md bg-slate-900 border border-slate-800 text-[11px] text-slate-300">
                #{t}
              </span>
            ))}
          </div>

          {/* Verification Badge */}
          <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-950/30 border border-emerald-900/40 text-xs text-emerald-300">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Passed Press Council & Fact-Checking Multi-Source Verification Wire</span>
          </div>

        </div>

        {/* Footer */}
        <div className="bg-[#08101e] px-6 py-3.5 border-t border-slate-800 flex items-center justify-between">
          <div className="text-[11px] text-slate-400 flex items-center gap-2">
            <Calendar className="w-3.5 h-3.5" />
            <span>{item.publishedDate}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                onClose();
                onEdit(item);
              }}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs cursor-pointer"
            >
              Edit Story
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
