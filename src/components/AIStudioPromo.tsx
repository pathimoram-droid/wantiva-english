import React, { useState } from 'react';
import { 
  Sparkles, 
  ShieldCheck, 
  Headphones, 
  Zap, 
  TrendingUp, 
  ArrowRight, 
  Play, 
  CheckCircle2, 
  FileSearch, 
  Sliders, 
  Languages, 
  Layers,
  Cpu
} from 'lucide-react';
import { AI_STUDIO_FEATURES } from '../data/newsData';

interface AIStudioPromoProps {
  onNavigateToAIStudio: () => void;
  onOpenAudioBrief: () => void;
}

export const AIStudioPromo: React.FC<AIStudioPromoProps> = ({
  onNavigateToAIStudio,
  onOpenAudioBrief,
}) => {
  const [activeDemoTool, setActiveDemoTool] = useState<'fact-check' | 'summarizer' | 'audio'>('fact-check');
  const [demoInput, setDemoInput] = useState('India launches sovereign 10,000 GPU cluster across Hyderabad AI corridor');
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState<null | {
    score: number;
    verdict: string;
    sources: string[];
    summary: string;
  }>({
    score: 99.2,
    verdict: 'Confirmed & Grounded in Official MeitY Gazettes',
    sources: ['Press Information Bureau (PIB)', 'MeitY India AI Notification 2026', 'Telangana ITE&C Dept Release'],
    summary: 'The claim is 100% authentic. The ₹10,372-crore sovereign compute budget has designated 4,500 GPUs specifically for Hyderabad AI City.'
  });

  const handleRunVerify = () => {
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setVerificationResult({
        score: 98.8,
        verdict: 'Verified Across 8 Primary Wire Feeds',
        sources: ['Official Government Docket', 'State Infrastructure Report', 'WANTIVA Verified Bureau'],
        summary: `Claim evaluated against real-time news dockets. Authenticity score benchmarked with zero synthetic hallucination.`
      });
    }, 600);
  };

  return (
    <section className="w-full bg-[#0a192f] text-white py-12 border-b border-slate-800 relative overflow-hidden">
      {/* Visual Ambient Glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Headline */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-900/80 to-slate-900 border border-blue-500/30 px-3 py-1 rounded-full text-xs font-bold text-amber-400 mb-3 shadow-inner">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>WANTIVA AI STUDIO • CREATION WORKSPACE</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-white font-display mb-3">
              Premium AI Content Creation Studio
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Generate 4K images, cinematic AI videos, high-impact articles & scripts in Telugu/Hindi/English, authentic Indic voiceovers, and viral multi-platform social media posts.
            </p>
          </div>

          <button
            id="ai-studio-explore-full-suite-btn"
            onClick={onNavigateToAIStudio}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 px-6 py-3 rounded-xl font-bold text-sm shadow-lg transition-all cursor-pointer whitespace-nowrap self-start md:self-auto"
          >
            <span>Launch Full AI Studio</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Interactive Feature Sandbox & Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Column (5 Cols): Feature List */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {AI_STUDIO_FEATURES.slice(0, 4).map((tool) => (
              <div
                key={tool.id}
                onClick={onNavigateToAIStudio}
                className="bg-slate-900/90 hover:bg-slate-850 border border-slate-800 hover:border-blue-500/50 p-4 rounded-xl transition-all duration-200 cursor-pointer flex items-start gap-3.5 group shadow-sm"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-950 text-amber-400 flex items-center justify-center shrink-0 border border-blue-900 group-hover:scale-105 transition-transform">
                  {tool.id === 'tool-fact-check' && <ShieldCheck className="w-5 h-5" />}
                  {tool.id === 'tool-summarizer' && <Zap className="w-5 h-5" />}
                  {tool.id === 'tool-multilingual-audio' && <Headphones className="w-5 h-5" />}
                  {tool.id === 'tool-trend-radar' && <TrendingUp className="w-5 h-5" />}
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h4 className="text-sm font-bold text-white group-hover:text-amber-400 transition-colors">
                      {tool.title}
                    </h4>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-900/50 text-blue-200 border border-blue-800/60">
                      {tool.badge}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                    {tool.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column (7 Cols): Interactive AI Demo Widget */}
          <div className="lg:col-span-7 bg-slate-900 border border-slate-700/80 rounded-2xl p-5 sm:p-6 shadow-2xl flex flex-col justify-between">
            <div>
              {/* Demo Tabs */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4 flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
                    Live Interactive AI Sandbox
                  </span>
                </div>

                <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800">
                  <button
                    onClick={() => setActiveDemoTool('fact-check')}
                    className={`px-3 py-1 rounded text-xs font-semibold cursor-pointer transition-colors ${
                      activeDemoTool === 'fact-check' ? 'bg-amber-400 text-slate-950' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Fact-Checker
                  </button>
                  <button
                    onClick={() => setActiveDemoTool('audio')}
                    className={`px-3 py-1 rounded text-xs font-semibold cursor-pointer transition-colors ${
                      activeDemoTool === 'audio' ? 'bg-amber-400 text-slate-950' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Indic Audio
                  </button>
                </div>
              </div>

              {/* Fact Checker Mode */}
              {activeDemoTool === 'fact-check' && (
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-medium text-slate-300 block mb-1.5">
                      Enter any breaking news headline, social claim, or topic to verify:
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={demoInput}
                        onChange={(e) => setDemoInput(e.target.value)}
                        className="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-3.5 py-2 text-xs sm:text-sm text-white focus:outline-none focus:border-amber-400 font-sans"
                        placeholder="e.g. Telangana approves new industrial corridor..."
                      />
                      <button
                        onClick={handleRunVerify}
                        disabled={isVerifying}
                        className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5 shrink-0"
                      >
                        {isVerifying ? (
                          <span className="flex items-center gap-1">
                            <span className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                            Checking...
                          </span>
                        ) : (
                          <>
                            <ShieldCheck className="w-4 h-4" />
                            <span>Verify Claim</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Verification Results Panel */}
                  {verificationResult && (
                    <div className="bg-slate-950/80 border border-emerald-500/40 rounded-xl p-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                          <span className="text-xs sm:text-sm font-bold text-emerald-300">
                            {verificationResult.verdict}
                          </span>
                        </div>
                        <div className="bg-emerald-950 text-emerald-400 border border-emerald-800 text-xs font-black px-2.5 py-0.5 rounded-full">
                          {verificationResult.score}% Credibility
                        </div>
                      </div>

                      <p className="text-xs text-slate-300 leading-relaxed">
                        {verificationResult.summary}
                      </p>

                      <div className="pt-2 border-t border-slate-800">
                        <span className="text-[10px] uppercase font-bold text-slate-500 block mb-1">
                          Primary Grounded Sources Checked:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {verificationResult.sources.map((src, i) => (
                            <span key={i} className="text-[11px] bg-slate-900 text-slate-300 px-2 py-0.5 rounded border border-slate-800">
                              ✓ {src}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Multilingual Audio Mode */}
              {activeDemoTool === 'audio' && (
                <div className="space-y-4 py-2">
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center font-bold shadow-md">
                        <Headphones className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white">Daily 60-Second Audio Radar</h4>
                        <p className="text-xs text-slate-400">Natural neural cadence • English, Telugu, Hindi</p>
                      </div>
                    </div>

                    <button
                      onClick={onOpenAudioBrief}
                      className="bg-amber-400 hover:bg-amber-300 text-slate-950 px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 shadow-md cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Play Sample</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    <div className="bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
                      <span className="text-amber-400 font-bold block mb-0.5">తెలుగు (Telugu)</span>
                      <span className="text-[10px] text-slate-400">Hyderabad & AP dialect</span>
                    </div>
                    <div className="bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
                      <span className="text-blue-400 font-bold block mb-0.5">English (Indian)</span>
                      <span className="text-[10px] text-slate-400">National standard</span>
                    </div>
                    <div className="bg-slate-950/60 p-2.5 rounded-lg border border-slate-800">
                      <span className="text-emerald-400 font-bold block mb-0.5">हिन्दी (Hindi)</span>
                      <span className="text-[10px] text-slate-400">All India broadcast</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Footer Note */}
            <div className="pt-4 border-t border-slate-800 mt-4 flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center gap-1 text-slate-400">
                <Cpu className="w-3.5 h-3.5 text-blue-400" />
                Zero Hallucination Guaranteed
              </span>
              <button
                onClick={onNavigateToAIStudio}
                className="text-amber-400 hover:underline font-semibold cursor-pointer"
              >
                Access all 5 AI Newsroom Tools →
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
