import React, { useState, useEffect } from 'react';
import {
  FolderArchive,
  Image as ImageIcon,
  Video as VideoIcon,
  FileText,
  Mic,
  Layers,
  Share2,
  Trash2,
  Download,
  Copy,
  Check,
  Search,
  ExternalLink,
  RefreshCw,
  Sparkles,
  Play
} from 'lucide-react';
import { AIStudioToolType, StudioCreationItem } from '../../types/aiStudio';
import { fetchStudioCreations, deleteStudioCreation } from '../../services/aiStudioClient';

interface MyCreationsToolProps {
  onOpenTool?: (toolId: AIStudioToolType) => void;
}

export const MyCreationsTool: React.FC<MyCreationsToolProps> = ({ onOpenTool }) => {
  const [creations, setCreations] = useState<StudioCreationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeItem, setActiveItem] = useState<StudioCreationItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const loadCreations = async () => {
    setLoading(true);
    try {
      const data = await fetchStudioCreations();
      setCreations(data);
    } catch (err) {
      console.error('Error fetching creations:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCreations();
  }, []);

  const handleDelete = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm('Are you sure you want to remove this creation from your workspace?')) return;
    try {
      await deleteStudioCreation(id);
      setCreations(creations.filter((c) => c.id !== id));
      if (activeItem?.id === id) setActiveItem(null);
    } catch (err) {
      console.error('Error deleting creation:', err);
    }
  };

  const getToolIcon = (type: AIStudioToolType) => {
    switch (type) {
      case 'image-generator':
        return <ImageIcon className="w-4 h-4 text-amber-400" />;
      case 'video-creator':
        return <VideoIcon className="w-4 h-4 text-purple-400" />;
      case 'writer':
        return <FileText className="w-4 h-4 text-emerald-400" />;
      case 'voice-tts':
        return <Mic className="w-4 h-4 text-cyan-400" />;
      case 'thumbnail-maker':
        return <Layers className="w-4 h-4 text-rose-400" />;
      case 'social-creator':
        return <Share2 className="w-4 h-4 text-blue-400" />;
      default:
        return <FolderArchive className="w-4 h-4 text-slate-400" />;
    }
  };

  const filteredCreations = creations.filter((item) => {
    const matchesFilter = filterType === 'all' || item.type === filterType;
    const matchesSearch =
      !searchQuery.trim() ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  return (
    <div id="my-creations-tool" className="space-y-6">
      {/* Top Header & Filter Controls */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl backdrop-blur-md">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 via-purple-600 to-emerald-500 flex items-center justify-center text-white font-bold shadow-lg shadow-purple-500/20">
              <FolderArchive className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                My Studio Creations
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 font-mono border border-slate-700">
                  {creations.length} Saved
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Persistent workspace containing all your AI generated images, videos, articles, voice files and campaigns.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            {/* Search Input */}
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                id="creations-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search creations or tags..."
                className="w-full bg-slate-950/90 border border-slate-700/80 focus:border-purple-500 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-200 focus:outline-none"
              />
            </div>

            <button
              onClick={loadCreations}
              disabled={loading}
              className="p-2 bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-white rounded-xl border border-slate-700 transition-colors"
              title="Refresh Creations"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2 pt-4">
          {[
            { id: 'all', label: 'All Projects' },
            { id: 'image-generator', label: 'AI Images' },
            { id: 'video-creator', label: 'AI Videos' },
            { id: 'writer', label: 'Articles & Scripts' },
            { id: 'voice-tts', label: 'Voice Audio' },
            { id: 'thumbnail-maker', label: 'Thumbnails' },
            { id: 'social-creator', label: 'Social Packs' }
          ].map((f) => {
            const isSelected = filterType === f.id;
            return (
              <button
                key={f.id}
                id={`creations-filter-${f.id}`}
                onClick={() => setFilterType(f.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  isSelected
                    ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                    : 'bg-slate-950/80 text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid of Creations */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="bg-slate-900/60 border border-slate-800 rounded-2xl h-56 animate-pulse" />
          ))}
        </div>
      ) : filteredCreations.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCreations.map((item) => (
            <div
              key={item.id}
              id={`creation-card-${item.id}`}
              onClick={() => setActiveItem(item)}
              className="bg-slate-900/80 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 rounded-2xl overflow-hidden shadow-xl backdrop-blur-md transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div>
                {/* Visual Preview Banner if available */}
                {item.previewUrl ? (
                  <div className="h-40 bg-slate-950 overflow-hidden relative border-b border-slate-800 flex items-center justify-center">
                    <img
                      src={item.previewUrl}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 px-2 py-1 rounded-lg bg-slate-950/80 backdrop-blur-md border border-slate-700/80 text-[11px] font-semibold text-white">
                      {getToolIcon(item.type)}
                      <span className="capitalize">{item.type.replace('-tool', '').replace('-', ' ')}</span>
                    </div>
                  </div>
                ) : (
                  <div className="p-4 bg-slate-950/60 border-b border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-semibold text-white">
                      {getToolIcon(item.type)}
                      <span className="capitalize">{item.type.replace('-', ' ')}</span>
                    </div>
                    <span className="text-[10px] text-slate-500 font-mono">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                )}

                {/* Content Details */}
                <div className="p-5 space-y-2">
                  <h3 className="text-sm font-bold text-white group-hover:text-amber-400 transition-colors line-clamp-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                    {item.summary}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 pt-2">
                    {item.tags.slice(0, 3).map((t, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] px-2 py-0.5 bg-slate-800 text-slate-300 rounded border border-slate-700 font-mono"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Card Actions */}
              <div className="px-5 py-3 border-t border-slate-800/80 bg-slate-950/40 flex items-center justify-between text-xs">
                <span className="text-slate-500 text-[11px]">
                  {new Date(item.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={(e) => handleDelete(item.id, e)}
                    className="p-1.5 text-slate-500 hover:text-red-400 rounded hover:bg-slate-800 transition-colors"
                    title="Delete Project"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-purple-400 font-semibold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform text-[11px]">
                    Inspect <ExternalLink className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-slate-900/60 border border-dashed border-slate-800 rounded-2xl p-12 text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-slate-950 mx-auto flex items-center justify-center text-slate-600 border border-slate-800">
            <FolderArchive className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">No Creations Found</h3>
            <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
              Generate images, videos, articles, voice files or thumbnails, and click "Save Project" to store them here.
            </p>
          </div>
        </div>
      )}

      {/* Detail Inspection Modal */}
      {activeItem && (
        <div
          id="creation-detail-modal"
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-xl flex items-center justify-center p-4"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="max-w-3xl w-full max-h-[85vh] bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
              <div className="flex items-center gap-2.5">
                {getToolIcon(activeItem.type)}
                <div>
                  <h3 className="text-sm font-bold text-white line-clamp-1">{activeItem.title}</h3>
                  <span className="text-[11px] text-slate-400 font-mono">
                    {new Date(activeItem.createdAt).toLocaleString()}
                  </span>
                </div>
              </div>
              <button
                onClick={() => setActiveItem(null)}
                className="text-slate-400 hover:text-white text-xs px-2.5 py-1.5 bg-slate-800 rounded-lg border border-slate-700"
              >
                ✕ Close
              </button>
            </div>

            {/* Modal Content Inspector */}
            <div className="p-6 overflow-y-auto space-y-4 text-xs text-slate-200">
              {activeItem.previewUrl && (
                <div className="bg-slate-950 rounded-xl overflow-hidden border border-slate-800 flex items-center justify-center max-h-72">
                  <img
                    src={activeItem.previewUrl}
                    alt={activeItem.title}
                    className="max-h-72 object-contain"
                  />
                </div>
              )}

              <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 space-y-2">
                <span className="text-slate-400 font-bold block">Summary & Metadata:</span>
                <p className="text-slate-300 leading-relaxed">{activeItem.summary}</p>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {activeItem.tags.map((t, idx) => (
                    <span key={idx} className="px-2 py-0.5 bg-slate-800 rounded text-slate-300 font-mono text-[10px]">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Data View */}
              {activeItem.data && (
                <div className="bg-slate-950/90 p-4 rounded-xl border border-slate-800 space-y-2 font-mono text-[11px] max-h-64 overflow-y-auto">
                  <span className="text-slate-400 font-sans font-bold block">Raw Generation Payload:</span>
                  <pre className="text-slate-300 whitespace-pre-wrap">
                    {JSON.stringify(activeItem.data, null, 2)}
                  </pre>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-800 bg-slate-950/60 flex items-center justify-between">
              <button
                onClick={(e) => handleDelete(activeItem.id, e)}
                className="flex items-center gap-1.5 px-3 py-2 bg-red-950/40 hover:bg-red-900/60 text-red-300 rounded-xl text-xs font-semibold border border-red-800/60 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" /> Delete
              </button>

              <button
                onClick={() => {
                  navigator.clipboard.writeText(JSON.stringify(activeItem.data, null, 2));
                  setCopiedId(activeItem.id);
                  setTimeout(() => setCopiedId(null), 2000);
                }}
                className="flex items-center gap-1.5 px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-xs font-bold transition-all"
              >
                {copiedId ? <Check className="w-3.5 h-3.5 text-white" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedId ? 'Copied JSON' : 'Copy Payload'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
