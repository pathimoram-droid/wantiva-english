import React, { useState } from 'react';
import { 
  FileEdit, 
  Clock, 
  Plus, 
  ArrowLeft, 
  Eye, 
  Edit3, 
  Trash2, 
  Send, 
  CheckCircle2, 
  AlertCircle,
  FileText,
  Video,
  Mic,
  Sparkles
} from 'lucide-react';
import { CreatorItem, CreatorHubTab, ContentType } from '../../../types/creatorHub';

interface DraftsWorkspaceProps {
  items: CreatorItem[];
  onSelectTab: (tab: CreatorHubTab) => void;
  onViewItem: (item: CreatorItem) => void;
  onEditItem: (item: CreatorItem) => void;
  onDeleteItem: (id: string) => void;
  onUpdateItemStatus: (id: string, newStatus: 'Published' | 'Under Review' | 'Draft') => void;
}

export const DraftsWorkspace: React.FC<DraftsWorkspaceProps> = ({
  items,
  onSelectTab,
  onViewItem,
  onEditItem,
  onDeleteItem,
  onUpdateItemStatus
}) => {
  const [filter, setFilter] = useState<'All' | 'Draft' | 'Under Review'>('All');
  const [feedback, setFeedback] = useState<string | null>(null);

  const draftItems = items.filter(i => {
    if (filter === 'All') return i.status === 'Draft' || i.status === 'Under Review' || i.status === 'Scheduled';
    return i.status === filter;
  });

  const handlePublishDraft = (item: CreatorItem) => {
    onUpdateItemStatus(item.id, 'Published');
    setFeedback(`"${item.title}" is now published live!`);
    setTimeout(() => setFeedback(null), 3000);
  };

  const handleSubmitReview = (item: CreatorItem) => {
    onUpdateItemStatus(item.id, 'Under Review');
    setFeedback(`"${item.title}" submitted to WANTIVA editorial desk.`);
    setTimeout(() => setFeedback(null), 3000);
  };

  const getTypeIcon = (type: ContentType) => {
    switch (type) {
      case 'AI Video': return Video;
      case 'AI Audio Brief': return Mic;
      case 'Infographic': return Sparkles;
      default: return FileText;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Top Breadcrumbs */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800/80">
        <div className="flex items-center gap-2 text-xs">
          <button
            onClick={() => onSelectTab('dashboard')}
            className="text-slate-400 hover:text-amber-400 flex items-center gap-1.5 transition-colors cursor-pointer font-medium"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Dashboard</span>
          </button>
          <span className="text-slate-600">/</span>
          <span className="text-amber-300 font-bold">Drafts & Review Pipeline</span>
        </div>

        <button
          onClick={() => onSelectTab('create')}
          className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-xs shadow-xs transition-all cursor-pointer flex items-center gap-1.5"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>New Draft</span>
        </button>
      </div>

      {/* Header & Subtitle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
            <FileEdit className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-white font-display tracking-tight">
              Drafts & Editorial Pipeline
            </h2>
            <p className="text-xs text-slate-400">
              Work-in-progress manuscripts, investigations, and scheduled releases awaiting publication.
            </p>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setFilter('All')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              filter === 'All'
                ? 'bg-amber-500 text-slate-950 font-bold'
                : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
            }`}
          >
            All Pipeline ({items.filter(i => i.status === 'Draft' || i.status === 'Under Review').length})
          </button>

          <button
            onClick={() => setFilter('Draft')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              filter === 'Draft'
                ? 'bg-amber-500 text-slate-950 font-bold'
                : 'bg-slate-900 text-slate-400 hover:text-amber-400 border border-slate-800'
            }`}
          >
            Drafts ({items.filter(i => i.status === 'Draft').length})
          </button>

          <button
            onClick={() => setFilter('Under Review')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
              filter === 'Under Review'
                ? 'bg-purple-600 text-white font-bold'
                : 'bg-slate-900 text-slate-400 hover:text-purple-400 border border-slate-800'
            }`}
          >
            Under Review ({items.filter(i => i.status === 'Under Review').length})
          </button>
        </div>
      </div>

      {/* Feedback Toast */}
      {feedback && (
        <div className="p-3.5 rounded-2xl bg-emerald-500/20 border border-emerald-500/50 text-emerald-200 text-xs font-semibold flex items-center gap-2.5">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      {/* Drafts List or Empty State */}
      {draftItems.length === 0 ? (
        <div className="rounded-3xl bg-slate-900/60 border border-slate-800 p-12 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-slate-700 text-amber-400 flex items-center justify-center mx-auto">
            <Clock className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-bold text-white">No drafts found</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              {filter !== 'All' 
                ? `No stories currently marked as "${filter}".` 
                : 'You have no active drafts in progress. All your manuscripts are either published or cleared.'}
            </p>
          </div>
          <button
            onClick={() => onSelectTab('create')}
            className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs cursor-pointer shadow-md"
          >
            + Start a New Story
          </button>
        </div>
      ) : (
        <div className="space-y-3.5">
          {draftItems.map((item) => {
            const Icon = getTypeIcon(item.type);
            return (
              <div
                key={item.id}
                onClick={() => onViewItem(item)}
                className="p-4 sm:p-5 rounded-3xl bg-[#0a1324]/90 border border-slate-800 hover:border-amber-500/50 transition-all cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4 group"
              >
                <div className="flex items-start gap-4">
                  <img
                    src={item.thumbnailUrl}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="w-20 h-16 rounded-2xl object-cover bg-slate-950 shrink-0 border border-slate-800"
                  />
                  
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 text-[10px] font-bold flex items-center gap-1">
                        <Icon className="w-3 h-3 text-amber-400" />
                        {item.type}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${
                          item.status === 'Under Review'
                            ? 'bg-purple-950/80 text-purple-300 border-purple-500/40'
                            : 'bg-amber-950/80 text-amber-300 border-amber-500/40'
                        }`}
                      >
                        {item.status}
                      </span>
                      <span className="text-[10px] text-slate-400">
                        {item.category} • Last updated {item.publishedDate}
                      </span>
                    </div>

                    <h3 className="text-sm font-bold text-white group-hover:text-amber-300 transition-colors line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-400 line-clamp-1 max-w-xl">
                      {item.summary}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 self-end md:self-center shrink-0">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onEditItem(item);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer border border-slate-700/60"
                  >
                    <Edit3 className="w-3.5 h-3.5 text-amber-400" />
                    <span>Edit</span>
                  </button>

                  {item.status === 'Draft' ? (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSubmitReview(item);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-blue-900/60 hover:bg-blue-800/80 text-blue-200 hover:text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer border border-blue-700/60"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                      <span>Submit Review</span>
                    </button>
                  ) : (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handlePublishDraft(item);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-xs"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Publish Live</span>
                    </button>
                  )}

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (confirm(`Delete draft "${item.title}"?`)) {
                        onDeleteItem(item.id);
                      }
                    }}
                    className="p-2 rounded-xl bg-slate-900 hover:bg-rose-950/60 text-slate-400 hover:text-rose-400 border border-slate-800 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
