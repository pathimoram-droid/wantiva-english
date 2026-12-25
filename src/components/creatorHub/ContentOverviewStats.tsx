import React from 'react';
import { 
  FileText, 
  CheckCircle2, 
  Clock, 
  Eye, 
  Flame, 
  Users, 
  TrendingUp,
  ArrowUpRight,
  Sparkles
} from 'lucide-react';
import { CreatorStatMetric } from '../../types/creatorHub';

interface ContentOverviewStatsProps {
  stats: CreatorStatMetric[];
}

export const ContentOverviewStats: React.FC<ContentOverviewStatsProps> = ({ stats }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'FileText': return FileText;
      case 'CheckCircle2': return CheckCircle2;
      case 'Clock': return Clock;
      case 'Eye': return Eye;
      case 'Flame': return Flame;
      case 'Users': return Users;
      default: return Sparkles;
    }
  };

  const getAccent = (id: string) => {
    switch (id) {
      case 'stat-total-content':
        return {
          iconColor: 'text-blue-400',
          bgColor: 'from-blue-500/10 to-transparent',
          borderColor: 'border-blue-900/50',
          hoverBorder: 'hover:border-blue-500/50'
        };
      case 'stat-published':
        return {
          iconColor: 'text-emerald-400',
          bgColor: 'from-emerald-500/10 to-transparent',
          borderColor: 'border-emerald-950/60',
          hoverBorder: 'hover:border-emerald-500/50'
        };
      case 'stat-drafts':
        return {
          iconColor: 'text-amber-400',
          bgColor: 'from-amber-500/10 to-transparent',
          borderColor: 'border-amber-950/60',
          hoverBorder: 'hover:border-amber-500/50'
        };
      case 'stat-views':
        return {
          iconColor: 'text-sky-400',
          bgColor: 'from-sky-500/10 to-transparent',
          borderColor: 'border-sky-950/60',
          hoverBorder: 'hover:border-sky-500/50'
        };
      case 'stat-engagement':
        return {
          iconColor: 'text-rose-400',
          bgColor: 'from-rose-500/10 to-transparent',
          borderColor: 'border-rose-950/60',
          hoverBorder: 'hover:border-rose-500/50'
        };
      case 'stat-followers':
        return {
          iconColor: 'text-indigo-400',
          bgColor: 'from-indigo-500/10 to-transparent',
          borderColor: 'border-indigo-950/60',
          hoverBorder: 'hover:border-indigo-500/50'
        };
      default:
        return {
          iconColor: 'text-amber-400',
          bgColor: 'from-amber-500/10 to-transparent',
          borderColor: 'border-slate-800',
          hoverBorder: 'hover:border-slate-700'
        };
    }
  };

  return (
    <div className="w-full space-y-3.5">
      <div className="flex items-center justify-between">
        <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight font-display">
          Content Overview & Performance
        </h3>
        <span className="text-xs text-slate-400">
          Last 30 days real-time sync
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
        {stats.map((stat) => {
          const Icon = getIcon(stat.iconName);
          const accent = getAccent(stat.id);

          return (
            <div
              key={stat.id}
              className={`relative rounded-2xl bg-gradient-to-b from-slate-900/90 via-[#0a1220]/90 to-slate-950/95 border ${accent.borderColor} ${accent.hoverBorder} p-4 sm:p-4.5 flex flex-col justify-between shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl group`}
            >
              {/* Subtle top-right ambient flare */}
              <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl ${accent.bgColor} rounded-bl-full pointer-events-none`} />

              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <div className={`p-2 rounded-xl bg-slate-800/80 border border-slate-700/60 ${accent.iconColor} group-hover:scale-110 transition-transform`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 rounded flex items-center gap-0.5">
                    <ArrowUpRight className="w-2.5 h-2.5" />
                    <span>{stat.change.split(' ')[0]}</span>
                  </span>
                </div>

                <span className="text-xs font-semibold text-slate-400 block truncate">
                  {stat.label}
                </span>

                <div className="text-2xl sm:text-3xl font-black text-white font-display tracking-tight mt-1 group-hover:text-amber-300 transition-colors">
                  {stat.value}
                </div>
              </div>

              <div className="mt-3 pt-2 border-t border-slate-800/60 text-[10px] text-slate-400 truncate">
                {stat.timeframe}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
