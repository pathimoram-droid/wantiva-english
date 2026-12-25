import React, { useState } from 'react';
import { 
  PenTool, 
  Sparkles, 
  FileText, 
  Video, 
  Mic, 
  Image as ImageIcon, 
  Mail, 
  CheckCircle2, 
  Clock, 
  ArrowLeft, 
  Save, 
  Send, 
  Eye, 
  Plus, 
  X, 
  Layers, 
  Globe, 
  Tag, 
  HelpCircle,
  AlertCircle
} from 'lucide-react';
import { CreatorItem, CreatorHubTab, ContentType, ContentStatus } from '../../../types/creatorHub';

interface CreateContentWorkspaceProps {
  onSelectTab: (tab: CreatorHubTab) => void;
  onSaveContent: (item: CreatorItem) => void;
  onOpenModalCreator?: (type: 'article' | 'image' | 'video' | 'audio') => void;
}

export const CreateContentWorkspace: React.FC<CreateContentWorkspaceProps> = ({
  onSelectTab,
  onSaveContent,
  onOpenModalCreator
}) => {
  const [selectedType, setSelectedType] = useState<ContentType>('Article');
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [category, setCategory] = useState('Health & DeepTech');
  const [language, setLanguage] = useState('English');
  const [readTime, setReadTime] = useState('5 min read');
  const [bodyContent, setBodyContent] = useState('');
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState<string[]>(['AI Tech', 'DeepTech', 'India']);
  const [thumbnailUrl, setThumbnailUrl] = useState('https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80');
  const [showNotification, setShowNotification] = useState<string | null>(null);

  const contentTypes: {
    type: ContentType;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    desc: string;
    modalType: 'article' | 'image' | 'video' | 'audio';
  }[] = [
    { type: 'Article', label: 'Investigative Article', icon: FileText, desc: 'Deep analytical story, scoop, or tech breakthrough', modalType: 'article' },
    { type: 'AI Video', label: 'AI Video Story', icon: Video, desc: 'Storyboard, 3D animations, and teleprompter cues', modalType: 'video' },
    { type: 'AI Audio Brief', label: 'Audio Briefing', icon: Mic, desc: '60-120s neural voice podcast and daily recap', modalType: 'audio' },
    { type: 'Infographic', label: 'Data & Infographic', icon: ImageIcon, desc: 'Visual charts, statistics, and timeline graphics', modalType: 'image' },
    { type: 'Newsletter Deep Dive', label: 'Newsletter Edition', icon: Mail, desc: 'Curated weekend dispatch and email breakdown', modalType: 'article' },
  ];

  const handleAddTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()]);
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter(t => t !== tagToRemove));
  };

  const handleSave = (status: ContentStatus) => {
    if (!title.trim()) {
      setShowNotification('Please enter a headline for your story before saving.');
      setTimeout(() => setShowNotification(null), 3500);
      return;
    }

    const newItem: CreatorItem = {
      id: `cr-item-${Date.now()}`,
      title: title.trim(),
      type: selectedType,
      status: status,
      publishedDate: status === 'Published' ? 'Just Now' : 'Drafted Today',
      publishedTimestamp: Date.now(),
      views: status === 'Published' ? 120 : 0,
      viewsFormatted: status === 'Published' ? '120' : '—',
      engagementRate: status === 'Published' ? '9.1%' : '—',
      readTime: readTime,
      thumbnailUrl: thumbnailUrl || 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80',
      category: category,
      summary: summary.trim() || bodyContent.slice(0, 160) || 'An investigative piece crafted on WANTIVA Creator Hub.',
      likes: status === 'Published' ? 14 : 0,
      commentsCount: 0,
      sharesCount: status === 'Published' ? 5 : 0,
      estimatedEarnings: status === 'Published' ? '₹450' : status === 'Under Review' ? 'Pending Review' : 'Draft',
      tags: tags
    };

    onSaveContent(newItem);

    if (status === 'Published') {
      setShowNotification('Story successfully published live to WANTIVA Wire!');
      setTimeout(() => {
        onSelectTab('published');
      }, 1000);
    } else if (status === 'Under Review') {
      setShowNotification('Story submitted for editorial review!');
      setTimeout(() => {
        onSelectTab('drafts');
      }, 1000);
    } else {
      setShowNotification('Draft saved successfully to your library.');
      setTimeout(() => {
        onSelectTab('drafts');
      }, 1000);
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
          <span className="text-amber-300 font-bold">Create Content</span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => onSelectTab('my-content')}
            className="px-3.5 py-1.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/60 text-xs font-semibold transition-all cursor-pointer"
          >
            View Content Library
          </button>
        </div>
      </div>

      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <PenTool className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-white font-display tracking-tight">
                Create New Content
              </h2>
              <p className="text-xs text-slate-400">
                Compose, structure, and publish your stories to WANTIVA readers across India & worldwide.
              </p>
            </div>
          </div>
        </div>

        {/* Quick Launch Modal Assist Button */}
        {onOpenModalCreator && (
          <button
            onClick={() => {
              const currentMeta = contentTypes.find(c => c.type === selectedType);
              onOpenModalCreator(currentMeta?.modalType || 'article');
            }}
            className="px-3.5 py-2 rounded-xl bg-blue-950/70 hover:bg-blue-900/80 text-blue-300 hover:text-white border border-blue-800/60 text-xs font-bold transition-all cursor-pointer flex items-center gap-2 self-start md:self-auto"
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Open Fast Assistant Modal</span>
          </button>
        )}
      </div>

      {/* Feedback Toast Notification */}
      {showNotification && (
        <div className="p-3.5 rounded-2xl bg-amber-500/20 border border-amber-500/50 text-amber-200 text-xs font-semibold flex items-center gap-2.5 animate-in slide-in-from-top duration-200">
          <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
          <span>{showNotification}</span>
        </div>
      )}

      {/* 1. Format Selection Grid */}
      <div className="space-y-3">
        <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
          1. Select Content Format
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {contentTypes.map((item) => {
            const Icon = item.icon;
            const isSelected = selectedType === item.type;
            return (
              <button
                key={item.type}
                onClick={() => setSelectedType(item.type)}
                className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between group ${
                  isSelected
                    ? 'bg-blue-950/80 border-amber-400 text-white ring-1 ring-amber-400/40 shadow-md'
                    : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:bg-slate-800/80 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className={`p-2 rounded-xl ${isSelected ? 'bg-amber-400 text-slate-950' : 'bg-slate-800 text-blue-400 group-hover:text-amber-300'}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  {isSelected && (
                    <CheckCircle2 className="w-4 h-4 text-amber-400" />
                  )}
                </div>
                <div>
                  <div className="font-bold text-xs text-slate-100">{item.label}</div>
                  <div className="text-[10px] text-slate-400 leading-tight mt-0.5 line-clamp-2">{item.desc}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Form Fields Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Editor & Inputs (8 Cols) */}
        <div className="lg:col-span-8 space-y-5">
          
          {/* Story Headline */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300 flex items-center justify-between">
              <span>Story Headline *</span>
              <span className="text-[10px] text-slate-400 font-normal">{title.length}/120 characters</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Breakthrough in Room-Temperature Superconductors at IISc Bengaluru..."
              className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-slate-700/80 text-white placeholder-slate-500 text-sm font-medium focus:outline-hidden focus:border-amber-400 focus:ring-1 focus:ring-amber-400/50 transition-all"
            />
          </div>

          {/* Subtitle / Summary Dek */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-300">
              Executive Summary / Dek
            </label>
            <textarea
              rows={2}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="A concise 2-sentence breakdown summarizing key findings and impact..."
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700/80 text-white placeholder-slate-500 text-xs focus:outline-hidden focus:border-amber-400 transition-all resize-none"
            />
          </div>

          {/* Story Body / Manuscript Content */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-300">
                Manuscript / Script Content
              </label>
              <span className="text-[10px] text-slate-400">
                {bodyContent.split(/\s+/).filter(Boolean).length} words
              </span>
            </div>
            
            {/* Formatting Toolbar */}
            <div className="flex flex-wrap items-center gap-1.5 p-2 rounded-t-xl bg-slate-950 border border-b-0 border-slate-800 text-slate-400 text-xs">
              <button 
                type="button"
                onClick={() => setBodyContent(prev => prev + ' **Bold Text** ')}
                className="px-2 py-1 rounded-md hover:bg-slate-800 hover:text-white font-bold cursor-pointer"
              >
                B
              </button>
              <button 
                type="button"
                onClick={() => setBodyContent(prev => prev + ' *Italic Text* ')}
                className="px-2 py-1 rounded-md hover:bg-slate-800 hover:text-white italic cursor-pointer"
              >
                I
              </button>
              <button 
                type="button"
                onClick={() => setBodyContent(prev => prev + '\n\n## Subheading\n')}
                className="px-2 py-1 rounded-md hover:bg-slate-800 hover:text-white font-semibold cursor-pointer"
              >
                H2
              </button>
              <button 
                type="button"
                onClick={() => setBodyContent(prev => prev + '\n\n> "Editorial Quote / Wire Citation"\n')}
                className="px-2 py-1 rounded-md hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                Quote
              </button>
              <button 
                type="button"
                onClick={() => setBodyContent(prev => prev + '\n- Bullet key takeaway\n')}
                className="px-2 py-1 rounded-md hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                • List
              </button>
            </div>

            <textarea
              rows={10}
              value={bodyContent}
              onChange={(e) => setBodyContent(e.target.value)}
              placeholder="Write or paste your investigative piece here. Markdown formatting supported..."
              className="w-full px-4 py-3 rounded-b-xl bg-slate-900/90 border border-slate-700/80 text-slate-100 placeholder-slate-500 text-xs font-mono focus:outline-hidden focus:border-amber-400 transition-all"
            />
          </div>

        </div>

        {/* Right Column: Metadata, Category, Image & Publishing Bar (4 Cols) */}
        <div className="lg:col-span-4 space-y-5">
          
          <div className="p-4 sm:p-5 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-amber-400" />
              <span>Publishing Metadata</span>
            </h3>

            {/* Category */}
            <div className="space-y-1">
              <label className="text-[11px] font-semibold text-slate-300">Category / Beat</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-slate-200 text-xs focus:outline-hidden focus:border-amber-400"
              >
                <option value="Health & DeepTech">Health & DeepTech</option>
                <option value="Quantum Science">Quantum Science</option>
                <option value="AI & Technology">AI & Technology</option>
                <option value="Telangana & Andhra Tech">Telangana & Andhra Tech</option>
                <option value="National Governance">National Governance</option>
                <option value="Global Economy">Global Economy</option>
                <option value="Defense & Space">Defense & Space</option>
                <option value="Clean Energy">Clean Energy</option>
              </select>
            </div>

            {/* Language & Read Time */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-300 flex items-center gap-1">
                  <Globe className="w-3 h-3 text-blue-400" />
                  Language
                </label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-slate-200 text-xs focus:outline-hidden focus:border-amber-400"
                >
                  <option value="English">English</option>
                  <option value="Telugu">Telugu (తెలుగు)</option>
                  <option value="Hindi">Hindi (हिन्दी)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-300 flex items-center gap-1">
                  <Clock className="w-3 h-3 text-amber-400" />
                  Read Time
                </label>
                <input
                  type="text"
                  value={readTime}
                  onChange={(e) => setReadTime(e.target.value)}
                  placeholder="5 min read"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-slate-200 text-xs focus:outline-hidden focus:border-amber-400"
                />
              </div>
            </div>

            {/* Tags Management */}
            <div className="space-y-2">
              <label className="text-[11px] font-semibold text-slate-300 flex items-center gap-1">
                <Tag className="w-3 h-3 text-amber-400" />
                <span>Search & Wire Tags</span>
              </label>
              
              <div className="flex gap-2">
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddTag();
                    }
                  }}
                  placeholder="Add tag (e.g. AI Vision)..."
                  className="flex-1 px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-slate-200 text-xs focus:outline-hidden focus:border-amber-400"
                />
                <button
                  type="button"
                  onClick={handleAddTag}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold cursor-pointer"
                >
                  Add
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {tags.map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-blue-950/70 border border-blue-800/60 text-blue-300 text-[10px] font-medium"
                  >
                    #{t}
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(t)}
                      className="text-slate-400 hover:text-rose-400 cursor-pointer"
                    >
                      <X className="w-2.5 h-2.5" />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* Thumbnail Preview */}
            <div className="space-y-1.5 pt-2 border-t border-slate-800">
              <label className="text-[11px] font-semibold text-slate-300">Featured Image URL</label>
              <input
                type="text"
                value={thumbnailUrl}
                onChange={(e) => setThumbnailUrl(e.target.value)}
                placeholder="https://images.unsplash.com/..."
                className="w-full px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-slate-300 text-xs focus:outline-hidden focus:border-amber-400 truncate"
              />
              {thumbnailUrl && (
                <div className="mt-2 rounded-xl overflow-hidden aspect-video border border-slate-800 bg-slate-950">
                  <img
                    src={thumbnailUrl}
                    alt="Featured Preview"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                    onError={() => setThumbnailUrl('')}
                  />
                </div>
              )}
            </div>

          </div>

          {/* Action Decision Buttons */}
          <div className="p-4 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-2.5">
            
            <button
              type="button"
              onClick={() => handleSave('Published')}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-300 hover:to-amber-500 text-slate-950 font-bold text-xs shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Publish Live to WANTIVA</span>
            </button>

            <button
              type="button"
              onClick={() => handleSave('Under Review')}
              className="w-full py-2.5 px-4 rounded-xl bg-blue-900/50 hover:bg-blue-800/60 text-blue-200 hover:text-white border border-blue-700/60 font-semibold text-xs transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4 text-blue-400" />
              <span>Submit for Editorial Review</span>
            </button>

            <button
              type="button"
              onClick={() => handleSave('Draft')}
              className="w-full py-2.5 px-4 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/80 font-semibold text-xs transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <Save className="w-4 h-4 text-amber-400" />
              <span>Save as Draft</span>
            </button>

            <div className="text-[10px] text-slate-400 text-center pt-1">
              Verified creators earn 70% rev-share upon published readership.
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
