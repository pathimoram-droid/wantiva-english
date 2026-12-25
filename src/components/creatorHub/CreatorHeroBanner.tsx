import React from 'react';
import { 
  Sparkles, 
  PenTool, 
  UploadCloud, 
  ArrowRight, 
  Zap, 
  Flame, 
  TrendingUp, 
  ShieldCheck, 
  Layers, 
  Cpu,
  Video,
  Radio,
  FileText
} from 'lucide-react';
import { CreatorProfile } from '../../types/creatorHub';

interface CreatorHeroBannerProps {
  profile: CreatorProfile;
  onOpenCreateModal: () => void;
  onOpenUploadModal: () => void;
}

export const CreatorHeroBanner: React.FC<CreatorHeroBannerProps> = ({
  profile,
  onOpenCreateModal,
  onOpenUploadModal
}) => {
  return (
    <div className="relative w-full rounded-3xl bg-gradient-to-br from-[#0c182c] via-[#0f2347] to-[#070e1d] border border-blue-800/40 p-6 sm:p-8 lg:p-10 shadow-2xl overflow-hidden group">
      
      {/* Ambient background glow effects */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(59,130,246,0.15),rgba(255,255,255,0))] pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left Column: Greeting, Slogan, and Call-to-actions */}
        <div className="lg:col-span-7 space-y-4 sm:space-y-5">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-bold tracking-wide shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin" style={{ animationDuration: '8s' }} />
            <span>WANTIVA CREATOR STUDIO • VERIFIED DESK</span>
          </div>

          {/* Heading */}
          <div className="space-y-1.5">
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight font-display leading-[1.15]">
              Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500">{profile.name.split(' ')[0]}</span>
            </h2>
            <p className="text-base sm:text-lg text-slate-200 font-medium">
              Turn your ideas into content with WANTIVA.
            </p>
          </div>

          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
            Write investigative articles, generate 4K news visuals, produce multi-dialect AI video storyboards, and distribute verified journalism to over 500,000 readers across India.
          </p>

          {/* Interactive CTAs */}
          <div className="pt-2 flex flex-wrap items-center gap-3.5">
            <button
              onClick={onOpenCreateModal}
              className="px-5 sm:px-6 py-3 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-300 hover:to-amber-500 text-slate-950 font-bold text-xs sm:text-sm shadow-[0_0_20px_rgba(245,158,11,0.4)] hover:shadow-[0_0_25px_rgba(245,158,11,0.6)] transition-all cursor-pointer flex items-center gap-2 transform active:scale-95"
            >
              <PenTool className="w-4 h-4" />
              <span>+ Create Content</span>
            </button>

            <button
              onClick={onOpenUploadModal}
              className="px-5 sm:px-6 py-3 rounded-2xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 hover:text-white font-bold text-xs sm:text-sm border border-slate-700/70 hover:border-blue-500/50 shadow-md transition-all cursor-pointer flex items-center gap-2 transform active:scale-95"
            >
              <UploadCloud className="w-4 h-4 text-blue-400" />
              <span>Upload Content</span>
            </button>
          </div>

          {/* Quick Metrics Bar */}
          <div className="pt-3 flex flex-wrap items-center gap-4 sm:gap-6 text-xs text-slate-300 border-t border-slate-800/80">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.8)]" />
              <span>Live Reach: <strong className="text-white font-bold">842.6K Readers</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>Revenue Split: <strong className="text-amber-300 font-bold">70% Direct NEFT</strong></span>
            </div>
          </div>

        </div>

        {/* Right Column: Premium Creator Visual / AI Studio Hologram Card */}
        <div className="lg:col-span-5 relative flex items-center justify-center">
          
          <div className="w-full max-w-sm relative">
            {/* Visual Glass Deck Card */}
            <div className="relative rounded-2xl bg-gradient-to-br from-slate-900/90 via-[#0e1d38]/90 to-slate-950/95 border border-blue-600/40 p-5 shadow-2xl backdrop-blur-xl space-y-4">
              
              {/* Card Header */}
              <div className="flex items-center justify-between border-b border-blue-900/50 pb-3">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-blue-500/20 text-blue-400 border border-blue-500/30">
                    <Cpu className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-white block">WANTIVA AI Matrix</span>
                    <span className="text-[10px] text-slate-400">Neural Engine v3.1</span>
                  </div>
                </div>
                <span className="text-[10px] font-black text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded-full border border-amber-400/20">
                  ONLINE
                </span>
              </div>

              {/* Hologram Feature Badges */}
              <div className="grid grid-cols-2 gap-2.5">
                <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center gap-2">
                  <FileText className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                  <div className="overflow-hidden">
                    <span className="text-[11px] font-bold text-slate-200 block truncate">AI Fact-Check</span>
                    <span className="text-[9px] text-emerald-400">99.4% precision</span>
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center gap-2">
                  <Video className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                  <div className="overflow-hidden">
                    <span className="text-[11px] font-bold text-slate-200 block truncate">4K Veo Scenes</span>
                    <span className="text-[9px] text-purple-300">Storyboard ready</span>
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center gap-2">
                  <Radio className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <div className="overflow-hidden">
                    <span className="text-[11px] font-bold text-slate-200 block truncate">Neural Speech</span>
                    <span className="text-[9px] text-amber-300">Telugu & Hindi</span>
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center gap-2">
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <div className="overflow-hidden">
                    <span className="text-[11px] font-bold text-slate-200 block truncate">SEO Radar</span>
                    <span className="text-[9px] text-emerald-300">+24% CTR Boost</span>
                  </div>
                </div>
              </div>

              {/* Creator Activity Live Pulse */}
              <div className="p-3 rounded-xl bg-gradient-to-r from-blue-950/60 to-slate-900/80 border border-blue-800/30 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                  <span className="text-[11px] text-slate-300 font-medium">Trending Beat:</span>
                </div>
                <span className="text-[11px] font-bold text-amber-300">
                  Quantum & Health AI
                </span>
              </div>

            </div>

            {/* Decorative Floating Accent Pill */}
            <div className="absolute -bottom-3 -left-4 bg-gradient-to-r from-blue-900 to-indigo-950 border border-blue-500/40 text-white px-3 py-1.5 rounded-xl shadow-xl flex items-center gap-2 text-xs font-bold">
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              <span>Top 5% Creator Rank</span>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
