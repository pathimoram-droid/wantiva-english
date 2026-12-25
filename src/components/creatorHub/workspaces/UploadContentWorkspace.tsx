import React, { useState, useRef } from 'react';
import { 
  UploadCloud, 
  FileText, 
  Video, 
  Mic, 
  Image as ImageIcon, 
  FileArchive, 
  CheckCircle2, 
  ArrowLeft, 
  X, 
  AlertCircle, 
  Sparkles, 
  ShieldCheck,
  FolderOpen
} from 'lucide-react';
import { CreatorItem, CreatorHubTab, ContentType, ContentStatus } from '../../../types/creatorHub';

interface UploadContentWorkspaceProps {
  onSelectTab: (tab: CreatorHubTab) => void;
  onUploadSuccess: (item: CreatorItem) => void;
}

export const UploadContentWorkspace: React.FC<UploadContentWorkspaceProps> = ({
  onSelectTab,
  onUploadSuccess
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('AI & Technology');
  const [language, setLanguage] = useState('English');
  const [contentType, setContentType] = useState<ContentType>('Article');
  const [summary, setSummary] = useState('');
  const [rightsConfirmed, setRightsConfirmed] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      if (!title) {
        setTitle(file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' '));
      }
      // Infer type
      if (file.type.includes('video')) setContentType('AI Video');
      else if (file.type.includes('audio')) setContentType('AI Audio Brief');
      else if (file.type.includes('image')) setContentType('Infographic');
      else setContentType('Article');
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setSelectedFile(file);
      if (!title) {
        setTitle(file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' '));
      }
      if (file.type.includes('video')) setContentType('AI Video');
      else if (file.type.includes('audio')) setContentType('AI Audio Brief');
      else if (file.type.includes('image')) setContentType('Infographic');
      else setContentType('Article');
    }
  };

  const handleUploadSubmit = (status: ContentStatus) => {
    if (!selectedFile) {
      setNotification('Please select or drop a file to upload.');
      setTimeout(() => setNotification(null), 3000);
      return;
    }
    if (!title.trim()) {
      setNotification('Please specify a title for the uploaded story.');
      setTimeout(() => setNotification(null), 3000);
      return;
    }

    setIsUploading(true);
    setUploadProgress(20);

    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);

          const newItem: CreatorItem = {
            id: `upload-${Date.now()}`,
            title: title.trim(),
            type: contentType,
            status: status,
            publishedDate: status === 'Published' ? 'Just Now' : 'Uploaded Today',
            publishedTimestamp: Date.now(),
            views: status === 'Published' ? 50 : 0,
            viewsFormatted: status === 'Published' ? '50' : '—',
            engagementRate: status === 'Published' ? '8.2%' : '—',
            readTime: contentType === 'AI Video' ? '4 min watch' : contentType === 'AI Audio Brief' ? '2 min listen' : '5 min read',
            thumbnailUrl: contentType === 'AI Video'
              ? 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80'
              : contentType === 'AI Audio Brief'
              ? 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80'
              : 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=80',
            category: category,
            summary: summary.trim() || `Uploaded file asset: ${selectedFile.name}`,
            likes: 0,
            commentsCount: 0,
            sharesCount: 0,
            estimatedEarnings: status === 'Published' ? '₹120' : 'Under Review',
            tags: ['Uploaded Asset', category, language]
          };

          onUploadSuccess(newItem);
          setNotification(`File "${selectedFile.name}" successfully processed and saved!`);
          setTimeout(() => {
            onSelectTab(status === 'Published' ? 'published' : 'my-content');
          }, 1200);

          return 100;
        }
        return prev + 25;
      });
    }, 250);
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
          <span className="text-amber-300 font-bold">Upload Content</span>
        </div>

        <button
          onClick={() => onSelectTab('my-content')}
          className="px-3.5 py-1.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/60 text-xs font-semibold transition-all cursor-pointer"
        >
          View Library
        </button>
      </div>

      {/* Page Header */}
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-400">
          <UploadCloud className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white font-display tracking-tight">
            Upload Media & Manuscripts
          </h2>
          <p className="text-xs text-slate-400">
            Import finished video footage, podcast audio masters, high-res data graphics, or markdown files directly to your creator workspace.
          </p>
        </div>
      </div>

      {/* Feedback Toast */}
      {notification && (
        <div className="p-3.5 rounded-2xl bg-amber-500/20 border border-amber-500/50 text-amber-200 text-xs font-semibold flex items-center gap-2.5">
          <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
          <span>{notification}</span>
        </div>
      )}

      {/* Upload Stage Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Drag & Drop Stage (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept=".mp4,.webm,.mov,.mp3,.wav,.png,.jpg,.jpeg,.webp,.pdf,.docx,.md"
            className="hidden"
          />

          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-3xl p-8 sm:p-12 text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-3 ${
              selectedFile
                ? 'border-amber-400/80 bg-blue-950/30'
                : 'border-slate-700/80 hover:border-blue-400/80 bg-slate-900/60 hover:bg-slate-900/90'
            }`}
          >
            <div className="p-4 rounded-2xl bg-slate-800 text-blue-400 border border-slate-700 shadow-inner">
              {selectedFile ? (
                <CheckCircle2 className="w-8 h-8 text-amber-400 animate-pulse" />
              ) : (
                <FolderOpen className="w-8 h-8 text-blue-400" />
              )}
            </div>

            {selectedFile ? (
              <div className="space-y-1">
                <div className="text-sm font-bold text-white flex items-center justify-center gap-2">
                  <span>{selectedFile.name}</span>
                  <span className="text-xs text-amber-400 font-mono">
                    ({(selectedFile.size / (1024 * 1024)).toFixed(2)} MB)
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  Click or drag another file to replace
                </p>
              </div>
            ) : (
              <div className="space-y-1">
                <div className="text-sm font-bold text-white">
                  Drag and drop files here, or <span className="text-amber-400 underline decoration-amber-400/40">browse from device</span>
                </div>
                <p className="text-xs text-slate-400 max-w-sm">
                  Supports MP4, WEBM video, MP3/WAV audio broadcasts, PNG/JPG infographics, PDF and Markdown manuscripts up to 250MB.
                </p>
              </div>
            )}
          </div>

          {/* Progress Bar when uploading */}
          {isUploading && (
            <div className="p-4 rounded-2xl bg-slate-900/90 border border-blue-900/60 space-y-2">
              <div className="flex justify-between text-xs font-semibold text-slate-200">
                <span>Ingesting & Processing File...</span>
                <span className="text-amber-400 font-bold">{uploadProgress}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-blue-500 to-amber-400 transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          )}

          {/* Supported Format Pills */}
          <div className="flex flex-wrap items-center gap-2 pt-2 text-[11px] text-slate-400">
            <span className="font-semibold text-slate-300">Accepted formats:</span>
            <span className="px-2 py-0.5 rounded-md bg-slate-800 border border-slate-700 text-slate-300 font-mono">MP4 Video</span>
            <span className="px-2 py-0.5 rounded-md bg-slate-800 border border-slate-700 text-slate-300 font-mono">MP3 Audio</span>
            <span className="px-2 py-0.5 rounded-md bg-slate-800 border border-slate-700 text-slate-300 font-mono">PNG / WEBP</span>
            <span className="px-2 py-0.5 rounded-md bg-slate-800 border border-slate-700 text-slate-300 font-mono">Markdown (.md)</span>
          </div>

        </div>

        {/* Right Metadata & Confirmations (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          
          <div className="p-5 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Content Details
            </h3>

            {/* Title */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300">Title / Headline *</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Give your upload a descriptive headline..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder-slate-500 text-xs focus:outline-hidden focus:border-amber-400"
              />
            </div>

            {/* Content Type & Category */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-300">Media Type</label>
                <select
                  value={contentType}
                  onChange={(e) => setContentType(e.target.value as ContentType)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-slate-200 text-xs focus:outline-hidden focus:border-amber-400"
                >
                  <option value="Article">Manuscript / Article</option>
                  <option value="AI Video">Video Broadcast</option>
                  <option value="AI Audio Brief">Audio Briefing</option>
                  <option value="Infographic">Infographic / Visual</option>
                  <option value="Newsletter Deep Dive">Newsletter</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-300">Category Beat</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-slate-200 text-xs focus:outline-hidden focus:border-amber-400"
                >
                  <option value="AI & Technology">AI & Technology</option>
                  <option value="Health & DeepTech">Health & DeepTech</option>
                  <option value="Quantum Science">Quantum Science</option>
                  <option value="Telangana & AP News">Telangana & AP News</option>
                  <option value="National Policy">National Policy</option>
                  <option value="Global Markets">Global Markets</option>
                </select>
              </div>
            </div>

            {/* Language */}
            <div className="space-y-1">
              <label className="text-[11px] font-semibold text-slate-300">Language</label>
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

            {/* Summary */}
            <div className="space-y-1">
              <label className="text-[11px] font-semibold text-slate-300">Brief Overview</label>
              <textarea
                rows={2}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Short description of this piece for editorial indexing..."
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-slate-200 text-xs focus:outline-hidden focus:border-amber-400 resize-none"
              />
            </div>

            {/* Rights Declaration */}
            <label className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-[11px] text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={rightsConfirmed}
                onChange={(e) => setRightsConfirmed(e.target.checked)}
                className="mt-0.5 rounded-sm border-slate-700 text-amber-500 focus:ring-amber-400"
              />
              <span>
                I confirm this content is my original work or licensed under editorial wire usage, compliant with WANTIVA standards.
              </span>
            </label>

            {/* Submit Action Buttons */}
            <div className="space-y-2 pt-2 border-t border-slate-800">
              <button
                type="button"
                disabled={isUploading}
                onClick={() => handleUploadSubmit('Published')}
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-blue-500 to-amber-500 hover:from-blue-400 hover:to-amber-400 text-slate-950 font-bold text-xs shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <UploadCloud className="w-4 h-4" />
                <span>Upload & Publish Live</span>
              </button>

              <button
                type="button"
                disabled={isUploading}
                onClick={() => handleUploadSubmit('Draft')}
                className="w-full py-2.5 px-4 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 text-xs font-semibold transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <span>Upload as Draft</span>
              </button>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
