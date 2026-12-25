import React, { useState } from 'react';
import { 
  FolderArchive, 
  Search, 
  Filter, 
  Grid, 
  List, 
  Plus, 
  UploadCloud, 
  ArrowLeft, 
  Eye, 
  Edit3, 
  Trash2, 
  Share2, 
  CheckCircle2, 
  Clock, 
  FileText, 
  Video, 
  Mic, 
  Sparkles, 
  TrendingUp,
  AlertCircle,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { CreatorItem, CreatorHubTab, ContentStatus, ContentType } from '../../../types/creatorHub';

interface MyContentWorkspaceProps {
  items: CreatorItem[];
  onSelectTab: (tab: CreatorHubTab) => void;
  onViewItem: (item: CreatorItem) => void;
  onEditItem: (item: CreatorItem) => void;
  onDeleteItem: (id: string) => void;
  onOpenCreateModal: () => void;
}

export const MyContentWorkspace: React.FC<MyContentWorkspaceProps> = ({
  items,
  onSelectTab,
  onViewItem,
  onEditItem,
  onDeleteItem,
  onOpenCreateModal
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Published' | 'Draft' | 'Under Review'>('All');
  const [typeFilter, setTypeFilter] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'views' | 'engagement'>('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Compute status counts
  const totalCount = items.length;
  const publishedCount = items.filter(i => i.status === 'Published').length;
  const draftsCount = items.filter(i => i.status === 'Draft').length;
  const reviewCount = items.filter(i => i.status === 'Under Review').length;

  // Filter & Sort logic
  const filteredItems = items
    .filter(item => {
      const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesStatus = statusFilter === 'All' ? true : item.status === statusFilter;
      const matchesType = typeFilter === 'All' ? true : item.type === typeFilter;

      return matchesSearch && matchesStatus && matchesType;
    })
    .sort((a, b) => {
      if (sortBy === 'newest') return b.publishedTimestamp - a.publishedTimestamp;
      if (sortBy === 'oldest') return a.publishedTimestamp - b.publishedTimestamp;
      if (sortBy === 'views') return b.views - a.views;
      if (sortBy === 'engagement') return parseFloat(b.engagementRate) - parseFloat(a.engagementRate);
      return 0;
    });

  const handleShare = (item: CreatorItem, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(`https://wantiva.in/story/${item.id}`);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2500);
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
      
      {/* Top Breadcrumb Bar */}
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
          <span className="text-amber-300 font-bold">My Content Library</span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => onSelectTab('upload')}
            className="px-3 py-1.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/60 text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5"
          >
            <UploadCloud className="w-3.5 h-3.5 text-blue-400" />
            <span>Upload</span>
          </button>

          <button
            onClick={() => onSelectTab('create')}
            className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-xs shadow-xs transition-all cursor-pointer flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Create Content</span>
          </button>
        </div>
      </div>

      {/* Header & Overview */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-400">
              <FolderArchive className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-white font-display tracking-tight">
                My Content Library
              </h2>
              <p className="text-xs text-slate-400">
                Manage all {totalCount} editorial stories, drafts, and multi-format releases.
              </p>
            </div>
          </div>
        </div>

        {/* View Mode Switcher */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-900/90 border border-slate-800 self-start sm:self-auto">
          <button
            onClick={() => setViewMode('grid')}
            aria-label="Grid view"
            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
              viewMode === 'grid' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Grid className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode('table')}
            aria-label="Table view"
            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
              viewMode === 'table' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
            }`}
          >
            <List className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
        
        {/* Top search & selectors */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
          
          {/* Search */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search content by headline, category or tag..."
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-950 border border-slate-700/80 text-xs text-white placeholder-slate-500 focus:outline-hidden focus:border-amber-400 transition-all"
            />
          </div>

          {/* Type Filter */}
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-700/80 text-xs text-slate-200 focus:outline-hidden focus:border-amber-400 cursor-pointer"
          >
            <option value="All">All Formats</option>
            <option value="Article">Articles</option>
            <option value="AI Video">AI Videos</option>
            <option value="AI Audio Brief">Audio Briefs</option>
            <option value="Infographic">Infographics</option>
            <option value="Newsletter Deep Dive">Newsletters</option>
          </select>

          {/* Sort By */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-700/80 text-xs text-slate-200 focus:outline-hidden focus:border-amber-400 cursor-pointer"
          >
            <option value="newest">Sort: Newest First</option>
            <option value="oldest">Sort: Oldest First</option>
            <option value="views">Sort: Most Views</option>
            <option value="engagement">Sort: Highest Engagement</option>
          </select>

        </div>

        {/* Status Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800/80">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mr-1">Status:</span>
          
          <button
            onClick={() => setStatusFilter('All')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              statusFilter === 'All'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800'
            }`}
          >
            All ({totalCount})
          </button>

          <button
            onClick={() => setStatusFilter('Published')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${
              statusFilter === 'Published'
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-950 text-slate-400 hover:text-emerald-400 border border-slate-800'
            }`}
          >
            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
            <span>Published ({publishedCount})</span>
          </button>

          <button
            onClick={() => setStatusFilter('Draft')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${
              statusFilter === 'Draft'
                ? 'bg-amber-600 text-white'
                : 'bg-slate-950 text-slate-400 hover:text-amber-400 border border-slate-800'
            }`}
          >
            <Clock className="w-3 h-3 text-amber-400" />
            <span>Drafts ({draftsCount})</span>
          </button>

          <button
            onClick={() => setStatusFilter('Under Review')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${
              statusFilter === 'Under Review'
                ? 'bg-purple-600 text-white'
                : 'bg-slate-950 text-slate-400 hover:text-purple-400 border border-slate-800'
            }`}
          >
            <span>Under Review ({reviewCount})</span>
          </button>
        </div>

      </div>

      {/* Copy notification */}
      {copiedId && (
        <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>Story preview link copied to clipboard!</span>
        </div>
      )}

      {/* Content Rendering: Grid vs Table vs Empty State */}
      {filteredItems.length === 0 ? (
        <div className="rounded-3xl bg-slate-900/60 border border-slate-800 p-12 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-slate-700 text-slate-400 flex items-center justify-center mx-auto">
            <FolderArchive className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-bold text-white">No content found</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              {searchQuery || statusFilter !== 'All' || typeFilter !== 'All'
                ? 'No items matched your specific filter criteria. Try clearing search or resetting filters.'
                : 'Your content repository is currently empty. Start publishing articles and videos to build your audience.'}
            </p>
          </div>
          <div className="flex justify-center gap-3 pt-2">
            {(searchQuery || statusFilter !== 'All' || typeFilter !== 'All') ? (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setStatusFilter('All');
                  setTypeFilter('All');
                }}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold cursor-pointer"
              >
                Reset Filters
              </button>
            ) : (
              <button
                onClick={() => onSelectTab('create')}
                className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs cursor-pointer"
              >
                + Create First Story
              </button>
            )}
          </div>
        </div>
      ) : viewMode === 'grid' ? (
        
        /* Grid Layout */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.map((item) => {
            const Icon = getTypeIcon(item.type);
            return (
              <div
                key={item.id}
                onClick={() => onViewItem(item)}
                className="rounded-3xl bg-[#0a1324]/90 border border-slate-800/80 hover:border-blue-500/50 p-4 space-y-3.5 transition-all hover:shadow-xl hover:-translate-y-0.5 cursor-pointer flex flex-col justify-between group"
              >
                <div>
                  {/* Top Thumbnail & Badges */}
                  <div className="relative rounded-2xl overflow-hidden aspect-video bg-slate-950 border border-slate-800">
                    <img
                      src={item.thumbnailUrl}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded-md bg-slate-950/80 backdrop-blur-md border border-slate-700/60 text-white text-[10px] font-bold flex items-center gap-1">
                        <Icon className="w-3 h-3 text-amber-400" />
                        {item.type}
                      </span>
                    </div>

                    <div className="absolute top-2.5 right-2.5">
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] font-bold border backdrop-blur-md ${
                          item.status === 'Published'
                            ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500/40'
                            : item.status === 'Under Review'
                            ? 'bg-purple-950/80 text-purple-300 border-purple-500/40'
                            : 'bg-amber-950/80 text-amber-300 border-amber-500/40'
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                  </div>

                  {/* Title & Dek */}
                  <div className="space-y-1.5 mt-3">
                    <div className="flex items-center justify-between text-[10px] text-slate-400">
                      <span className="text-amber-400 font-medium">{item.category}</span>
                      <span>{item.publishedDate}</span>
                    </div>
                    <h3 className="text-sm font-bold text-white group-hover:text-amber-300 transition-colors line-clamp-2 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                </div>

                {/* Metrics & Action Footer */}
                <div className="pt-3 border-t border-slate-800/80 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-3 text-slate-400">
                      <span className="flex items-center gap-1 font-semibold text-slate-200">
                        <Eye className="w-3.5 h-3.5 text-blue-400" />
                        {item.viewsFormatted}
                      </span>
                      {item.status === 'Published' && (
                        <span className="text-emerald-400 font-bold">
                          {item.estimatedEarnings}
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {item.readTime}
                    </span>
                  </div>

                  {/* Button Bar */}
                  <div className="flex items-center justify-end gap-1.5 pt-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onViewItem(item);
                      }}
                      title="View Details"
                      className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/60 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onEditItem(item);
                      }}
                      title="Edit Story"
                      className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-amber-400 border border-slate-700/60 cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={(e) => handleShare(item, e)}
                      title="Share Link"
                      className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-blue-400 border border-slate-700/60 cursor-pointer"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (confirm(`Delete "${item.title}"?`)) {
                          onDeleteItem(item.id);
                        }
                      }}
                      title="Delete Story"
                      className="p-2 rounded-xl bg-slate-900 hover:bg-rose-950/60 text-slate-400 hover:text-rose-400 border border-slate-700/60 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      ) : (
        
        /* Table Layout */
        <div className="rounded-3xl bg-slate-900/80 border border-slate-800 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950/90 text-slate-400 font-bold uppercase tracking-wider text-[10px] border-b border-slate-800">
                <tr>
                  <th className="py-3.5 px-4">Story</th>
                  <th className="py-3.5 px-3">Format</th>
                  <th className="py-3.5 px-3">Status</th>
                  <th className="py-3.5 px-3">Readership</th>
                  <th className="py-3.5 px-3">Earnings</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 text-slate-300">
                {filteredItems.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => onViewItem(item)}
                    className="hover:bg-slate-800/50 cursor-pointer transition-colors"
                  >
                    <td className="py-3.5 px-4 max-w-sm">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.thumbnailUrl}
                          alt=""
                          referrerPolicy="no-referrer"
                          className="w-12 h-9 rounded-lg object-cover bg-slate-950 shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="font-bold text-white truncate">{item.title}</div>
                          <div className="text-[10px] text-slate-400">{item.category} • {item.publishedDate}</div>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-3 whitespace-nowrap">
                      <span className="px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 text-[10px] font-semibold">
                        {item.type}
                      </span>
                    </td>

                    <td className="py-3.5 px-3 whitespace-nowrap">
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${
                          item.status === 'Published'
                            ? 'bg-emerald-950 text-emerald-300 border-emerald-500/40'
                            : item.status === 'Under Review'
                            ? 'bg-purple-950 text-purple-300 border-purple-500/40'
                            : 'bg-amber-950 text-amber-300 border-amber-500/40'
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td className="py-3.5 px-3 whitespace-nowrap font-medium text-white">
                      {item.viewsFormatted} views
                      <div className="text-[10px] text-slate-400">{item.engagementRate} eng</div>
                    </td>

                    <td className="py-3.5 px-3 whitespace-nowrap font-bold text-emerald-400">
                      {item.estimatedEarnings}
                    </td>

                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onEditItem(item);
                          }}
                          className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-amber-400 cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={(e) => handleShare(item, e)}
                          className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-blue-400 cursor-pointer"
                        >
                          <Share2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            if (confirm(`Delete "${item.title}"?`)) {
                              onDeleteItem(item.id);
                            }
                          }}
                          className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-900/60 text-slate-400 hover:text-rose-400 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};
