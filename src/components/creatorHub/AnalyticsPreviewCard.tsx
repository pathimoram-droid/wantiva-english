import React, { useState } from 'react';
import { 
  TrendingUp, 
  BarChart2, 
  Eye, 
  Flame, 
  Users, 
  Globe, 
  Sparkles,
  Calendar,
  ArrowUpRight
} from 'lucide-react';
import { ANALYTICS_TREND_DATA, AUDIENCE_REGIONS } from '../../data/creatorHubData';

export const AnalyticsPreviewCard: React.FC = () => {
  const [timeframe, setTimeframe] = useState<'7D' | '30D' | '90D' | '1Y'>('30D');
  const [hoveredPointIndex, setHoveredPointIndex] = useState<number | null>(null);

  // SVG Chart Dimensions & Computations
  const width = 600;
  const height = 220;
  const paddingX = 40;
  const paddingY = 30;

  const data = ANALYTICS_TREND_DATA;
  const maxViews = Math.max(...data.map(d => d.views)) * 1.15;
  const minViews = Math.min(...data.map(d => d.views)) * 0.8;

  const getX = (index: number) => {
    return paddingX + (index / (data.length - 1)) * (width - 2 * paddingX);
  };

  const getY = (val: number) => {
    return height - paddingY - ((val - minViews) / (maxViews - minViews)) * (height - 2 * paddingY);
  };

  const points = data.map((d, i) => `${getX(i)},${getY(d.views)}`).join(' ');
  const areaPoints = `${getX(0)},${height - paddingY} ${points} ${getX(data.length - 1)},${height - paddingY}`;

  return (
    <div className="w-full rounded-3xl bg-gradient-to-b from-slate-900/95 via-[#0b1424]/95 to-slate-950/95 border border-slate-800/80 p-5 sm:p-7 shadow-xl space-y-6">
      
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-blue-500/20 text-blue-400 border border-blue-500/30">
              <BarChart2 className="w-4 h-4" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight font-display">
              Audience & Growth Analytics
            </h3>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time reader retention, impression velocity & geographic reach
          </p>
        </div>

        {/* Timeframe Selector */}
        <div className="flex items-center gap-1 bg-slate-950/80 p-1 rounded-xl border border-slate-800 self-start sm:self-auto">
          {(['7D', '30D', '90D', '1Y'] as const).map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                timeframe === tf
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      {/* Metric Highlights Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
            <span>Daily Active Readers</span>
            <Eye className="w-3.5 h-3.5 text-blue-400" />
          </div>
          <div className="text-xl font-black text-white font-display">62.8K</div>
          <span className="text-[10px] font-bold text-emerald-400 flex items-center gap-0.5 mt-0.5">
            <ArrowUpRight className="w-3 h-3" />
            <span>+21.4% vs prev</span>
          </span>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
            <span>Engagement Score</span>
            <Flame className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <div className="text-xl font-black text-white font-display">11.8%</div>
          <span className="text-[10px] font-bold text-emerald-400 flex items-center gap-0.5 mt-0.5">
            <ArrowUpRight className="w-3 h-3" />
            <span>+1.6% completion</span>
          </span>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
            <span>New Subscribers</span>
            <Users className="w-3.5 h-3.5 text-purple-400" />
          </div>
          <div className="text-xl font-black text-white font-display">+2,140</div>
          <span className="text-[10px] font-bold text-purple-300 mt-0.5 block">
            94% Paid Conversion
          </span>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
            <span>Avg Read Time</span>
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <div className="text-xl font-black text-white font-display">4m 38s</div>
          <span className="text-[10px] font-bold text-amber-300 mt-0.5 block">
            Top 2% on WANTIVA
          </span>
        </div>
      </div>

      {/* Interactive Chart Container */}
      <div className="space-y-2">
        <div className="flex justify-between items-center text-xs text-slate-400">
          <span className="font-semibold text-slate-300">Impression Velocity & Views Trend</span>
          <span className="text-amber-400 font-mono text-[11px]">Hover nodes for daily telemetry</span>
        </div>

        <div className="relative w-full bg-slate-950/80 rounded-2xl border border-slate-800/80 p-2 sm:p-4 overflow-hidden">
          
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-48 sm:h-56">
            <defs>
              <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.4" />
                <stop offset="60%" stopColor="#3b82f6" stopOpacity="0.05" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="50%" stopColor="#60a5fa" />
                <stop offset="100%" stopColor="#fbbf24" />
              </linearGradient>
            </defs>

            {/* Grid horizontal lines */}
            {[0.2, 0.4, 0.6, 0.8].map((ratio, idx) => {
              const y = height - paddingY - ratio * (height - 2 * paddingY);
              return (
                <line
                  key={idx}
                  x1={paddingX}
                  y1={y}
                  x2={width - paddingX}
                  y2={y}
                  stroke="#1e293b"
                  strokeDasharray="4 4"
                  strokeWidth="1"
                />
              );
            })}

            {/* Gradient Area Fill */}
            <polygon points={areaPoints} fill="url(#chartGradient)" />

            {/* Main Spline Polyline */}
            <polyline
              fill="none"
              stroke="url(#lineGradient)"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={points}
            />

            {/* Interactive Data Dots */}
            {data.map((d, i) => {
              const cx = getX(i);
              const cy = getY(d.views);
              const isHovered = hoveredPointIndex === i;

              return (
                <g key={i} className="cursor-pointer">
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isHovered ? 7 : 4.5}
                    fill={isHovered ? '#fbbf24' : '#1e3a8a'}
                    stroke={isHovered ? '#fff' : '#60a5fa'}
                    strokeWidth={isHovered ? '2.5' : '2'}
                    className="transition-all duration-150"
                    onMouseEnter={() => setHoveredPointIndex(i)}
                    onMouseLeave={() => setHoveredPointIndex(null)}
                  />
                  {/* Date labels on bottom axis */}
                  <text
                    x={cx}
                    y={height - 10}
                    textAnchor="middle"
                    fill="#64748b"
                    fontSize="10"
                    fontWeight="600"
                  >
                    {d.date}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Floating Hover Tooltip */}
          {hoveredPointIndex !== null && (
            <div 
              className="absolute top-4 left-1/2 -translate-x-1/2 bg-slate-900/95 border border-blue-500/60 rounded-xl px-3.5 py-2 shadow-2xl text-center pointer-events-none animate-in fade-in zoom-in-95 duration-100"
            >
              <div className="text-[10px] text-slate-400 font-bold uppercase">{data[hoveredPointIndex].date}</div>
              <div className="text-sm font-black text-amber-300 font-display">
                {data[hoveredPointIndex].views.toLocaleString()} Views
              </div>
              <div className="text-[10px] text-slate-300 flex items-center justify-center gap-2 mt-0.5">
                <span>Engagement: <strong>{data[hoveredPointIndex].engagement}%</strong></span>
                <span>•</span>
                <span className="text-emerald-400 font-bold">₹{data[hoveredPointIndex].earnings.toLocaleString()}</span>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Regional Audience Breakdown */}
      <div className="pt-2 space-y-3 border-t border-slate-800/80">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold text-white flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5 text-blue-400" />
            Top Reader Geographies
          </span>
          <span className="text-slate-400">South Asia & Global NRIs</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {AUDIENCE_REGIONS.map((item, idx) => (
            <div key={idx} className="p-2.5 rounded-xl bg-slate-950/40 border border-slate-800/60 space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-slate-300">{item.region}</span>
                <span className="font-bold text-amber-400">{item.share}</span>
              </div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-amber-400 h-full rounded-full" 
                  style={{ width: item.share }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
