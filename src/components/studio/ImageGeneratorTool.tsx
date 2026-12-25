import React, { useState } from 'react';
import {
  Sparkles,
  Image as ImageIcon,
  Download,
  Copy,
  Check,
  RefreshCw,
  BookmarkPlus,
  SlidersHorizontal,
  Wand2,
  Maximize2,
  Palette,
  AlertCircle
} from 'lucide-react';
import {
  GenerateImageRequest,
  GeneratedImageResult,
  ImageAspectRatio,
  ImageStyle,
  StudioCreationItem
} from '../../types/aiStudio';
import { generateAIImage, saveCreationToStore } from '../../services/aiService';

interface ImageGeneratorToolProps {
  onSaveToCreations?: (creation: StudioCreationItem) => void;
}

const STYLE_OPTIONS: { id: ImageStyle; label: string; desc: string }[] = [
  { id: 'cinematic-news', label: 'Cinematic News', desc: 'Dramatic studio lighting & photojournalism' },
  { id: 'photorealistic', label: 'Photorealistic', desc: '8K ultra-detailed lifelike capture' },
  { id: '3d-render', label: '3D Render', desc: 'Octane render, glossy materials & volumetric light' },
  { id: 'digital-art', label: 'Digital Art', desc: 'Conceptual illustration with vivid colors' },
  { id: 'anime', label: 'Anime / Manga', desc: 'Shinkai-inspired aesthetic & vibrant skies' },
  { id: 'minimalist-vector', label: 'Minimalist Vector', desc: 'Clean vector graphics for modern UI' },
  { id: 'vintage-editorial', label: 'Vintage Editorial', desc: 'Classic film grain & warm analog tones' }
];

const ASPECT_RATIOS: { id: ImageAspectRatio; label: string; ratio: string; iconSize: string }[] = [
  { id: '16:9', label: '16:9 Landscape', ratio: '16/9', iconSize: 'w-6 h-3.5' },
  { id: '1:1', label: '1:1 Square', ratio: '1/1', iconSize: 'w-4.5 h-4.5' },
  { id: '9:16', label: '9:16 Story / Reel', ratio: '9/16', iconSize: 'w-3 h-5.5' },
  { id: '4:5', label: '4:5 Portrait', ratio: '4/5', iconSize: 'w-4 h-5' },
  { id: '4:3', label: '4:3 Standard', ratio: '4/3', iconSize: 'w-5 h-4' }
];

const PROMPT_PRESETS = [
  'Futuristic AI supercomputing cluster in Hyderabad HITEC City with amber ambient neon glow',
  'ISRO next-generation lunar exploration module with Earth rising in ultra-high resolution',
  'State-of-the-art newsroom broadcast desk with holographic charts and sovereign data analytics',
  'Hyper-realistic portrait of an Indian deep-tech startup founder in a modern glass office at dusk',
  'Semiconductor manufacturing cleanroom in India with automated robotic precision arms and laser illumination'
];

