import React, { useState } from 'react';
import {
  Share2,
  Sparkles,
  Copy,
  Check,
  BookmarkPlus,
  RefreshCw,
  Globe,
  Youtube,
  Instagram,
  Twitter,
  Linkedin,
  Facebook,
  AlertCircle
} from 'lucide-react';
import {
  GenerateSocialRequest,
  GeneratedSocialResult,
  SocialPlatform,
  StudioCreationItem
} from '../../types/aiStudio';
import { generateStudioSocial, saveStudioCreation } from '../../services/aiStudioClient';

interface SocialMediaCreatorToolProps {
  onSaveToCreations?: (creation: StudioCreationItem) => void;
}

const PLATFORM_OPTIONS: { id: SocialPlatform; label: string; icon: React.ReactNode; color: string }[] = [
  { id: 'twitter', label: 'X (Twitter)', icon: <Twitter className="w-4 h-4" />, color: 'text-sky-400' },
  { id: 'instagram', label: 'Instagram', icon: <Instagram className="w-4 h-4" />, color: 'text-pink-400' },
  { id: 'youtube', label: 'YouTube', icon: <Youtube className="w-4 h-4" />, color: 'text-red-400' },
  { id: 'linkedin', label: 'LinkedIn', icon: <Linkedin className="w-4 h-4" />, color: 'text-blue-400' },
  { id: 'facebook', label: 'Facebook', icon: <Facebook className="w-4 h-4" />, color: 'text-indigo-400' }
];

const PRESETS = [
  'Telangana Bharat Semiconductor Hub in Hyderabad: Global Tech Partnerships & Economic Boost',
  'ISRO Gaganyaan Mission 2026: India’s Sovereign Human Spaceflight Milestone',
  'National AI Mission & GPU Supercomputing Centers Across Indian Universities'
];

