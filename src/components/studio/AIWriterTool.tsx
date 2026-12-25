import React, { useState } from 'react';
import {
  FileText,
  Sparkles,
  Copy,
  Check,
  Download,
  BookmarkPlus,
  RefreshCw,
  Globe,
  Sliders,
  Clock,
  BookOpen,
  Tag,
  Search,
  AlertCircle
} from 'lucide-react';
import {
  GenerateTextRequest,
  GeneratedTextResult,
  WriterContentType,
  WriterLanguage,
  WriterTone,
  StudioCreationItem
} from '../../types/aiStudio';
import { generateStudioText, saveStudioCreation } from '../../services/aiStudioClient';

interface AIWriterToolProps {
  onSaveToCreations?: (creation: StudioCreationItem) => void;
}

const CONTENT_TYPES: { id: WriterContentType; label: string; desc: string }[] = [
  { id: 'investigative-article', label: 'Investigative Article', desc: 'In-depth multi-source journalism' },
  { id: 'breaking-bulletin', label: 'Breaking News Bulletin', desc: 'Urgent 60-second broadcast lead' },
  { id: 'youtube-script', label: 'YouTube Video Script', desc: 'Hook, body, transitions & call to action' },
  { id: 'tv-broadcast-anchor', label: 'TV Anchor Teleprompter', desc: 'Phonetic studio script with camera cues' },
  { id: 'editorial-opinion', label: 'Editorial Opinion / Op-Ed', desc: 'Persuasive thought leadership column' },
  { id: 'social-thread', label: 'Viral Social Thread', desc: 'Bite-sized multi-part analytical thread' },
  { id: 'press-release', label: 'Official Press Release', desc: 'Standard PR distribution wire format' }
];

const LANGUAGES: { id: WriterLanguage; label: string; flag: string }[] = [
  { id: 'en', label: 'English (Global)', flag: '🌐' },
  { id: 'te', label: 'తెలుగు (Telugu - AP/TS)', flag: '🇮🇳' },
  { id: 'hi', label: 'हिन्दी (Hindi - National)', flag: '🇮🇳' }
];

const TONES: { id: WriterTone; label: string }[] = [
  { id: 'journalistic-objective', label: 'Objective & Neutral' },
  { id: 'authoritative-analyst', label: 'Authoritative / Expert' },
  { id: 'engaging-creator', label: 'Engaging & Conversational' },
  { id: 'dramatic-breaking', label: 'Urgent Breaking News' },
  { id: 'academic-in-depth', label: 'Academic & Data-Driven' }
];

const WRITER_PRESETS = [
  'Telangana AI City & Bharat Semiconductor Hub in Hyderabad: Strategic Economic Roadmap 2026-2030',
  'ISRO Gaganyaan Human Spaceflight Mission: Comprehensive Technological Milestone Analysis',
  'Reserve Bank of India Central Bank Digital Currency (Digital Rupee): Retail Adoption Metrics & FinTech Impact',
  'Global Artificial Intelligence Regulatory Frameworks: How India Balances Innovation and Safety'
];