export const ImageGeneratorTool: React.FC<ImageGeneratorToolProps> = ({ onSaveToCreations }) => {
  const [prompt, setPrompt] = useState('');
  const [style, setStyle] = useState<ImageStyle>('cinematic-news');
  const [aspectRatio, setAspectRatio] = useState<ImageAspectRatio>('16:9');
  const [negativePrompt, setNegativePrompt] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<GeneratedImageResult | null>(null);
  const [copied, setCopied] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);

  const handleGenerate = async (overridePrompt?: string) => {
    const textToUse = overridePrompt || prompt;
    if (!textToUse.trim()) {
      setError('Please enter a prompt to generate an image.');
      return;
    }

    setIsGenerating(true);
    setError(null);
    setSavedSuccess(false);

    try {
      const payload: GenerateImageRequest = {
        prompt: textToUse.trim(),
        style,
        aspectRatio,
        negativePrompt: negativePrompt.trim() || undefined
      };
      const res = await generateAIImage(payload);
      setResult(res);
    } catch (err: any) {
      console.error('Image generation error:', err);
      setError(err.message || 'Image generation failed. Please check network connectivity.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyPrompt = () => {
    if (!result) return;
    navigator.clipboard.writeText(result.prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveToCreations = async () => {
    if (!result) return;
    try {
      const item: StudioCreationItem = {
        id: result.id,
        type: 'image-generator',
        title: result.originalPrompt.slice(0, 60),
        summary: `Style: ${result.style} • Aspect: ${result.aspectRatio}`,
        previewUrl: result.imageUrl,
        tags: [result.style, result.aspectRatio, 'AI Image', 'WANTIVA Studio'],
        createdAt: result.createdAt,
        updatedAt: new Date().toISOString(),
        data: {
          type: 'image',
          result
        }
      };
      await saveCreationToStore(item);
      setSavedSuccess(true);
      if (onSaveToCreations) onSaveToCreations(item);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (err) {
      console.error('Error saving image creation:', err);
    }
  };

  const handleDownload = () => {
    if (!result) return;
    const link = document.createElement('a');
    link.href = result.imageUrl;
    link.download = `wantiva-${result.style}-${Date.now()}.${result.imageUrl.startsWith('data:image/svg') ? 'svg' : 'png'}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div id="image-generator-tool" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Column: Prompting & Controls */}
      <div className="lg:col-span-6 space-y-6">
        {/* Tool Header Card */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl backdrop-blur-md">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-slate-950 font-bold shadow-lg shadow-amber-500/20">
              <ImageIcon className="w-5 h-5 text-slate-950" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                AI Image Studio
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 font-semibold border border-amber-500/30">
                  gemini-3.1-flash-image
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Text-to-image synthesis with photographic composition, camera lighting & aspect controls.
              </p>
            </div>
          </div>

          {/* Inspiration Presets */}
          <div className="mt-4 pt-4 border-t border-slate-800">
            <div className="flex items-center gap-1.5 text-xs text-amber-400 font-medium mb-2.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Prompt Inspiration Presets:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {PROMPT_PRESETS.map((p, idx) => (
                <button
                  key={idx}
                  id={`img-preset-${idx}`}
                  onClick={() => {
                    setPrompt(p);
                  }}
                  className="text-left text-xs bg-slate-800/80 hover:bg-slate-750 text-slate-300 hover:text-white px-3 py-1.5 rounded-lg border border-slate-700/60 hover:border-amber-500/40 transition-all line-clamp-1 max-w-full"
                >
                  ✨ {p}
                </button>
              ))}
            </div>
          </div>

          {/* Main Prompt Textarea */}
          <div className="mt-5">
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Image Prompt <span className="text-amber-500">*</span>
            </label>
            <textarea
              id="image-prompt-input"
              rows={4}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe the image you want to create in vivid detail (e.g. Ultra-detailed telephoto shot of Hyderabad HITEC City at twilight with rainy reflections and glowing ambient lights)..."
              className="w-full bg-slate-950/90 border border-slate-700/80 focus:border-amber-500 rounded-xl p-4 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-amber-500/50 transition-all resize-none shadow-inner"
            />
          </div>

          {/* Aspect Ratio Selector */}
          <div className="mt-5">
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Aspect Ratio
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {ASPECT_RATIOS.map((ar) => {
                const isSelected = aspectRatio === ar.id;
                return (
                  <button
                    key={ar.id}
                    id={`img-ar-${ar.id.replace(':', '-')}`}
                    onClick={() => setAspectRatio(ar.id)}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border text-xs transition-all ${
                      isSelected
                        ? 'bg-amber-500/15 border-amber-500 text-amber-300 font-bold shadow-md shadow-amber-500/10'
                        : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <div
                      className={`border border-current rounded-sm mb-1.5 ${ar.iconSize} opacity-80`}
                    />
                    <span className="text-[11px] font-mono">{ar.id}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Style Selector */}
          <div className="mt-5">
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2 flex items-center justify-between">
              <span>Aesthetic Style</span>
              <span className="text-slate-500 text-[11px] lowercase">
                {STYLE_OPTIONS.find((s) => s.id === style)?.desc}
              </span>
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {STYLE_OPTIONS.map((s) => {
                const isSelected = style === s.id;
                return (
                  <button
                    key={s.id}
                    id={`img-style-${s.id}`}
                    onClick={() => setStyle(s.id)}
                    className={`text-left p-2.5 rounded-xl border text-xs transition-all ${
                      isSelected
                        ? 'bg-amber-500/15 border-amber-500 text-white font-semibold shadow-sm'
                        : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-1.5">
                      <Palette className={`w-3 h-3 ${isSelected ? 'text-amber-400' : 'text-slate-500'}`} />
                      <span>{s.label}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Advanced Options Accordion */}
          <div className="mt-5 pt-4 border-t border-slate-800/80">
            <button
              id="img-advanced-toggle"
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="flex items-center justify-between w-full text-xs font-semibold text-slate-400 hover:text-slate-200 transition-colors"
            >
              <span className="flex items-center gap-2">
                <SlidersHorizontal className="w-3.5 h-3.5 text-amber-500" />
                Advanced Controls (Negative Prompt & Refinements)
              </span>
              <span>{showAdvanced ? '▲' : '▼'}</span>
            </button>

            {showAdvanced && (
              <div className="mt-3 space-y-3 pt-2">
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">
                    Negative Prompt (Elements to avoid)
                  </label>
                  <input
                    id="img-neg-prompt"
                    type="text"
                    value={negativePrompt}
                    onChange={(e) => setNegativePrompt(e.target.value)}
                    placeholder="e.g. blurry, low quality, watermarks, distorted hands, oversaturated"
                    className="w-full bg-slate-950/80 border border-slate-700/60 focus:border-amber-500 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Error Message */}
          {error && (
            <div className="mt-4 p-3 bg-red-950/40 border border-red-800/60 rounded-xl flex items-start gap-2.5 text-xs text-red-300">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Generate Action Button */}
          <div className="mt-6">
            <button
              id="img-generate-submit-btn"
              onClick={() => handleGenerate()}
              disabled={isGenerating || !prompt.trim()}
              className="w-full bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-400 hover:to-amber-600 disabled:opacity-50 disabled:cursor-not-allowed text-slate-950 font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-amber-500/25 flex items-center justify-center gap-2.5 transition-all text-sm uppercase tracking-wider"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-slate-950" />
                  <span>Synthesizing Image with Gemini Engine...</span>
                </>
              ) : (
                <>
                  <Wand2 className="w-4 h-4 text-slate-950" />
                  <span>Generate Image</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Right Column: Interactive Image Preview & Controls */}
      <div className="lg:col-span-6">
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl backdrop-blur-md min-h-[580px] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500" />
                Image Preview Canvas
              </h3>
              {result && (
                <div className="flex items-center gap-2">
                  <span className="text-[11px] px-2 py-0.5 bg-slate-800 rounded text-slate-300 border border-slate-700">
                    {result.aspectRatio}
                  </span>
                  <span className="text-[11px] px-2 py-0.5 bg-amber-500/10 text-amber-400 rounded border border-amber-500/20">
                    {result.style}
                  </span>
                </div>
              )}
            </div>

            {/* Canvas Display */}
            {isGenerating ? (
              <div className="w-full aspect-video bg-slate-950/80 rounded-xl border border-slate-800 flex flex-col items-center justify-center p-8 text-center space-y-4">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full border-2 border-amber-500/20 border-t-amber-500 animate-spin" />
                  <Sparkles className="w-6 h-6 text-amber-400 absolute inset-0 m-auto animate-pulse" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Generating Neural Visual Artwork</h4>
                  <p className="text-xs text-slate-400 mt-1 max-w-sm">
                    Enriching composition with photographic depth, lighting layers, and aspect styling...
                  </p>
                </div>
              </div>
            ) : result ? (
              <div className="space-y-4">
                {/* Image Container with Aspect Ratio */}
                <div className="relative group bg-slate-950 rounded-xl overflow-hidden border border-slate-800 shadow-2xl flex items-center justify-center">
                  <img
                    id="generated-image-view"
                    src={result.imageUrl}
                    alt={result.originalPrompt}
                    className="w-full max-h-[440px] object-contain rounded-xl transition-transform duration-300 group-hover:scale-[1.01]"
                  />
                  {/* Hover Overlay Actions */}
                  <div className="absolute top-3 right-3 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-950/80 backdrop-blur-md p-1.5 rounded-lg border border-slate-700">
                    <button
                      id="img-zoom-btn"
                      onClick={() => setZoomOpen(true)}
                      className="p-1.5 text-slate-300 hover:text-white rounded hover:bg-slate-800 transition-colors"
                      title="Expand View"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                    <button
                      id="img-quick-download-btn"
                      onClick={handleDownload}
                      className="p-1.5 text-slate-300 hover:text-white rounded hover:bg-slate-800 transition-colors"
                      title="Download Image"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Refined Prompt Metadata */}
                <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-3.5 text-xs text-slate-300 space-y-2">
                  <div className="flex items-center justify-between text-slate-400">
                    <span className="font-semibold text-slate-200">Refined Prompt:</span>
                    <button
                      id="img-copy-prompt-btn"
                      onClick={handleCopyPrompt}
                      className="flex items-center gap-1 text-amber-400 hover:text-amber-300 transition-colors text-[11px]"
                    >
                      {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      {copied ? 'Copied' : 'Copy Prompt'}
                    </button>
                  </div>
                  <p className="text-slate-300 line-clamp-3 leading-relaxed">
                    {result.prompt}
                  </p>
                </div>
              </div>
            ) : (
              <div className="w-full aspect-video bg-slate-950/40 rounded-xl border border-dashed border-slate-800 flex flex-col items-center justify-center p-8 text-center space-y-3">
                <div className="w-14 h-14 rounded-2xl bg-slate-900 flex items-center justify-center text-slate-600 border border-slate-800">
                  <ImageIcon className="w-7 h-7" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-semibold text-slate-300">No Image Generated Yet</h4>
                  <p className="text-xs text-slate-500 max-w-xs">
                    Choose a preset or type your custom prompt, select aspect ratio and style, then click generate.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Action Toolbar */}
          {result && (
            <div className="mt-6 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <button
                id="img-regenerate-btn"
                onClick={() => handleGenerate()}
                disabled={isGenerating}
                className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-750 text-slate-200 hover:text-white rounded-xl text-xs font-semibold border border-slate-700 transition-all"
              >
                <RefreshCw className="w-3.5 h-3.5 text-amber-400" />
                Regenerate Variation
              </button>

              <div className="flex items-center gap-2">
                <button
                  id="img-save-creations-btn"
                  onClick={handleSaveToCreations}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                    savedSuccess
                      ? 'bg-emerald-950/60 border-emerald-600 text-emerald-300'
                      : 'bg-slate-800 hover:bg-slate-750 text-slate-200 hover:text-white border-slate-700'
                  }`}
                >
                  {savedSuccess ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <BookmarkPlus className="w-3.5 h-3.5 text-amber-400" />}
                  {savedSuccess ? 'Saved to Creations' : 'Save Project'}
                </button>

                <button
                  id="img-download-btn"
                  onClick={handleDownload}
                  className="flex items-center gap-2 px-5 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl text-xs font-bold shadow-md shadow-amber-500/20 transition-all"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Full Resolution Zoom Modal */}
      {zoomOpen && result && (
        <div
          id="img-zoom-modal"
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-xl flex items-center justify-center p-4"
          onClick={() => setZoomOpen(false)}
        >
          <div
            className="max-w-5xl max-h-[90vh] bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl p-4 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3">
              <span className="text-sm font-bold text-white">Full Resolution View</span>
              <button
                onClick={() => setZoomOpen(false)}
                className="text-slate-400 hover:text-white text-sm px-2 py-1 bg-slate-800 rounded-lg"
              >
                ✕ Close
              </button>
            </div>
            <div className="overflow-auto flex items-center justify-center">
              <img
                src={result.imageUrl}
                alt={result.originalPrompt}
                className="max-w-full max-h-[75vh] object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