export const SocialMediaCreatorTool: React.FC<SocialMediaCreatorToolProps> = ({ onSaveToCreations }) => {
  const [topic, setTopic] = useState('');
  const [platforms, setPlatforms] = useState<SocialPlatform[]>(['twitter', 'instagram', 'youtube', 'linkedin']);
  const [targetAudience, setTargetAudience] = useState('Tech professionals, digital creators and informed citizens');
  const [language, setLanguage] = useState<'en' | 'te' | 'hi'>('en');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<GeneratedSocialResult | null>(null);
  const [activeTab, setActiveTab] = useState<SocialPlatform>('twitter');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const togglePlatform = (p: SocialPlatform) => {
    if (platforms.includes(p)) {
      if (platforms.length === 1) return; // Keep at least one
      setPlatforms(platforms.filter((item) => item !== p));
    } else {
      setPlatforms([...platforms, p]);
    }
  };

  const handleGenerate = async (overrideTopic?: string) => {
    const textToUse = overrideTopic || topic;
    if (!textToUse.trim()) {
      setError('Please provide a topic or paste an article.');
      return;
    }

    setIsGenerating(true);
    setError(null);
    setSavedSuccess(false);

    try {
      const payload: GenerateSocialRequest = {
        topicOrArticle: textToUse.trim(),
        platforms,
        targetAudience: targetAudience.trim(),
        language,
        includeHashtags: true
      };

      const res = await generateStudioSocial(payload);
      setResult(res);
      // Set active tab to first available platform
      if (platforms.length > 0 && platforms[0]) {
        setActiveTab(platforms[0]);
      }
    } catch (err: any) {
      console.error('Social campaign generation error:', err);
      setError(err.message || 'Social campaign generation failed.');
    } finally {
      setIsGenerating(false);
    }
  };

  const copyText = (textToCopy: string, key: string) => {
    navigator.clipboard.writeText(textToCopy);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleSaveToCreations = async () => {
    if (!result) return;
    try {
      const item: StudioCreationItem = {
        id: result.id,
        type: 'social-creator',
        title: result.topic.slice(0, 60),
        summary: `Social Distribution: ${platforms.join(', ')} • Lang: ${result.language}`,
        tags: [...platforms, 'Social Media', 'WANTIVA Studio'],
        createdAt: result.createdAt,
        updatedAt: new Date().toISOString(),
        data: {
          type: 'social',
          result
        }
      };
      await saveStudioCreation(item);
      setSavedSuccess(true);
      if (onSaveToCreations) onSaveToCreations(item);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (err) {
      console.error('Error saving social creation:', err);
    }
  };

  return (
    <div id="social-media-creator-tool" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Column: Form Controls */}
      <div className="lg:col-span-5 space-y-6">
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl backdrop-blur-md">
          {/* Header */}
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-700 flex items-center justify-center text-white font-bold shadow-lg shadow-blue-500/20">
              <Share2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                AI Social Media Creator
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-400 font-semibold border border-blue-500/30">
                  Multi-Platform
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Generate tailored distribution campaigns for YouTube, Instagram, X, LinkedIn & Facebook.
              </p>
            </div>
          </div>

          {/* Inspiration Presets */}
          <div className="mb-4">
            <div className="flex items-center gap-1.5 text-xs text-blue-400 font-medium mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Trending Campaign Presets:</span>
            </div>
            <div className="space-y-1.5">
              {PRESETS.map((p, idx) => (
                <button
                  key={idx}
                  id={`soc-preset-${idx}`}
                  onClick={() => setTopic(p)}
                  className="w-full text-left text-xs bg-slate-800/80 hover:bg-slate-750 text-slate-300 hover:text-white p-2 rounded-lg border border-slate-700/60 hover:border-blue-500/40 transition-all line-clamp-1"
                >
                  🚀 {p}
                </button>
              ))}
            </div>
          </div>

          {/* Topic / Article Input */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
              Topic, News Summary or Article <span className="text-blue-400">*</span>
            </label>
            <textarea
              id="soc-topic-input"
              rows={4}
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Paste article text or enter key talking points for the social distribution campaign..."
              className="w-full bg-slate-950/90 border border-slate-700/80 focus:border-blue-500 rounded-xl p-3.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500/50 transition-all resize-none shadow-inner"
            />
          </div>

          {/* Target Platforms */}
          <div className="mt-4">
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Select Target Distribution Channels
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {PLATFORM_OPTIONS.map((p) => {
                const isSelected = platforms.includes(p.id);
                return (
                  <button
                    key={p.id}
                    id={`soc-plat-${p.id}`}
                    onClick={() => togglePlatform(p.id)}
                    className={`p-2.5 rounded-xl border text-xs flex items-center gap-2 transition-all ${
                      isSelected
                        ? 'bg-blue-500/20 border-blue-500 text-white font-bold shadow-sm'
                        : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <span className={p.color}>{p.icon}</span>
                    <span>{p.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Target Audience & Language */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                Target Audience
              </label>
              <input
                id="soc-audience-input"
                type="text"
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                className="w-full bg-slate-950/90 border border-slate-700/80 focus:border-blue-500 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                Language
              </label>
              <select
                id="soc-lang-select"
                value={language}
                onChange={(e) => setLanguage(e.target.value as any)}
                className="w-full bg-slate-950/90 border border-slate-700/80 focus:border-blue-500 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none"
              >
                <option value="en">English (Global)</option>
                <option value="te">తెలుగు (Telugu)</option>
                <option value="hi">हिन्दी (Hindi)</option>
              </select>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="mt-4 p-3 bg-red-950/40 border border-red-800/60 rounded-xl flex items-start gap-2.5 text-xs text-red-300">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Generate Button */}
          <div className="mt-6">
            <button
              id="soc-generate-submit-btn"
              onClick={() => handleGenerate()}
              disabled={isGenerating || !topic.trim()}
              className="w-full bg-gradient-to-r from-blue-500 via-indigo-600 to-blue-700 hover:from-blue-400 hover:to-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2.5 transition-all text-sm uppercase tracking-wider"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-white" />
                  <span>Synthesizing Multi-Platform Campaign...</span>
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4 text-white" />
                  <span>Generate Social Campaign</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Right Column: Platform Tabs & Output */}
      <div className="lg:col-span-7">
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl backdrop-blur-md min-h-[580px] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Share2 className="w-4 h-4 text-blue-400" />
                Campaign Distribution Packs
              </h3>
            </div>

            {/* Main Content */}
            {isGenerating ? (
              <div className="w-full min-h-[400px] bg-slate-950/80 rounded-xl border border-slate-800 flex flex-col items-center justify-center p-8 text-center space-y-4">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full border-2 border-blue-500/20 border-t-blue-500 animate-spin" />
                  <Sparkles className="w-6 h-6 text-blue-400 absolute inset-0 m-auto animate-pulse" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Synthesizing Social Distribution Engine</h4>
                  <p className="text-xs text-slate-400 mt-1 max-w-sm">
                    Formatting hooks, hashtags, reel scripts, threads and executive summaries...
                  </p>
                </div>
              </div>
            ) : result ? (
              <div className="space-y-4">
                {/* Platform Switcher Tabs */}
                <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-3">
                  {platforms.map((pId) => {
                    const opt = PLATFORM_OPTIONS.find((p) => p.id === pId);
                    if (!opt) return null;
                    const isSelected = activeTab === pId;
                    return (
                      <button
                        key={pId}
                        id={`soc-tab-${pId}`}
                        onClick={() => setActiveTab(pId)}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                          isSelected
                            ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                            : 'bg-slate-950/80 text-slate-400 hover:text-slate-200 border border-slate-800'
                        }`}
                      >
                        <span className={isSelected ? 'text-white' : opt.color}>{opt.icon}</span>
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Tab 1: X (Twitter) */}
                {activeTab === 'twitter' && result.packs.twitter && (
                  <div className="space-y-4 max-h-[440px] overflow-y-auto pr-1 custom-scrollbar">
                    <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-sky-400">Viral Hook Tweet:</span>
                        <button
                          onClick={() => copyText(result.packs.twitter!.hookTweet, 'tw-hook')}
                          className="text-[11px] px-2 py-1 bg-slate-800 text-slate-300 rounded hover:bg-slate-700"
                        >
                          {copiedKey === 'tw-hook' ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                      <p className="text-xs text-slate-200 font-mono">{result.packs.twitter.hookTweet}</p>
                    </div>

                    <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-200">5-Part Thread Breakdown:</span>
                        <button
                          onClick={() => copyText(result.packs.twitter!.thread.join('\n\n'), 'tw-thread')}
                          className="text-[11px] px-2 py-1 bg-slate-800 text-slate-300 rounded hover:bg-slate-700"
                        >
                          {copiedKey === 'tw-thread' ? 'Copied Thread' : 'Copy All'}
                        </button>
                      </div>
                      <div className="space-y-2">
                        {result.packs.twitter.thread.map((tweet, tIdx) => (
                          <div key={tIdx} className="p-2.5 bg-slate-900/60 rounded-lg border border-slate-800/80 text-xs text-slate-300">
                            {tweet}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Tab 2: Instagram */}
                {activeTab === 'instagram' && result.packs.instagram && (
                  <div className="space-y-4 max-h-[440px] overflow-y-auto pr-1 custom-scrollbar">
                    <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-pink-400">Reels / Shorts Script:</span>
                        <button
                          onClick={() => copyText(result.packs.instagram!.reelScript, 'ig-reel')}
                          className="text-[11px] px-2 py-1 bg-slate-800 text-slate-300 rounded hover:bg-slate-700"
                        >
                          {copiedKey === 'ig-reel' ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                      <p className="text-xs text-slate-200 whitespace-pre-line leading-relaxed">
                        {result.packs.instagram.reelScript}
                      </p>
                    </div>

                    <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-200">Post Caption:</span>
                        <button
                          onClick={() => copyText(result.packs.instagram!.caption, 'ig-cap')}
                          className="text-[11px] px-2 py-1 bg-slate-800 text-slate-300 rounded hover:bg-slate-700"
                        >
                          {copiedKey === 'ig-cap' ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                      <p className="text-xs text-slate-300 whitespace-pre-line">
                        {result.packs.instagram.caption}
                      </p>
                    </div>

                    <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3 flex flex-wrap gap-1 text-xs">
                      {result.packs.instagram.hashtags.map((tag, idx) => (
                        <span key={idx} className="text-pink-400 font-mono text-[11px] bg-pink-950/20 px-2 py-0.5 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tab 3: YouTube */}
                {activeTab === 'youtube' && result.packs.youtube && (
                  <div className="space-y-4 max-h-[440px] overflow-y-auto pr-1 custom-scrollbar">
                    <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4 space-y-2">
                      <span className="text-xs font-bold text-red-400 block">High-CTR Title Options:</span>
                      <ul className="space-y-1 text-xs text-slate-200">
                        {result.packs.youtube.titleOptions.map((title, idx) => (
                          <li key={idx} className="flex items-center justify-between p-2 bg-slate-900 rounded">
                            <span>{title}</span>
                            <button
                              onClick={() => copyText(title, `yt-t-${idx}`)}
                              className="text-[10px] px-1.5 py-0.5 bg-slate-800 text-slate-300 rounded"
                            >
                              {copiedKey === `yt-t-${idx}` ? 'Copied' : 'Copy'}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-200">SEO Description:</span>
                        <button
                          onClick={() => copyText(result.packs.youtube!.description, 'yt-desc')}
                          className="text-[11px] px-2 py-1 bg-slate-800 text-slate-300 rounded hover:bg-slate-700"
                        >
                          {copiedKey === 'yt-desc' ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                      <p className="text-xs text-slate-300 whitespace-pre-line leading-relaxed">
                        {result.packs.youtube.description}
                      </p>
                    </div>

                    {result.packs.youtube.chapters && (
                      <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-3 text-xs space-y-1 font-mono text-slate-300">
                        <span className="text-slate-400 font-sans font-bold block mb-1">Video Chapters:</span>
                        {result.packs.youtube.chapters.map((ch, idx) => (
                          <div key={idx}>{ch}</div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Tab 4: LinkedIn */}
                {activeTab === 'linkedin' && result.packs.linkedin && (
                  <div className="space-y-4 max-h-[440px] overflow-y-auto pr-1 custom-scrollbar">
                    <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-blue-400">Executive Thought Leadership Post:</span>
                        <button
                          onClick={() => copyText(result.packs.linkedin!.executiveSummary, 'li-post')}
                          className="text-[11px] px-2 py-1 bg-slate-800 text-slate-300 rounded hover:bg-slate-700"
                        >
                          {copiedKey === 'li-post' ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                      <p className="text-xs text-slate-200 whitespace-pre-line leading-relaxed">
                        {result.packs.linkedin.executiveSummary}
                      </p>

                      <div className="pt-2 border-t border-slate-800 space-y-1">
                        <span className="text-slate-400 font-bold text-[11px] block">Key Strategic Takeaways:</span>
                        {result.packs.linkedin.industryTakeaways?.map((t, idx) => (
                          <div key={idx} className="text-xs text-slate-300 flex items-start gap-1.5">
                            <span className="text-blue-400">•</span>
                            <span>{t}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="w-full min-h-[400px] bg-slate-950/40 rounded-xl border border-dashed border-slate-800 flex flex-col items-center justify-center p-8 text-center space-y-3">
                <div className="w-14 h-14 rounded-2xl bg-slate-900 flex items-center justify-center text-slate-600 border border-slate-800">
                  <Share2 className="w-7 h-7" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-semibold text-slate-300">No Campaign Generated Yet</h4>
                  <p className="text-xs text-slate-500 max-w-xs">
                    Paste your content or select a trending topic, choose your target platforms, then click generate.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Action Toolbar */}
          {result && (
            <div className="mt-6 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <button
                id="soc-regenerate-btn"
                onClick={() => handleGenerate()}
                disabled={isGenerating}
                className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-750 text-slate-200 hover:text-white rounded-xl text-xs font-semibold border border-slate-700 transition-all"
              >
                <RefreshCw className="w-3.5 h-3.5 text-blue-400" />
                Regenerate Campaign
              </button>

              <div className="flex items-center gap-2">
                <button
                  id="soc-save-creations-btn"
                  onClick={handleSaveToCreations}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                    savedSuccess
                      ? 'bg-emerald-950/60 border-emerald-600 text-emerald-300'
                      : 'bg-slate-800 hover:bg-slate-750 text-slate-200 hover:text-white border-slate-700'
                  }`}
                >
                  {savedSuccess ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <BookmarkPlus className="w-3.5 h-3.5 text-blue-400" />}
                  {savedSuccess ? 'Saved to Creations' : 'Save Project'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
