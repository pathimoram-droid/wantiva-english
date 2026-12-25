import React, { useState } from 'react';
import {
  Sparkles,
  Image as ImageIcon,
  Video as VideoIcon,
  FileText,
  Mic,
  Layers,
  Share2,
  FolderArchive,
  ShieldCheck,
  Zap,
  Globe,
  TrendingUp,
  Sliders,
  Cpu,
  BookmarkCheck,
  CheckCircle2,
  Headphones
} from 'lucide-react';
import { AIStudioToolType, StudioCreationItem } from '../types/aiStudio';
import { ImageGeneratorTool } from './studio/ImageGeneratorTool';
import { VideoCreatorTool } from './studio/VideoCreatorTool';
import { AIWriterTool } from './studio/AIWriterTool';
import { VoiceAudioTool } from './studio/VoiceAudioTool';
import { ThumbnailMakerTool } from './studio/ThumbnailMakerTool';
import { SocialMediaCreatorTool } from './studio/SocialMediaCreatorTool';
import { MyCreationsTool } from './studio/MyCreationsTool';

interface AIStudioViewProps {
  onOpenAudioBrief?: () => void;
  defaultTool?: AIStudioToolType;
}

const TOOLS_CONFIG: {
  id: AIStudioToolType;
  label: string;
  badge: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  borderColor: string;
  bgActive: string;
  description: string;
}[] = [
  {
    id: 'image-generator',
    label: 'AI Image Generator',
    badge: 'Imagen 3 / Flash',
    icon: ImageIcon,
    color: 'text-amber-400',
    borderColor: 'border-amber-500',
    bgActive: 'bg-amber-500/15 border-amber-500 text-amber-300',
    description: 'Photorealistic 4K journalism photos, infographics & graphics'
  },
  {
    id: 'video-creator',
    label: 'AI Video Creator',
    badge: 'Veo 3.1 & Scenes',
    icon: VideoIcon,
    color: 'text-purple-400',
    borderColor: 'border-purple-500',
    bgActive: 'bg-purple-600/20 border-purple-500 text-purple-300',
    description: 'Multi-scene cinematic video generation with storyboard camera directives'
  },
  {
    id: 'writer',
    label: 'AI Writer & Editor',
    badge: 'Gemini 3.7 Flash',
    icon: FileText,
    color: 'text-emerald-400',
    borderColor: 'border-emerald-500',
    bgActive: 'bg-emerald-500/15 border-emerald-500 text-emerald-300',
    description: 'Full investigative journalism, teleprompter scripts & multi-language op-eds'
  },
  {
    id: 'voice-tts',
    label: 'AI Voice & Speech',
    badge: '24kHz Neural Audio',
    icon: Mic,
    color: 'text-cyan-400',
    borderColor: 'border-cyan-500',
    bgActive: 'bg-cyan-500/15 border-cyan-500 text-cyan-300',
    description: 'Broadcast studio anchors with lifelike pacing in English, Telugu & Hindi'
  },
  {
    id: 'thumbnail-maker',
    label: 'AI Thumbnail Studio',
    badge: 'High CTR Formulas',
    icon: Layers,
    color: 'text-rose-400',
    borderColor: 'border-rose-500',
    bgActive: 'bg-rose-500/15 border-rose-500 text-rose-300',
    description: 'High-contrast viral badges, typography & CTR optimization'
  },
  {
    id: 'social-creator',
    label: 'Social Campaign Packs',
    badge: 'Omni-Channel',
    icon: Share2,
    color: 'text-blue-400',
    borderColor: 'border-blue-500',
    bgActive: 'bg-blue-500/15 border-blue-500 text-blue-300',
    description: 'Viral threads, YouTube SEO, Instagram reels & LinkedIn executive summaries'
  },
  {
    id: 'my-creations',
    label: 'My Saved Projects',
    badge: 'Cloud Sync',
    icon: FolderArchive,
    color: 'text-indigo-400',
    borderColor: 'border-indigo-500',
    bgActive: 'bg-indigo-500/15 border-indigo-500 text-indigo-300',
    description: 'Persistent workspace holding all your generated media assets'
  }
];

