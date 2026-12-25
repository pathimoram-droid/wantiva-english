import React, { useState } from 'react';
import { 
  Eye, 
  Flame, 
  MoreVertical, 
  Edit3, 
  Trash2, 
  ExternalLink, 
  Share2, 
  Copy, 
  Check, 
  Search, 
  Filter, 
  Plus, 
  Clock, 
  CheckCircle2, 
  FileText, 
  Video, 
  Mic, 
  Sparkles,
  AlertCircle
} from 'lucide-react';
import { CreatorItem, ContentStatus } from '../../types/creatorHub';

interface RecentContentSectionProps {
  items: CreatorItem[];
  onViewItem: (item: CreatorItem) => void;
  onEditItem: (item: CreatorItem) => void;
  onDeleteItem: (id: string) => void;
  onOpenCreateModal: () => void;
}

export const RecentContentSection: React.FC<RecentContentSectionProps> = ({
  items,
  onViewItem,
  onEditItem,
  onDeleteItem,
  onOpenCreateModal
}) => {
  const [selectedFilter, setSelectedFilter] = useState<'All' | ContentStatus>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredItems = items.filter((item) => {
    const matchesFilter = selectedFilter === 'All' || item.status === selectedFilter;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  const getStatusBadge = (status: ContentStatus) => {
    switch (status) {
      case 'Published':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            Published
          </span>
        );
      case 'Under Review':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            Under Review
          </span>
        );
      case 'Draft':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-500/20 text-slate-300 border border-slate-500/30">
            <Clock className="w-2.5 h-2.5" />
            Draft
          </span>
        );
      case 'Scheduled':
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-500/15 text-blue-300 border border-blue-500/30">
            <Clock className="w-2.5 h-2.5" />
            Scheduled
          </span>
        );
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'AI Video': return Video;
      case 'AI Audio Brief': return Mic;
      default: return FileText;
    }
  };

  const handleCopyLink = (id: string) => {
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
    setActiveMenuId(null);
  };

  return (
    <div className="w-full space-y-4">
      
      {/* Section Header & Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight font-display flex items-center gap-2">
            <span>Recent Content & Stories</span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
              {filteredItems.length}
            </span>
          </h3>
          <p className="text-xs text-slate-400">
            Manage your articles, videos, and audio briefs with live analytics
          </p>
        </div>

        {/* Search & New Content Button */}
        <div className="flex items-center gap-2.5">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search content..."
              className="bg-slate-900/90 border border-slate-700/80 rounded-xl pl-8 pr-3 py-1.5 text-xs text-slate-200 placeholder:text-slate-400 focus:outline-none focus:border-amber-400 w-44 sm:w-56"
            />
          </div>

          <button
            onClick={onOpenCreateModal}
            className="px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-sm transition-all cursor-pointer flex items-center gap-1.5 shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">New Content</span>
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5 border-b border-slate-800 pb-2 overflow-x-auto no-scrollbar">
        {(['All', 'Published', 'Draft', 'Under Review'] as const).map((filter) => (
          <button
            key={filter}
            onClick={() => setSelectedFilter(filter)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              selectedFilter === filter
                ? 'bg-blue-900/60 text-amber-300 border border-blue-700/60'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Content Cards Grid */}
      {filteredItems.length === 0 ? (
        <div className="rounded-2xl bg-slate-900/60 border border-slate-800/80 p-8 text-center space-y-3">
          <AlertCircle className="w-8 h-8 text-slate-400 mx-auto" />
          <h4 className="text-sm font-bold text-slate-200">No content matches your filter</h4>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Try adjusting your search terms or create a new investigative story using AI Studio.
          </p>
          <button
            onClick={onOpenCreateModal}
            className="px-4 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs"
          >
            + Create New Story
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredItems.map((item) => {
            const TypeIcon = getTypeIcon(item.type);
            const isMenuOpen = activeMenuId === item.id;

            return (
              <div
                key={item.id}
                className="group relative rounded-2xl bg-gradient-to-b from-slate-900/95 via-[#0c1628]/95 to-slate-950/95 border border-slate-800/80 hover:border-blue-700/60 shadow-lg hover:shadow-2xl transition-all duration-200 flex flex-col justify-between overflow-hidden"
              >
                
                {/* Thumbnail & Badges Container */}
                <div>
                  <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
                    <img
                      src={item.thumbnailUrl}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                    {/* Top overlay badges */}
                    <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span className="px-2 py-0.5 rounded-md bg-slate-950/80 backdrop-blur-md text-[10px] font-bold text-blue-300 border border-blue-500/30 flex items-center gap-1">
                          <TypeIcon className="w-3 h-3 text-amber-400" />
                          <span>{item.type}</span>
                        </span>
                        {getStatusBadge(item.status)}
                      </div>

                      {/* More Menu Trigger */}
                      <div className="relative">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveMenuId(isMenuOpen ? null : item.id);
                          }}
                          aria-label="More options"
                          className="p-1 rounded-lg bg-slate-950/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/60 transition-colors cursor-pointer"
                        >
                          <MoreVertical className="w-4 h-4" />
                        </button>

                        {/* Dropdown Menu */}
                        {isMenuOpen && (
                          <div 
                            className="absolute right-0 top-full mt-1.5 w-40 rounded-xl bg-[#0a1426] border border-slate-700 shadow-2xl p-1.5 z-30 space-y-1 animate-in fade-in zoom-in-95 duration-150"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <button
                              onClick={() => {
                                onViewItem(item);
                                setActiveMenuId(null);
                              }}
                              className="w-full flex items-center gap-2 px-2.5 py-1.5 text-xs text-slate-200 hover:text-white hover:bg-slate-800/80 rounded-lg transition-colors cursor-pointer text-left"
                            >
                              <Eye className="w-3.5 h-3.5 text-blue-400" />
                              <span>View Story</span>
                            </button>
                            <button
                              onClick={() => {
                                onEditItem(item);
                                setActiveMenuId(null);
                              }}
                              className="w-full flex items-center gap-2 px-2.5 py-1.5 text-xs text-slate-200 hover:text-white hover:bg-slate-800/80 rounded-lg transition-colors cursor-pointer text-left"
                            >
                              <Edit3 className="w-3.5 h-3.5 text-amber-400" />
                              <span>Edit Draft</span>
                            </button>
                            <button
                              onClick={() => handleCopyLink(item.id)}
                              className="w-full flex items-center gap-2 px-2.5 py-1.5 text-xs text-slate-200 hover:text-white hover:bg-slate-800/80 rounded-lg transition-colors cursor-pointer text-left"
                            >
                              {copiedId === item.id ? (
                                <Check className="w-3.5 h-3.5 text-emerald-400" />
                              ) : (
                                <Copy className="w-3.5 h-3.5 text-purple-400" />
                              )}
                              <span>{copiedId === item.id ? 'Copied Link!' : 'Copy Link'}</span>
                            </button>
                            <div className="border-t border-slate-800 my-1" />
                            <button
                              onClick={() => {
                                onDeleteItem(item.id);
                                setActiveMenuId(null);
                              }}
                              className="w-full flex items-center gap-2 px-2.5 py-1.5 text-xs text-rose-400 hover:bg-rose-950/40 rounded-lg transition-colors cursor-pointer text-left"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Delete Story</span>
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Bottom Category pill */}
                    <div className="absolute bottom-2 left-2.5 text-[10px] font-semibold text-amber-300 bg-black/60 px-2 py-0.5 rounded backdrop-blur-xs">
                      {item.category}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-4 space-y-2">
                    <h4 
                      onClick={() => onViewItem(item)}
                      className="text-sm font-bold text-white group-hover:text-amber-300 transition-colors line-clamp-2 cursor-pointer font-display leading-snug"
                    >
                      {item.title}
                    </h4>

                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                </div>

                {/* Performance Footer */}
                <div className="p-4 pt-0">
                  <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1 font-semibold text-slate-300">
                        <Eye className="w-3.5 h-3.5 text-blue-400" />
                        <span>{item.viewsFormatted}</span>
                      </span>
                      <span className="flex items-center gap-1 text-slate-400">
                        <Flame className="w-3.5 h-3.5 text-amber-400" />
                        <span>{item.engagementRate}</span>
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => onViewItem(item)}
                        className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white text-[11px] font-semibold transition-colors cursor-pointer"
                      >
                        View
                      </button>
                      <button
                        onClick={() => onEditItem(item)}
                        className="px-2.5 py-1 rounded-lg bg-blue-900/60 hover:bg-blue-800/80 text-blue-200 hover:text-white text-[11px] font-semibold border border-blue-700/50 transition-colors cursor-pointer"
                      >
                        Edit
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