export const AIWriterTool: React.FC<AIWriterToolProps> = ({ onSaveToCreations }) => {
  const [topic, setTopic] = useState('');
  const [contentType, setContentType] = useState<WriterContentType>('investigative-article');
  const [language, setLanguage] = useState<WriterLanguage>('en');
  const [tone, setTone] = useState<WriterTone>('journalistic-objective');
  const [targetWordCount, setTargetWordCount] = useState<number>(600);
  const [customInstructions, setCustomInstructions] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<GeneratedTextResult | null>(null);
  const [copied, setCopied] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleGenerate = async (overrideTopic?: string) => {
    const textToUse = overrideTopic || topic;
    if (!textToUse.trim()) {
      setError('Please enter a topic or news headline.');
      return;
    }

    setIsGenerating(true);
    setError(null);
    setSavedSuccess(false);

    try {
      const payload: GenerateTextRequest = {
        topic: textToUse.trim(),
        contentType,
        language,
        tone,
        targetWordCount,
        customInstructions: customInstructions.trim() || undefined,
        includeKeyTakeaways: true,
        includeSeoKeywords: true
      };

      const res = await generateStudioText(payload);
      setResult(res);
    } catch (err: any) {
      console.error('Writer generation error:', err);
      setError(err.message || 'Article generation failed.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopyMarkdown = () => {
    if (!result) return;
    navigator.clipboard.writeText(result.fullMarkdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveToCreations = async () => {
    if (!result) return;
    try {
      const item: StudioCreationItem = {
        id: result.id,
        type: 'writer',
        title: result.title,
        summary: `${result.contentType} • ${result.language.toUpperCase()} • ${result.wordCount} words`,
        tags: [result.contentType, result.language, `${result.wordCount}w`, 'WANTIVA Writer'],
        createdAt: result.createdAt,
        updatedAt: new Date().toISOString(),
        data: {
          type: 'writer',
          result
        }
      };
      await saveStudioCreation(item);
      setSavedSuccess(true);
      if (onSaveToCreations) onSaveToCreations(item);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (err) {
      console.error('Error saving article creation:', err);
    }
  };

  const handleDownload = () => {
    if (!result) return;
    const blob = new Blob([result.fullMarkdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `wantiva-article-${result.id}.md`;
    link.click();
  };

  return (
    <div id="ai-writer-tool" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Column: Form Controls */}
      <div className="lg:col-span-5 space-y-6">
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl backdrop-blur-md">
          {/* Tool Header */}
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center text-slate-950 font-bold shadow-lg shadow-emerald-500/20">
              <FileText className="w-5 h-5 text-slate-950" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                AI Writer & Editor
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-semibold border border-emerald-500/30">
                  gemini-3.7-flash
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Full-length investigative articles, scripts & broadcasts in English, Telugu & Hindi.
              </p>
            </div>
          </div>

          {/* Presets */}
          <div className="mb-4">
            <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-medium mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Editorial Story Presets:</span>
            </div>
            <div className="space-y-1.5">
              {WRITER_PRESETS.map((p, idx) => (
                <button
                  key={idx}
                  id={`wri-preset-${idx}`}
                  onClick={() => setTopic(p)}
                  className="w-full text-left text-xs bg-slate-800/80 hover:bg-slate-750 text-slate-300 hover:text-white p-2 rounded-lg border border-slate-700/60 hover:border-emerald-500/40 transition-all line-clamp-1"
                >
                  📰 {p}
                </button>
              ))}
            </div>
          </div>

          {/* Main Topic Input */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
              Topic or Story Headline <span className="text-emerald-500">*</span>
            </label>
            <textarea
              id="wri-topic-input"
              rows={3}
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. Telangana government announces sovereign AI computing initiative with global chipmakers in Hyderabad..."
              className="w-full bg-slate-950/90 border border-slate-700/80 focus:border-emerald-500 rounded-xl p-3.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 transition-all resize-none shadow-inner"
            />
          </div>

          {/* Language Selector */}
          <div className="mt-5">
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-emerald-400" />
              Language & Regional Script
            </label>
            <div className="grid grid-cols-3 gap-2">
              {LANGUAGES.map((l) => {
                const isSelected = language === l.id;
                return (
                  <button
                    key={l.id}
                    id={`wri-lang-${l.id}`}
                    onClick={() => setLanguage(l.id)}
                    className={`p-2 rounded-xl border text-xs text-center transition-all ${
                      isSelected
                        ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300 font-bold shadow-sm'
                        : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <div className="text-sm mb-0.5">{l.flag}</div>
                    <div className="truncate">{l.label.split(' ')[0]}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Content Type Selector */}
          <div className="mt-5">
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Article & Format Type
            </label>
            <select
              id="wri-content-type-select"
              value={contentType}
              onChange={(e) => setContentType(e.target.value as WriterContentType)}
              className="w-full bg-slate-950/90 border border-slate-700/80 focus:border-emerald-500 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none"
            >
              {CONTENT_TYPES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label} ({c.desc})
                </option>
              ))}
            </select>
          </div>

          {/* Tone & Word Count */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Editorial Tone
              </label>
              <select
                id="wri-tone-select"
                value={tone}
                onChange={(e) => setTone(e.target.value as WriterTone)}
                className="w-full bg-slate-950/90 border border-slate-700/80 focus:border-emerald-500 rounded-xl px-3 py-2.5 text-xs text-slate-200 focus:outline-none"
              >
                {TONES.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2 flex items-center justify-between">
                <span>Target Length</span>
                <span className="text-emerald-400 font-mono">{targetWordCount} Words</span>
              </label>
              <input
                id="wri-wordcount-slider"
                type="range"
                min={300}
                max={1500}
                step={100}
                value={targetWordCount}
                onChange={(e) => setTargetWordCount(Number(e.target.value))}
                className="w-full accent-emerald-500 bg-slate-800 rounded-lg cursor-pointer"
              />
            </div>
          </div>

          {/* Custom Instructions */}
          <div className="mt-5">
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
              Specific Angle / Quotes / Context (Optional)
            </label>
            <input
              id="wri-custom-inst"
              type="text"
              value={customInstructions}
              onChange={(e) => setCustomInstructions(e.target.value)}
              placeholder="e.g. Include quotes from tech leaders, focus on Telangana job creation..."
              className="w-full bg-slate-950/90 border border-slate-700/80 focus:border-emerald-500 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none"
            />
          </div>

          {/* Error Message */}
          {error && (
            <div className="mt-4 p-3 bg-red-950/40 border border-red-800/60 rounded-xl flex items-start gap-2.5 text-xs text-red-300">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Generate Button */}
          <div className="mt-6">
            <button
              id="wri-generate-submit-btn"
              onClick={() => handleGenerate()}
              disabled={isGenerating || !topic.trim()}
              className="w-full bg-gradient-to-r from-emerald-500 via-teal-600 to-emerald-700 hover:from-emerald-400 hover:to-teal-500 disabled:opacity-50 disabled:cursor-not-allowed text-slate-950 font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-emerald-500/25 flex items-center justify-center gap-2.5 transition-all text-sm uppercase tracking-wider"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-slate-950" />
                  <span>Synthesizing Article & Structure...</span>
                </>
              ) : (
                <>
                  <FileText className="w-4 h-4 text-slate-950" />
                  <span>Generate Article / Script</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Right Column: Live Article Output & Document Workspace */}
      <div className="lg:col-span-7">
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl backdrop-blur-md min-h-[580px] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <FileText className="w-4 h-4 text-emerald-400" />
                Editorial Document Workspace
              </h3>
              {result && (
                <div className="flex items-center gap-2">
                  <span className="text-[11px] px-2 py-0.5 bg-slate-800 text-slate-300 rounded border border-slate-700 flex items-center gap-1">
                    <BookOpen className="w-3 h-3 text-emerald-400" />
                    {result.wordCount} words
                  </span>
                  <span className="text-[11px] px-2 py-0.5 bg-slate-800 text-slate-300 rounded border border-slate-700 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-amber-400" />
                    {result.readingTimeMinutes} min read
                  </span>
                </div>
              )}
            </div>

            {/* Generated Article Display */}
            {isGenerating ? (
              <div className="w-full min-h-[400px] bg-slate-950/80 rounded-xl border border-slate-800 flex flex-col items-center justify-center p-8 text-center space-y-4">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full border-2 border-emerald-500/20 border-t-emerald-500 animate-spin" />
                  <Sparkles className="w-6 h-6 text-emerald-400 absolute inset-0 m-auto animate-pulse" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Drafting High-Impact Journalism</h4>
                  <p className="text-xs text-slate-400 mt-1 max-w-sm">
                    Researching key angles, structuring verified sections, and synthesizing takeaways in {language.toUpperCase()}...
                  </p>
                </div>
              </div>
            ) : result ? (
              <div className="space-y-6">
                {/* Headline & Meta Banner */}
                <div className="border-b border-slate-800 pb-5">
                  <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight leading-snug">
                    {result.title}
                  </h1>
                  <p className="text-sm text-slate-300 mt-2 font-medium leading-relaxed">
                    {result.headline}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 mt-3 text-xs text-slate-400">
                    <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-semibold">
                      {result.contentType}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                      Tone: {result.tone}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                      Lang: {result.language.toUpperCase()}
                    </span>
                  </div>
                </div>

                {/* Key Takeaways Box */}
                {result.keyTakeaways && result.keyTakeaways.length > 0 && (
                  <div className="bg-emerald-950/20 border border-emerald-800/40 rounded-xl p-4 space-y-2">
                    <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      Executive Key Takeaways
                    </h4>
                    <ul className="space-y-1.5 text-xs text-slate-200">
                      {result.keyTakeaways.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-emerald-400 font-bold shrink-0">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Sections & Body Text */}
                <div className="space-y-5 max-h-[480px] overflow-y-auto pr-2 custom-scrollbar">
                  {result.sections.map((sec, sIdx) => (
                    <div key={sIdx} className="space-y-2.5">
                      <h3 className="text-sm sm:text-base font-bold text-white tracking-tight flex items-center gap-2 border-l-2 border-emerald-500 pl-2.5">
                        {sec.heading}
                      </h3>
                      {sec.paragraphs.map((p, pIdx) => (
                        <p key={pIdx} className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                          {p}
                        </p>
                      ))}
                    </div>
                  ))}
                </div>

                {/* Tags & Keywords Footer */}
                <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5 text-slate-400" />
                    {result.suggestedTags?.map((tag, idx) => (
                      <span key={idx} className="px-2 py-0.5 bg-slate-800 text-slate-300 rounded-md border border-slate-700 text-[11px]">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-1 text-slate-400 text-[11px]">
                    <Search className="w-3 h-3 text-emerald-400" />
                    SEO: {result.seoKeywords?.slice(0, 3).join(', ')}
                  </div>
                </div>
              </div>
            ) : (
              <div className="w-full min-h-[400px] bg-slate-950/40 rounded-xl border border-dashed border-slate-800 flex flex-col items-center justify-center p-8 text-center space-y-3">
                <div className="w-14 h-14 rounded-2xl bg-slate-900 flex items-center justify-center text-slate-600 border border-slate-800">
                  <FileText className="w-7 h-7" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-semibold text-slate-300">No Document Generated Yet</h4>
                  <p className="text-xs text-slate-500 max-w-xs">
                    Choose a preset or type your topic, select language and target word count, then click generate.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Action Toolbar */}
          {result && (
            <div className="mt-6 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <button
                id="wri-regenerate-btn"
                onClick={() => handleGenerate()}
                disabled={isGenerating}
                className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-750 text-slate-200 hover:text-white rounded-xl text-xs font-semibold border border-slate-700 transition-all"
              >
                <RefreshCw className="w-3.5 h-3.5 text-emerald-400" />
                Regenerate Article
              </button>

              <div className="flex items-center gap-2">
                <button
                  id="wri-copy-btn"
                  onClick={handleCopyMarkdown}
                  className="flex items-center gap-2 px-3.5 py-2 bg-slate-800 hover:bg-slate-750 text-slate-200 hover:text-white rounded-xl text-xs font-semibold border border-slate-700 transition-all"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copied Markdown' : 'Copy Text'}
                </button>

                <button
                  id="wri-save-creations-btn"
                  onClick={handleSaveToCreations}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                    savedSuccess
                      ? 'bg-emerald-950/60 border-emerald-600 text-emerald-300'
                      : 'bg-slate-800 hover:bg-slate-750 text-slate-200 hover:text-white border-slate-700'
                  }`}
                >
                  {savedSuccess ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <BookmarkPlus className="w-3.5 h-3.5 text-emerald-400" />}
                  {savedSuccess ? 'Saved to Creations' : 'Save Project'}
                </button>

                <button
                  id="wri-download-btn"
                  onClick={handleDownload}
                  className="flex items-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl text-xs font-bold shadow-md shadow-emerald-500/20 transition-all"
                >
                  <Download className="w-3.5 h-3.5" />
                  Export .MD
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
