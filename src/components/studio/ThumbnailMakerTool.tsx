import React, { useState } from 'react';
import {
  Layers,
  Sparkles,
  Download,
  BookmarkPlus,
  RefreshCw,
  TrendingUp,
  Check,
  Palette,
  AlertCircle,
  Maximize2
} from 'lucide-react';
import {
  GenerateThumbnailRequest,
  GeneratedThumbnailResult,
  ThumbnailPlatform,
  ThumbnailStyle,
  StudioCreationItem
} from '../../types/aiStudio';
import { generateStudioThumbnail, saveStudioCreation } from '../../services/aiStudioClient';

interface ThumbnailMakerToolProps {
  onSaveToCreations?: (creation: StudioCreationItem) => void;
}

const THUMBNAIL_STYLES: { id: ThumbnailStyle; label: string; desc: string }[] = [
  { id: 'high-contrast-bold', label: 'High Contrast Bold', desc: 'Maximum CTR typography with dark punchy backdrop' },
  { id: 'breaking-news-alert', label: 'Breaking News Alert', desc: 'Urgent red/amber banner graphics' },
  { id: 'click-magnet-glow', label: 'Click Magnet Glow', desc: 'Neon gradient borders & vibrant focal subjects' },
  { id: 'cinematic-editorial', label: 'Cinematic Editorial', desc: 'Sophisticated documentary typography' },
  { id: 'minimal-modern', label: 'Minimal Modern', desc: 'Clean negative space with luxury sans-serif font' }
];

const PLATFORMS: { id: ThumbnailPlatform; label: string; aspect: string }[] = [
  { id: 'youtube-16-9', label: 'YouTube (16:9 - 1280x720)', aspect: '16/9' },
  { id: 'instagram-1-1', label: 'Instagram (1:1 - 1080x1080)', aspect: '1/1' },
  { id: 'reels-9-16', label: 'Reels / Shorts (9:16)', aspect: '9/16' },
  { id: 'news-header', label: 'News Hero Header', aspect: '21/9' }
];

const THUMBNAIL_PRESETS = [
  'INDIA AI MISSION: Sovereign Supercomputers Changing the World',
  'THE TRUTH ABOUT HYDERABAD TECH BOOM (Behind the Scenes)',
  'HOW ISRO BUILT THE WORLD’S CHEAPEST MOON & MARS FLEET',
  'DIGITAL RUPEE 2026: Why Physical Cash is Disappearing'
];

