import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Eye, 
  Users, 
  Flame, 
  ArrowLeft, 
  Share2, 
  Globe, 
  Calendar, 
  Sparkles, 
  ArrowUpRight, 
  FileText, 
  Video, 
  Mic,
  PieChart,
  Compass
} from 'lucide-react';
import { CreatorHubTab, CreatorStatMetric, CreatorItem } from '../../../types/creatorHub';
import { ANALYTICS_TREND_DATA, AUDIENCE_REGIONS } from '../../../data/creatorHubData';

interface AnalyticsWorkspaceProps {
  stats: CreatorStatMetric[];
  items: CreatorItem[];
  onSelectTab: (tab: CreatorHubTab) => void;
  onViewItem: (item: CreatorItem) => void;
}

export const AnalyticsWorkspace: React.FC<AnalyticsWorkspaceProps> = ({
  stats,
  items,
  onSelectTab,
  onViewItem
}) => {
  const [timeframe, setTimeframe] = useState<'7d' | '30d' | '90d' | 'all'>('30d');

  // Multiplier depending on timeframe
  const mult = timeframe === '7d' ? 0.28 : timeframe === '30d' ? 1.0 : timeframe === '90d' ? 2.6 : 4.8;
  const viewsValue = (842.6 * mult).toFixed(1);
  const readersValue = (614.2 * mult).toFixed(1);

  // Top published items sorted by views
  const topItems = [...items]
    .filter(i => i.status === 'Published')
    .sort((a, b) => b.views - a.views)
    .slice(0, 4);

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      
      {/* Breadcrumb */}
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
          <span className="text-amber-300 font-bold">Analytics & Audience Insights</span>
        </div>

        {/* Timeframe selector */}
        <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-900/90 border border-slate-800">
          <button
            onClick={() => setTimeframe('7d')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              timeframe === '7d' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
            }`}
          >
            7 Days
          </button>
          <button
            onClick={() => setTimeframe('30d')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              timeframe === '30d' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
            }`}
          >
            30 Days
          </button>
          <button
            onClick={() => setTimeframe('90d')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              timeframe === '90d' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
            }`}
          >
            90 Days
          </button>
          <button
            onClick={() => setTimeframe('all')}
            className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              timeframe === 'all' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-400 hover:text-white'
            }`}
          >
            All Time
          </button>
        </div>
      </div>

      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-400">
          <BarChart3 className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white font-display tracking-tight">
            Readership & Audience Analytics
          </h2>
          <p className="text-xs text-slate-400">
            Real-time reader telemetry, retention curves, geographical reach, and format performance across WANTIVA wire.
          </p>
        </div>
      </div>

      {/* Key Metric KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="p-4 sm:p-5 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
            <span>Total Story Impressions</span>
            <Eye className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white font-display">
            {viewsValue}K
          </div>
          <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-bold">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>+18.4% vs previous cycle</span>
          </div>
        </div>

        <div className="p-4 sm:p-5 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
            <span>Unique Verified Readers</span>
            <Users className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white font-display">
            {readersValue}K
          </div>
          <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-bold">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>+14.8% reader retention</span>
          </div>
        </div>

        <div className="p-4 sm:p-5 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
            <span>Avg Read Completion</span>
            <Flame className="w-4 h-4 text-orange-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white font-display">
            8.4%
          </div>
          <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-bold">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>+1.2% industry benchmark</span>
          </div>
        </div>

        <div className="p-4 sm:p-5 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
            <span>Subscriber Pool Growth</span>
            <Sparkles className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white font-display">
            34.8K
          </div>
          <div className="flex items-center gap-1.5 text-xs text-blue-400 font-bold">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+2,140 active this cycle</span>
          </div>
        </div>

      </div>

      {/* Interactive Daily Trend Chart */}
      <div className="p-5 sm:p-6 rounded-3xl bg-[#0a1324]/90 border border-slate-800/80 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-amber-400" />
              <span>Readership & Engagement Trajectory ({timeframe.toUpperCase()})</span>
            </h3>
            <p className="text-xs text-slate-400">Daily breakdown of article reads and multimedia video plays</p>
          </div>
          <div className="flex items-center gap-4 text-xs font-medium">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-blue-500" />
              <span className="text-slate-300">Daily Reads</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-amber-400" />
              <span className="text-slate-300">Engagement %</span>
            </div>
          </div>
        </div>

        {/* SVG Chart */}
        <div className="h-56 w-full pt-4">
          <div className="h-full flex items-end gap-2 sm:gap-4 px-2 border-b border-slate-800">
            {ANALYTICS_TREND_DATA.map((point, idx) => {
              const heightPercent = Math.min(100, Math.round((point.views / 80000) * 100));
              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                  <div className="text-[10px] text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity font-mono whitespace-nowrap">
                    {(point.views / 1000).toFixed(1)}K
                  </div>
                  <div
                    style={{ height: `${heightPercent}%` }}
                    className="w-full max-w-[40px] rounded-t-xl bg-gradient-to-t from-blue-700 via-blue-500 to-amber-400 group-hover:from-blue-600 group-hover:to-amber-300 transition-all duration-300 relative shadow-sm"
                  />
                  <span className="text-[10px] text-slate-400 font-mono">
                    {point.date}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Two Column Section: Geography & Format Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Geographic Distribution (6 Cols) */}
        <div className="lg:col-span-6 p-5 sm:p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Globe className="w-4 h-4 text-blue-400" />
              <span>Audience Demographics & Regions</span>
            </h3>
            <span className="text-xs text-amber-400 font-bold">5 Regional Nodes</span>
          </div>

          <div className="space-y-3 pt-1">
            {AUDIENCE_REGIONS.map((reg, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-200 font-medium">{reg.region}</span>
                  <span className="font-bold text-amber-300">{reg.share} ({reg.count})</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-blue-600 to-amber-400 rounded-full"
                    style={{ width: reg.share }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Format Performance & Traffic (6 Cols) */}
        <div className="lg:col-span-6 p-5 sm:p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <PieChart className="w-4 h-4 text-purple-400" />
              <span>Format & Traffic Distribution</span>
            </h3>
            <span className="text-xs text-slate-400 font-medium">By Readership</span>
          </div>

          <div className="space-y-3">
            <div className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800/80 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-blue-900/40 text-blue-400">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">Investigative Articles</div>
                  <div className="text-[10px] text-slate-400">540.2K total views</div>
                </div>
              </div>
              <span className="text-xs font-bold text-blue-300">64%</span>
            </div>

            <div className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800/80 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-purple-900/40 text-purple-400">
                  <Video className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">AI Video Breakdowns</div>
                  <div className="text-[10px] text-slate-400">202.8K total views</div>
                </div>
              </div>
              <span className="text-xs font-bold text-purple-300">24%</span>
            </div>

            <div className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800/80 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-amber-900/40 text-amber-400">
                  <Mic className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">Audio News Briefs</div>
                  <div className="text-[10px] text-slate-400">99.6K total listens</div>
                </div>
              </div>
              <span className="text-xs font-bold text-amber-300">12%</span>
            </div>
          </div>
        </div>

      </div>

      {/* Top Performing Stories Leaderboard */}
      <div className="p-5 sm:p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Top Performing Stories</span>
            </h3>
            <p className="text-xs text-slate-400">Ranked by verified readership and average engagement rate</p>
          </div>
          <button
            onClick={() => onSelectTab('published')}
            className="text-xs text-amber-400 hover:text-amber-300 font-semibold cursor-pointer"
          >
            View All Stories →
          </button>
        </div>

        <div className="space-y-3">
          {topItems.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => onViewItem(item)}
              className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-amber-500/40 transition-all cursor-pointer flex items-center justify-between gap-4 group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-6 text-center font-display font-black text-base text-amber-400">
                  #{idx + 1}
                </span>
                <img
                  src={item.thumbnailUrl}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="w-14 h-10 rounded-xl object-cover bg-slate-900 shrink-0"
                />
                <div className="min-w-0">
                  <h4 className="text-xs font-bold text-white group-hover:text-amber-300 transition-colors truncate">
                    {item.title}
                  </h4>
                  <div className="text-[10px] text-slate-400">{item.category} • {item.publishedDate}</div>
                </div>
              </div>

              <div className="flex items-center gap-4 shrink-0 text-right">
                <div>
                  <div className="text-xs font-bold text-white">{item.viewsFormatted} views</div>
                  <div className="text-[10px] text-emerald-400 font-semibold">{item.engagementRate} eng</div>
                </div>
                <div className="hidden sm:block text-xs font-black text-amber-300">
                  {item.estimatedEarnings}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
