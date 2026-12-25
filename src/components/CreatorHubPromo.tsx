import React, { useState } from 'react';
import { 
  Users, 
  Sparkles, 
  DollarSign, 
  TrendingUp, 
  ArrowRight, 
  Award, 
  CheckCircle2, 
  PenTool, 
  Share2, 
  Globe2,
  ShieldAlert,
  HelpCircle,
  Coins
} from 'lucide-react';
import { CREATORS_SPOTLIGHT } from '../data/newsData';

interface CreatorHubPromoProps {
  onNavigateToCreatorHub: () => void;
  onOpenCreatorApplyModal: () => void;
}

export const CreatorHubPromo: React.FC<CreatorHubPromoProps> = ({
  onNavigateToCreatorHub,
  onOpenCreatorApplyModal,
}) => {
  const [estimatedMonthlyReads, setEstimatedMonthlyReads] = useState(50000);
  
  // Calculate projected earnings based on transparent Indian CPM & subscriber rev share
  const projectedEarnings = Math.round((estimatedMonthlyReads / 1000) * 1250 + (estimatedMonthlyReads > 40000 ? 25000 : 8000));

  return (
    <section className="w-full bg-slate-50 py-12 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-amber-100 border border-amber-300 text-amber-900 px-3 py-1 rounded-full text-xs font-bold mb-3 shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>WANTIVA CREATOR HUB • 70% REVENUE SHARE</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-slate-900 font-display mb-3">
              Monetize Your Journalism & Tech Intelligence
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Empowering independent writers, regional reporters from Telangana & Andhra Pradesh, and tech analysts with AI writing copilot, verified creator badges, and transparent monthly payouts.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onNavigateToCreatorHub}
              className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold transition-all cursor-pointer"
            >
              Creator Guidelines
            </button>
            <button
              id="creator-promo-apply-now-btn"
              onClick={onOpenCreatorApplyModal}
              className="inline-flex items-center gap-2 bg-[#0f2744] hover:bg-[#0a192f] text-white px-5 py-2.5 rounded-xl font-bold text-xs shadow-md transition-all cursor-pointer"
            >
              <span>Apply for Creator Pass</span>
              <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
            </button>
          </div>
        </div>

        {/* 2-Column Bento: Creator Spotlight Cards & Live Earnings Calculator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Column (7 Cols): Featured Top Creators */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-500" />
                Featured Verified Creators Spotlight
              </h3>
              <span className="text-xs text-slate-500">Over 380+ active journalists</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CREATORS_SPOTLIGHT.map((creator) => (
                <div
                  key={creator.id}
                  className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    {/* Creator Header */}
                    <div className="flex items-center gap-3 mb-3">
                      <img
                        src={creator.avatar}
                        alt={creator.name}
                        className="w-12 h-12 rounded-full object-cover border-2 border-amber-400 shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1">
                          <h4 className="text-sm font-bold text-slate-900 truncate">{creator.name}</h4>
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                        </div>
                        <p className="text-[11px] text-slate-500 truncate">{creator.handle}</p>
                        <span className="inline-block text-[10px] font-bold text-blue-800 bg-blue-50 px-1.5 py-0.2 rounded border border-blue-200 mt-0.5">
                          {creator.category}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-3">
                      {creator.bio}
                    </p>
                  </div>

                  {/* Creator Stats */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <div>
                      <span className="text-[10px] text-slate-400 block">Subscribers</span>
                      <span className="font-bold text-slate-800">{creator.subscribersCount}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block">Articles</span>
                      <span className="font-bold text-slate-800">{creator.articlesCount} stories</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-emerald-600 font-bold block">Avg. Monthly</span>
                      <span className="font-bold text-emerald-700">{creator.monthlyEarnings}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column (5 Cols): Live Earnings Estimator & Value Props */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Coins className="w-5 h-5 text-amber-500" />
                  <h4 className="text-sm font-bold text-slate-900">Creator Earnings Estimator</h4>
                </div>
                <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                  70% Creator Cut
                </span>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                    <span>Monthly Article Views:</span>
                    <span className="text-blue-900 font-bold">{estimatedMonthlyReads.toLocaleString()} reads</span>
                  </div>
                  <input
                    type="range"
                    min="5000"
                    max="300000"
                    step="5000"
                    value={estimatedMonthlyReads}
                    onChange={(e) => setEstimatedMonthlyReads(Number(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#0f2744]"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                    <span>5K views</span>
                    <span>150K views</span>
                    <span>300K views</span>
                  </div>
                </div>

                {/* Projected Return Card */}
                <div className="bg-slate-900 text-white p-4 rounded-xl text-center shadow-inner">
                  <span className="text-xs text-slate-400 block mb-1">Estimated Monthly Payout</span>
                  <div className="text-3xl font-black text-amber-400 font-display">
                    ₹{projectedEarnings.toLocaleString('en-IN')}
                    <span className="text-xs text-slate-300 font-normal ml-1">/ month</span>
                  </div>
                  <p className="text-[11px] text-slate-300 mt-1">
                    Includes Ad revenue share + Subscriber tips + WANTIVA Quality Boosts
                  </p>
                </div>
              </div>

              {/* Perks List */}
              <div className="space-y-2 text-xs text-slate-600 mb-4">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Free access to WANTIVA AI News Copilot (SEO & Fact-checking)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Direct distribution to 500,000+ monthly Indian readers</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Instant automated Telugu & Hindi translations</span>
                </div>
              </div>
            </div>

            <button
              onClick={onOpenCreatorApplyModal}
              className="w-full py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs transition-colors shadow-sm cursor-pointer text-center"
            >
              Start Publishing on WANTIVA.IN →
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
