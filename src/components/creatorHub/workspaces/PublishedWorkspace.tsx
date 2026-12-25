import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Eye, 
  Share2, 
  Edit3, 
  TrendingUp, 
  ArrowLeft, 
  Plus, 
  ExternalLink, 
  Heart, 
  MessageSquare, 
  Archive, 
  Search,
  Sparkles,
  FileText,
  Video,
  Mic,
  DollarSign
} from 'lucide-react';
import { CreatorItem, CreatorHubTab, ContentType } from '../../../types/creatorHub';

interface PublishedWorkspaceProps {
  items: CreatorItem[];
  onSelectTab: (tab: CreatorHubTab) => void;
  onViewItem: (item: CreatorItem) => void;
  onEditItem: (item: CreatorItem) => void;
  onUpdateItemStatus: (id: string, newStatus: 'Published' | 'Under Review' | 'Draft') => void;
}

export const PublishedWorkspace: React.FC<PublishedWorkspaceProps> = ({
  items,
  onSelectTab,
  onViewItem,
  onEditItem,
  onUpdateItemStatus
}) => {
  const [search, setSearch] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const publishedItems = items.filter(i => i.status === 'Published');
  const filtered = publishedItems.filter(i => 
    i.title.toLowerCase().includes(search.toLowerCase()) ||
    i.category.toLowerCase().includes(search.toLowerCase())
  );

  // Aggregated metrics
  const totalViews = publishedItems.reduce((acc, curr) => acc + curr.views, 0);
  const totalLikes = publishedItems.reduce((acc, curr) => acc + curr.likes, 0);

  const handleShare = (item: CreatorItem, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(`https://wantiva.in/story/${item.id}`);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleUnpublish = (item: CreatorItem) => {
    if (confirm(`Move "${item.title}" back to Drafts?`)) {
      onUpdateItemStatus(item.id, 'Draft');
      setFeedback(`"${item.title}" moved to Drafts.`);
      setTimeout(() => setFeedback(null), 3000);
    }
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
      
      {/* Breadcrumb */}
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
          <span className="text-amber-300 font-bold">Published Stories</span>
        </div>

        <button
          onClick={() => onSelectTab('create')}
          className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-xs shadow-xs transition-all cursor-pointer flex items-center gap-1.5"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Publish New Story</span>
        </button>
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-white font-display tracking-tight">
              Published Stories & Broadcasts
            </h2>
            <p className="text-xs text-slate-400">
              Live investigative articles and media actively distributed across WANTIVA wire network.
            </p>
          </div>
        </div>
      </div>

      {/* Top Aggregated Metric Pills */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800">
          <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Live Stories</div>
          <div className="text-lg font-black text-white mt-1">{publishedItems.length}</div>
        </div>
        <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800">
          <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Total Readership</div>
          <div className="text-lg font-black text-blue-300 mt-1">{(totalViews / 1000).toFixed(1)}K</div>
        </div>
        <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800">
          <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Reader Likes</div>
          <div className="text-lg font-black text-rose-400 mt-1">{totalLikes.toLocaleString()}</div>
        </div>
        <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800">
          <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Rev Share Rate</div>
          <div className="text-lg font-black text-emerald-400 mt-1">70% Verified</div>
        </div>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filter published stories by headline or category..."
          className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700/80 text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-amber-400"
        />
      </div>

      {/* Notifications */}
      {copiedId && (
        <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>Live article URL copied to clipboard!</span>
        </div>
      )}
      {feedback && (
        <div className="p-3 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-semibold flex items-center gap-2">
          <span>{feedback}</span>
        </div>
      )}

      {/* Published List or Empty State */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl bg-slate-900/60 border border-slate-800 p-12 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-slate-700 text-emerald-400 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-bold text-white">No published stories found</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              {search ? 'No published stories matched your search.' : 'You have no published stories currently live. Publish a story to start earning readership!'}
            </p>
          </div>
          <button
            onClick={() => onSelectTab('create')}
            className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs cursor-pointer shadow-md"
          >
            + Create & Publish Story
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((item) => {
            const Icon = getTypeIcon(item.type);
            return (
              <div
                key={item.id}
                onClick={() => onViewItem(item)}
                className="p-5 rounded-3xl bg-[#0a1324]/90 border border-slate-800 hover:border-emerald-500/40 transition-all cursor-pointer flex flex-col justify-between group space-y-4"
              >
                <div>
                  <div className="flex items-start gap-3.5">
                    <img
                      src={item.thumbnailUrl}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="w-24 h-18 rounded-2xl object-cover bg-slate-950 shrink-0 border border-slate-800 group-hover:scale-102 transition-transform"
                    />

                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 text-[10px] font-bold flex items-center gap-1">
                          <Icon className="w-3 h-3 text-amber-400" />
                          {item.type}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-emerald-950 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold">
                          Live
                        </span>
                        <span className="text-[10px] text-slate-400">
                          {item.publishedDate}
                        </span>
                      </div>

                      <h3 className="text-sm font-bold text-white group-hover:text-amber-300 transition-colors line-clamp-2">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-xs text-slate-400 line-clamp-2 mt-2 leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                {/* Metrics + Action Controls */}
                <div className="pt-3 border-t border-slate-800/80 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1 font-bold text-white">
                        <Eye className="w-3.5 h-3.5 text-blue-400" />
                        {item.viewsFormatted}
                      </span>
                      <span className="flex items-center gap-1 text-rose-400 font-semibold">
                        <Heart className="w-3.5 h-3.5 fill-rose-500/40" />
                        {item.likes}
                      </span>
                      <span className="flex items-center gap-1 text-slate-400">
                        <MessageSquare className="w-3.5 h-3.5" />
                        {item.commentsCount}
                      </span>
                    </div>

                    <div className="text-emerald-400 font-bold flex items-center gap-1">
                      <span>Est:</span>
                      <span>{item.estimatedEarnings}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <button
                      onClick={(e) => handleShare(item, e)}
                      className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/60 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                    >
                      <Share2 className="w-3.5 h-3.5 text-blue-400" />
                      <span>Share</span>
                    </button>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onEditItem(item);
                        }}
                        className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-amber-400 border border-slate-700/60 cursor-pointer"
                        title="Edit Article"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleUnpublish(item);
                        }}
                        className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-amber-300 border border-slate-700/60 cursor-pointer"
                        title="Move to Drafts"
                      >
                        <Archive className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onViewItem(item);
                        }}
                        className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <span>View Live</span>
                        <ExternalLink className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
