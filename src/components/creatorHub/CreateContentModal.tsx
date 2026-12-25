import React, { useState } from 'react';
import { 
  X, 
  Sparkles, 
  PenTool, 
  FileText, 
  Image as ImageIcon, 
  Video, 
  Mic, 
  CheckCircle2, 
  Send, 
  Save, 
  Layers, 
  Globe, 
  ShieldCheck,
  Tag
} from 'lucide-react';
import { ContentType } from '../../types/creatorHub';

interface CreateContentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaveContent: (newContent: any) => void;
  initialType?: 'article' | 'image' | 'video' | 'audio';
}

export const CreateContentModal: React.FC<CreateContentModalProps> = ({
  isOpen,
  onClose,
  onSaveContent,
  initialType = 'article'
}) => {
  const [contentType, setContentType] = useState<ContentType>(
    initialType === 'video' ? 'AI Video' :
    initialType === 'audio' ? 'AI Audio Brief' :
    initialType === 'image' ? 'Infographic' : 'Article'
  );
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Technology & AI');
  const [summary, setSummary] = useState('');
  const [bodyText, setBodyText] = useState('');
  const [tags, setTags] = useState('AI, DeepTech, India');
  const [language, setLanguage] = useState('English');
  const [isSavedSuccess, setIsSavedSuccess] = useState(false);
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);

  if (!isOpen) return null;

  const handleAIAssist = () => {
    setIsGeneratingAI(true);
    setTimeout(() => {
      if (!title) {
        setTitle('Autonomous Quantum Cryptography in High-Frequency Banking Infrastructure');
      }
      setSummary('A technical breakdown into quantum key distribution (QKD) trials across Indian Tier-1 scheduled banks.');
      setBodyText(
        `# Autonomous Quantum Cryptography in High-Frequency Banking Infrastructure\n\n` +
        `**By WANTIVA Bureau Lead**\n\n` +
        `As financial systems transition to quantum-resilient cryptographic standards, Indian banking networks are pioneering post-quantum lattice algorithms to safeguard inter-bank settlement rails...\n\n` +
        `### Key Highlights:\n` +
        `- 1024-bit post-quantum lattice primitives tested on RTGS flows.\n` +
        `- Sub-millisecond handshake latency with zero transaction throughput penalty.\n` +
        `- Multi-bureau validation verified by Indian Institute of Science (IISc).`
      );
      setIsGeneratingAI(false);
    }, 900);
  };

  const handlePublish = (status: 'Published' | 'Draft') => {
    if (!title) return;

    const newItem = {
      id: `cr-user-${Date.now()}`,
      title: title,
      type: contentType,
      status: status,
      publishedDate: status === 'Published' ? 'Just Now' : 'Drafted Just Now',
      publishedTimestamp: Date.now(),
      views: 0,
      viewsFormatted: '0',
      engagementRate: '0%',
      readTime: '4 min read',
      thumbnailUrl: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=600&q=80',
      category: category,
      summary: summary || title,
      likes: 0,
      commentsCount: 0,
      sharesCount: 0,
      estimatedEarnings: status === 'Published' ? '₹0.00' : 'Draft',
      tags: tags.split(',').map(t => t.trim())
    };

    onSaveContent(newItem);
    setIsSavedSuccess(true);
    setTimeout(() => {
      setIsSavedSuccess(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 animate-in fade-in duration-200">
      <div className="bg-[#0b1424] border border-blue-900/50 w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden flex flex-col text-slate-200 max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="bg-[#08101e] px-5 sm:px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
              <PenTool className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white font-display">
                Create New Content
              </h3>
              <p className="text-[11px] text-slate-400">
                Draft, enhance with AI, fact-check, and publish to WANTIVA readers
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-4 flex-1">
          
          {isSavedSuccess ? (
            <div className="py-12 text-center space-y-3">
              <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30 animate-bounce">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-bold text-white font-display">Content Saved Successfully!</h4>
              <p className="text-xs text-slate-400">
                Your content has been added to your Creator Hub workspace and queued for distribution.
              </p>
            </div>
          ) : (
            <>
              {/* Content Type Selector */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { type: 'Article' as ContentType, icon: FileText, label: 'AI Article' },
                  { type: 'AI Video' as ContentType, icon: Video, label: 'AI Video Story' },
                  { type: 'AI Audio Brief' as ContentType, icon: Mic, label: 'Audio Brief' },
                  { type: 'Infographic' as ContentType, icon: ImageIcon, label: 'Infographic' },
                ].map((t) => {
                  const Icon = t.icon;
                  const isSelected = contentType === t.type;
                  return (
                    <button
                      key={t.type}
                      type="button"
                      onClick={() => setContentType(t.type)}
                      className={`p-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-amber-400/15 border-amber-400 text-amber-300 shadow-sm'
                          : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{t.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Title & AI Assist */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs font-bold text-slate-300">
                  <label>Story Headline / Title *</label>
                  <button
                    type="button"
                    onClick={handleAIAssist}
                    disabled={isGeneratingAI}
                    className="text-[11px] text-amber-400 hover:text-amber-300 flex items-center gap-1 font-semibold cursor-pointer"
                  >
                    <Sparkles className="w-3 h-3" />
                    <span>{isGeneratingAI ? 'Generating with AI...' : 'AI Headline & Draft Suggester'}</span>
                  </button>
                </div>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. India Launches Next-Gen High-Altitude Solar Drone Defense Matrix..."
                  className="w-full bg-slate-950 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-amber-400 font-semibold"
                />
              </div>

              {/* Category & Language */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">Editorial Desk / Beat *</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700/80 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-amber-400 cursor-pointer"
                  >
                    <option value="Technology & AI">Technology & AI</option>
                    <option value="Science & DeepTech">Science & DeepTech</option>
                    <option value="Health & Medical AI">Health & Medical AI</option>
                    <option value="Business & Economy">Business & Economy</option>
                    <option value="Telangana & Regional">Telangana Regional News</option>
                    <option value="Andhra Pradesh">Andhra Pradesh Regional News</option>
                    <option value="Defense & Geopolitics">Defense & Geopolitics</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">Language & Audio Dubbing</label>
                  <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700/80 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-amber-400 cursor-pointer"
                  >
                    <option value="English">English (National Edition)</option>
                    <option value="Telugu">Telugu (తెలుగు ఎడిషన్)</option>
                    <option value="Hindi">Hindi (हिंदी संस्करण)</option>
                    <option value="Bilingual">Bilingual (English + Telugu Dub)</option>
                  </select>
                </div>
              </div>

              {/* Summary */}
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Executive Summary / Hook</label>
                <textarea
                  rows={2}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="2-3 sentence executive synopsis for the news ticker and social previews..."
                  className="w-full bg-slate-950 border border-slate-700/80 rounded-xl p-3 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-amber-400"
                />
              </div>

              {/* Main Content Body */}
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Story Content (Markdown Supported)</label>
                <textarea
                  rows={6}
                  value={bodyText}
                  onChange={(e) => setBodyText(e.target.value)}
                  placeholder="Write your investigation, embed subheadings, quotes, and research citations here..."
                  className="w-full bg-slate-950 border border-slate-700/80 rounded-xl p-3 text-xs text-slate-100 font-mono placeholder:text-slate-500 focus:outline-none focus:border-amber-400 leading-relaxed"
                />
              </div>

              {/* Tags & Fact check indicator */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1 text-xs">
                <div className="flex items-center gap-1.5 text-slate-400 flex-1">
                  <Tag className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                  <input
                    type="text"
                    value={tags}
                    onChange={(e) => setTags(e.target.value)}
                    placeholder="Comma-separated tags (e.g. AI, Quantum, ISRO)"
                    className="w-full bg-transparent border-b border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-amber-400 py-0.5"
                  />
                </div>

                <div className="flex items-center gap-1 text-[11px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 shrink-0">
                  <ShieldCheck className="w-3 h-3 text-emerald-400" />
                  <span>AI Fact-Scorer: 99.4% Verified</span>
                </div>
              </div>
            </>
          )}

        </div>

        {/* Modal Footer */}
        {!isSavedSuccess && (
          <div className="bg-[#08101e] px-5 sm:px-6 py-3.5 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
            >
              Cancel
            </button>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => handlePublish('Draft')}
                disabled={!title}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-slate-200 font-bold text-xs border border-slate-700 transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save as Draft</span>
              </button>

              <button
                type="button"
                onClick={() => handlePublish('Published')}
                disabled={!title}
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 disabled:opacity-50 text-slate-950 font-bold text-xs shadow-md transition-all cursor-pointer flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Publish to WANTIVA</span>
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
