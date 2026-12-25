import React, { useState } from 'react';
import { 
  Users, 
  ShieldCheck, 
  Sparkles, 
  UserPlus, 
  UserCheck, 
  ArrowRight,
  TrendingUp,
  FileText
} from 'lucide-react';
import { FeaturedCreator } from '../../types/creatorHub';
import { FEATURED_CREATORS_LIST } from '../../data/creatorHubData';

export const FeaturedCreatorsSection: React.FC = () => {
  const [creators, setCreators] = useState<FeaturedCreator[]>(FEATURED_CREATORS_LIST);

  const toggleFollow = (id: string) => {
    setCreators(prev =>
      prev.map(c => {
        if (c.id === id) {
          const nextFollowing = !c.isFollowing;
          const nextCount = nextFollowing ? c.followersNum + 1 : c.followersNum - 1;
          const formatted = (nextCount / 1000).toFixed(1) + 'K';
          return {
            ...c,
            isFollowing: nextFollowing,
            followersNum: nextCount,
            followers: formatted
          };
        }
        return c;
      })
    );
  };

  return (
    <div className="w-full space-y-4">
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight font-display flex items-center gap-2">
            <Users className="w-4 h-4 text-amber-400" />
            <span>Featured Creators & Bureau Leads</span>
          </h3>
          <p className="text-xs text-slate-400">
            Connect and collaborate with verified investigative journalists across South Asia
          </p>
        </div>
      </div>

      {/* Grid of Creator Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {creators.map((creator) => (
          <div
            key={creator.id}
            className="group rounded-2xl bg-gradient-to-b from-slate-900/90 via-[#0a1220]/90 to-slate-950/95 border border-slate-800/80 hover:border-blue-700/60 p-4.5 flex flex-col justify-between shadow-lg hover:shadow-xl transition-all duration-200"
          >
            
            <div className="space-y-3">
              {/* Avatar + Top Badge */}
              <div className="flex items-start justify-between gap-3">
                <div className="relative">
                  <img
                    src={creator.avatar}
                    alt={creator.name}
                    referrerPolicy="no-referrer"
                    className="w-13 h-13 rounded-2xl object-cover ring-2 ring-slate-700 group-hover:ring-amber-400 transition-all shadow-md"
                  />
                  {creator.verified && (
                    <div className="absolute -bottom-1 -right-1 p-0.5 bg-amber-400 rounded-md text-slate-950 shadow-xs">
                      <ShieldCheck className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>

                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-950/80 text-blue-300 border border-blue-800/60 truncate max-w-[120px]">
                  {creator.topBadge}
                </span>
              </div>

              {/* Name & Handle */}
              <div>
                <h4 className="text-sm font-bold text-white group-hover:text-amber-300 transition-colors font-display line-clamp-1">
                  {creator.name}
                </h4>
                <p className="text-[11px] text-slate-400 font-mono">
                  {creator.handle}
                </p>
                <p className="text-xs text-slate-300 line-clamp-1 mt-1 font-medium">
                  {creator.role}
                </p>
              </div>

              {/* Category & Articles Count */}
              <div className="flex items-center justify-between text-xs text-slate-400 pt-1 border-t border-slate-800/60">
                <span className="text-[10px] font-semibold text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded">
                  {creator.category}
                </span>
                <span className="text-[11px] text-slate-400 flex items-center gap-1">
                  <FileText className="w-3 h-3 text-slate-400" />
                  {creator.articlesCount} stories
                </span>
              </div>
            </div>

            {/* Bottom Row: Followers & Follow button */}
            <div className="pt-3 mt-3 border-t border-slate-800/80 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-slate-400 block">Followers</span>
                <span className="text-xs font-black text-white font-display">{creator.followers}</span>
              </div>

              <button
                onClick={() => toggleFollow(creator.id)}
                className={`px-3.5 py-1.5 rounded-xl font-bold text-xs transition-all cursor-pointer flex items-center gap-1.5 shadow-xs ${
                  creator.isFollowing
                    ? 'bg-slate-800 text-slate-200 hover:bg-rose-950/40 hover:text-rose-400 border border-slate-700'
                    : 'bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-[0_0_12px_rgba(245,158,11,0.25)]'
                }`}
              >
                {creator.isFollowing ? (
                  <>
                    <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Following</span>
                  </>
                ) : (
                  <>
                    <UserPlus className="w-3.5 h-3.5" />
                    <span>Follow</span>
                  </>
                )}
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