export const ThumbnailMakerTool: React.FC<ThumbnailMakerToolProps> = ({ onSaveToCreations }) => {
  const [videoTitle, setVideoTitle] = useState('');
  const [style, setStyle] = useState<ThumbnailStyle>('high-contrast-bold');
  const [platform, setPlatform] = useState<ThumbnailPlatform>('youtube-16-9');
  const [badgeText, setBadgeText] = useState('BREAKING');
  const [customHeadline, setCustomHeadline] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<GeneratedThumbnailResult | null>(null);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleGenerate = async (overrideTitle?: string) => {
    const textToUse = overrideTitle || videoTitle;
    if (!textToUse.trim()) {
      setError('Please enter a video title or topic.');
      return;
    }

    setIsGenerating(true);
    setError(null);
    setSavedSuccess(false);

    try {
      const payload: GenerateThumbnailRequest = {
        videoTitle: textToUse.trim(),
        topic: textToUse.trim(),
        platform,
        style,
        primaryBadgeText: badgeText.trim() || undefined,
        customHeadline: customHeadline.trim() || undefined
      };

      const res = await generateStudioThumbnail(payload);
      setResult(res);
    } catch (err: any) {
      console.error('Thumbnail generation error:', err);
      setError(err.message || 'Thumbnail creation failed.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveToCreations = async () => {
    if (!result) return;
    try {
      const item: StudioCreationItem = {
        id: result.id,
        type: 'thumbnail-maker',
        title: result.videoTitle.slice(0, 60),
        summary: `Style: ${result.layout.badgeText} • CTR Est: ${result.ctrScoreEstimated}%`,
        previewUrl: result.thumbnailImageUrl,
        tags: [result.layout.badgeText, 'Thumbnail', 'WANTIVA Studio'],
        createdAt: result.createdAt,
        updatedAt: new Date().toISOString(),
        data: {
          type: 'thumbnail',
          result
        }
      };
      await saveStudioCreation(item);
      setSavedSuccess(true);
      if (onSaveToCreations) onSaveToCreations(item);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (err) {
      console.error('Error saving thumbnail creation:', err);
    }
  };

  const handleDownload = () => {
    if (!result) return;
    const link = document.createElement('a');
    link.href = result.thumbnailImageUrl;
    link.download = `wantiva-thumbnail-${result.id}.svg`;
    link.click();
  };

  return (
    <div id="thumbnail-maker-tool" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Column: Configuration */}
      <div className="lg:col-span-5 space-y-6">
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl backdrop-blur-md">
          {/* Header */}
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 to-red-700 flex items-center justify-center text-white font-bold shadow-lg shadow-rose-500/20">
              <Layers className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                AI Thumbnail Studio
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-400 font-semibold border border-rose-500/30">
                  CTR Optimizer
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                High-CTR thumbnail graphics, badge placement & viral title formulas.
              </p>
            </div>
          </div>

          {/* Inspiration Presets */}
          <div className="mb-4">
            <div className="flex items-center gap-1.5 text-xs text-rose-400 font-medium mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Viral Topic Presets:</span>
            </div>
            <div className="space-y-1.5">
              {THUMBNAIL_PRESETS.map((p, idx) => (
                <button
                  key={idx}
                  id={`thm-preset-${idx}`}
                  onClick={() => setVideoTitle(p)}
                  className="w-full text-left text-xs bg-slate-800/80 hover:bg-slate-750 text-slate-300 hover:text-white p-2 rounded-lg border border-slate-700/60 hover:border-rose-500/40 transition-all line-clamp-1"
                >
                  ⚡ {p}
                </button>
              ))}
            </div>
          </div>

          {/* Title Input */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
              Video / Content Title <span className="text-rose-400">*</span>
            </label>
            <input
              id="thm-title-input"
              type="text"
              value={videoTitle}
              onChange={(e) => setVideoTitle(e.target.value)}
              placeholder="e.g. Sovereign AI Revolution in India 2026"
              className="w-full bg-slate-950/90 border border-slate-700/80 focus:border-rose-500 rounded-xl px-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-rose-500/50 transition-all"
            />
          </div>

          {/* Badge & Custom Headline */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                Badge / Tag Text
              </label>
              <input
                id="thm-badge-input"
                type="text"
                value={badgeText}
                onChange={(e) => setBadgeText(e.target.value)}
                placeholder="e.g. BREAKING, EXCLUSIVE"
                className="w-full bg-slate-950/90 border border-slate-700/80 focus:border-rose-500 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">
                Headline Text Override
              </label>
              <input
                id="thm-headline-input"
                type="text"
                value={customHeadline}
                onChange={(e) => setCustomHeadline(e.target.value)}
                placeholder="Leave blank for AI auto-formula"
                className="w-full bg-slate-950/90 border border-slate-700/80 focus:border-rose-500 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none"
              />
            </div>
          </div>

          {/* Style Selector */}
          <div className="mt-4">
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Visual Graphic Style
            </label>
            <div className="space-y-1.5">
              {THUMBNAIL_STYLES.map((s) => {
                const isSelected = style === s.id;
                return (
                  <button
                    key={s.id}
                    id={`thm-style-${s.id}`}
                    onClick={() => setStyle(s.id)}
                    className={`w-full text-left p-2.5 rounded-xl border text-xs transition-all flex items-center justify-between ${
                      isSelected
                        ? 'bg-rose-500/20 border-rose-500 text-white font-semibold shadow-sm'
                        : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <div>
                      <span className="font-bold text-slate-200 block">{s.label}</span>
                      <span className="text-[11px] text-slate-400">{s.desc}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Platform Selector */}
          <div className="mt-4">
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Target Distribution Platform
            </label>
            <div className="grid grid-cols-2 gap-2">
              {PLATFORMS.map((p) => {
                const isSelected = platform === p.id;
                return (
                  <button
                    key={p.id}
                    id={`thm-plat-${p.id}`}
                    onClick={() => setPlatform(p.id)}
                    className={`p-2 rounded-xl border text-xs text-center transition-all ${
                      isSelected
                        ? 'bg-rose-500/20 border-rose-500 text-rose-300 font-bold'
                        : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {p.label}
                  </button>
                );
              })}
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
              id="thm-generate-submit-btn"
              onClick={() => handleGenerate()}
              disabled={isGenerating || !videoTitle.trim()}
              className="w-full bg-gradient-to-r from-rose-500 via-red-600 to-rose-700 hover:from-rose-400 hover:to-red-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-rose-500/25 flex items-center justify-center gap-2.5 transition-all text-sm uppercase tracking-wider"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-white" />
                  <span>Synthesizing High-CTR Graphics...</span>
                </>
              ) : (
                <>
                  <Layers className="w-4 h-4 text-white" />
                  <span>Generate Thumbnail</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Right Column: Visual Preview, CTR Score & Suggested Title Formulas */}
      <div className="lg:col-span-7">
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl backdrop-blur-md min-h-[580px] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Layers className="w-4 h-4 text-rose-400" />
                Thumbnail Graphic Canvas
              </h3>
              {result && (
                <div className="flex items-center gap-2">
                  <span className="text-[11px] px-2.5 py-1 bg-emerald-500/20 text-emerald-400 rounded-full border border-emerald-500/30 flex items-center gap-1 font-bold">
                    <TrendingUp className="w-3.5 h-3.5" />
                    Est. CTR: {result.ctrScoreEstimated}%
                  </span>
                </div>
              )}
            </div>

            {/* Main Stage */}
            {isGenerating ? (
              <div className="w-full aspect-video bg-slate-950/80 rounded-xl border border-slate-800 flex flex-col items-center justify-center p-8 text-center space-y-4">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full border-2 border-rose-500/20 border-t-rose-500 animate-spin" />
                  <Sparkles className="w-6 h-6 text-rose-400 absolute inset-0 m-auto animate-pulse" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Synthesizing High-Contrast Graphic</h4>
                  <p className="text-xs text-slate-400 mt-1 max-w-sm">
                    Optimizing color gamut, typography hierarchy, and visual badge placement...
                  </p>
                </div>
              </div>
            ) : result ? (
              <div className="space-y-6">
                {/* Visual Thumbnail Rendering */}
                <div className="relative group bg-slate-950 rounded-xl overflow-hidden border border-slate-800 shadow-2xl">
                  <img
                    id="generated-thumbnail-view"
                    src={result.thumbnailImageUrl}
                    alt={result.videoTitle}
                    className="w-full aspect-video object-contain rounded-xl"
                  />
                  {/* Download on hover */}
                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-950/80 backdrop-blur-md p-1.5 rounded-lg border border-slate-700">
                    <button
                      onClick={handleDownload}
                      className="p-1.5 text-slate-300 hover:text-white rounded hover:bg-slate-800 transition-colors"
                      title="Download SVG"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* AI High-CTR Title Formulas */}
                {result.titleVariants && result.titleVariants.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-rose-400" />
                      High-CTR Title Pairings Recommended by AI
                    </h4>
                    <div className="space-y-2">
                      {result.titleVariants.map((variant, idx) => (
                        <div
                          key={idx}
                          className="bg-slate-950/60 border border-slate-800 rounded-xl p-3 flex items-center justify-between text-xs text-slate-200 hover:border-slate-700 transition-colors"
                        >
                          <span className="font-medium">"{variant}"</span>
                          <button
                            onClick={() => {
                              navigator.clipboard.writeText(variant);
                            }}
                            className="text-[11px] px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded border border-slate-700"
                          >
                            Copy
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="w-full aspect-video bg-slate-950/40 rounded-xl border border-dashed border-slate-800 flex flex-col items-center justify-center p-8 text-center space-y-3">
                <div className="w-14 h-14 rounded-2xl bg-slate-900 flex items-center justify-center text-slate-600 border border-slate-800">
                  <Layers className="w-7 h-7" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-semibold text-slate-300">No Thumbnail Generated Yet</h4>
                  <p className="text-xs text-slate-500 max-w-xs">
                    Type your video title, select your graphic style and badge, then click generate.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Action Toolbar */}
          {result && (
            <div className="mt-6 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <button
                id="thm-regenerate-btn"
                onClick={() => handleGenerate()}
                disabled={isGenerating}
                className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-750 text-slate-200 hover:text-white rounded-xl text-xs font-semibold border border-slate-700 transition-all"
              >
                <RefreshCw className="w-3.5 h-3.5 text-rose-400" />
                Regenerate Layout
              </button>

              <div className="flex items-center gap-2">
                <button
                  id="thm-save-creations-btn"
                  onClick={handleSaveToCreations}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                    savedSuccess
                      ? 'bg-emerald-950/60 border-emerald-600 text-emerald-300'
                      : 'bg-slate-800 hover:bg-slate-750 text-slate-200 hover:text-white border-slate-700'
                  }`}
                >
                  {savedSuccess ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <BookmarkPlus className="w-3.5 h-3.5 text-rose-400" />}
                  {savedSuccess ? 'Saved to Creations' : 'Save Project'}
                </button>

                <button
                  id="thm-download-btn"
                  onClick={handleDownload}
                  className="flex items-center gap-2 px-4 py-2 bg-rose-500 hover:bg-rose-400 text-white rounded-xl text-xs font-bold shadow-md shadow-rose-500/20 transition-all"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download 1280x720
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