export const AIStudioView: React.FC<AIStudioViewProps> = ({ onOpenAudioBrief, defaultTool = 'image-generator' }) => {
  const [activeTool, setActiveTool] = useState<AIStudioToolType>(defaultTool);
  const [recentSavedNotice, setRecentSavedNotice] = useState<string | null>(null);

  const handleSavedToCreations = (item: StudioCreationItem) => {
    setRecentSavedNotice(`Saved "${item.title.slice(0, 40)}..." to My Creations`);
    setTimeout(() => setRecentSavedNotice(null), 4000);
  };

  const activeConfig = TOOLS_CONFIG.find((t) => t.id === activeTool) || TOOLS_CONFIG[0];

  return (
    <div id="wantiva-ai-studio-root" className="w-full bg-[#050B14] text-slate-100 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Studio Hero Banner */}
        <div className="relative bg-gradient-to-r from-[#0D1829] via-[#132238] to-[#0A1322] rounded-3xl p-6 sm:p-8 border border-slate-800/90 shadow-2xl overflow-hidden">
          {/* Subtle Ambient Glow */}
          <div className="absolute -right-16 -top-16 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -left-16 -bottom-16 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-2 bg-amber-400/10 border border-amber-400/30 text-amber-300 px-3 py-1 rounded-full text-xs font-bold tracking-wide">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>WANTIVA AI CREATION STUDIO v3.0 • MULTI-MODAL GENERATIVE WORKSPACE</span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white font-display leading-tight">
                Generative AI Media Creation Engine
              </h1>

              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-2xl">
                A unified sovereign production suite for journalists, broadcast anchors, and digital creators. Synthesize 4K photos, cinematic video storyboards, investigative articles, lifelike neural voices, high-CTR thumbnails and viral social campaigns.
              </p>

              {/* Status Metric Badges */}
              <div className="flex flex-wrap gap-2 pt-1 text-xs">
                <div className="bg-slate-950/70 px-3 py-1 rounded-lg border border-slate-800 flex items-center gap-1.5 text-slate-300">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Gemini 3.7 & Veo 3.1 Stack</span>
                </div>
                <div className="bg-slate-950/70 px-3 py-1 rounded-lg border border-slate-800 flex items-center gap-1.5 text-slate-300">
                  <Globe className="w-3.5 h-3.5 text-cyan-400" />
                  <span>English • Telugu • Hindi Native</span>
                </div>
                <div className="bg-slate-950/70 px-3 py-1 rounded-lg border border-slate-800 flex items-center gap-1.5 text-slate-300">
                  <Cpu className="w-3.5 h-3.5 text-purple-400" />
                  <span>100% Server-Side Execution</span>
                </div>
              </div>
            </div>

            {/* Quick Actions / Audio Brief trigger */}
            {onOpenAudioBrief && (
              <div className="shrink-0">
                <button
                  id="studio-open-60s-brief-btn"
                  onClick={onOpenAudioBrief}
                  className="w-full md:w-auto px-5 py-3 rounded-2xl bg-slate-900/90 hover:bg-slate-850 text-white font-bold text-xs border border-slate-700/80 flex items-center justify-center gap-2.5 shadow-lg transition-all"
                >
                  <Headphones className="w-4 h-4 text-amber-400" />
                  <span>Launch 60s News Brief Player</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Global Save Notification Toast */}
        {recentSavedNotice && (
          <div className="p-3 bg-emerald-950/80 border border-emerald-500/50 rounded-xl flex items-center justify-between text-xs text-emerald-200 animate-fadeIn shadow-lg">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>{recentSavedNotice}</span>
            </div>
            <button
              onClick={() => setActiveTool('my-creations')}
              className="text-xs font-bold text-white bg-emerald-700/60 hover:bg-emerald-600 px-3 py-1 rounded-lg transition-colors"
            >
              View in My Creations →
            </button>
          </div>
        )}

        {/* Creation Tools Navigation Tabs */}
        <div className="bg-slate-900/90 border border-slate-800/90 rounded-2xl p-2 shadow-xl backdrop-blur-md">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-1.5">
            {TOOLS_CONFIG.map((tool) => {
              const isSelected = activeTool === tool.id;
              const IconComp = tool.icon;
              return (
                <button
                  key={tool.id}
                  id={`studio-tool-tab-${tool.id}`}
                  onClick={() => setActiveTool(tool.id)}
                  className={`p-3 rounded-xl text-left transition-all duration-200 flex flex-col justify-between relative overflow-hidden border ${
                    isSelected
                      ? tool.bgActive
                      : 'bg-slate-950/60 border-slate-850 hover:border-slate-750 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <IconComp className={`w-4 h-4 ${isSelected ? 'text-white' : tool.color}`} />
                    <span
                      className={`text-[9px] px-1.5 py-0.5 rounded font-mono font-semibold ${
                        isSelected
                          ? 'bg-white/20 text-white'
                          : 'bg-slate-900 text-slate-400 border border-slate-800'
                      }`}
                    >
                      {tool.badge}
                    </span>
                  </div>
                  <div>
                    <span className={`text-xs font-bold block leading-tight ${isSelected ? 'text-white' : 'text-slate-200'}`}>
                      {tool.label}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Tool Viewport Stage */}
        <div className="transition-opacity duration-200">
          {activeTool === 'image-generator' && (
            <ImageGeneratorTool onSaveToCreations={handleSavedToCreations} />
          )}

          {activeTool === 'video-creator' && (
            <VideoCreatorTool onSaveToCreations={handleSavedToCreations} />
          )}

          {activeTool === 'writer' && (
            <AIWriterTool onSaveToCreations={handleSavedToCreations} />
          )}

          {activeTool === 'voice-tts' && (
            <VoiceAudioTool onSaveToCreations={handleSavedToCreations} />
          )}

          {activeTool === 'thumbnail-maker' && (
            <ThumbnailMakerTool onSaveToCreations={handleSavedToCreations} />
          )}

          {activeTool === 'social-creator' && (
            <SocialMediaCreatorTool onSaveToCreations={handleSavedToCreations} />
          )}

          {activeTool === 'my-creations' && (
            <MyCreationsTool onOpenTool={(toolId) => setActiveTool(toolId)} />
          )}
        </div>
      </div>
    </div>
  );
};
