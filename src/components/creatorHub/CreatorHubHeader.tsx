import React, { useState } from 'react';
import { 
  Bell, 
  Settings, 
  Sparkles, 
  ShieldCheck, 
  Menu, 
  X,
  ExternalLink,
  ChevronDown
} from 'lucide-react';
import { CreatorProfile, CreatorNotification } from '../../types/creatorHub';

interface CreatorHubHeaderProps {
  profile: CreatorProfile;
  notifications: CreatorNotification[];
  onOpenSettings: () => void;
  onOpenProfile: () => void;
  onToggleMobileSidebar: () => void;
  isMobileSidebarOpen: boolean;
  onOpenNotifications: () => void;
  unreadCount: number;
}

export const CreatorHubHeader: React.FC<CreatorHubHeaderProps> = ({
  profile,
  onOpenSettings,
  onOpenProfile,
  onToggleMobileSidebar,
  isMobileSidebarOpen,
  onOpenNotifications,
  unreadCount
}) => {
  return (
    <header className="w-full bg-[#0a1324]/90 backdrop-blur-md border-b border-blue-900/40 sticky top-0 z-30 px-4 sm:px-6 lg:px-8 py-3.5 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        
        {/* Left: Mobile menu toggle + Hub Title & Subtitle */}
        <div className="flex items-center gap-3.5">
          <button
            onClick={onToggleMobileSidebar}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2 rounded-xl bg-slate-900/80 text-slate-300 hover:text-white border border-slate-700/60 transition-colors cursor-pointer"
          >
            {isMobileSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <div>
            <div className="flex items-center gap-2.5">
              <div className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse shadow-[0_0_8px_rgba(251,191,36,0.8)]" />
              <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight font-display flex items-center gap-2">
                <span>Creator Hub</span>
                <span className="hidden sm:inline-block text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-blue-900/60 border border-blue-500/40 text-blue-300">
                  v3.4 Studio
                </span>
              </h1>
            </div>
            <p className="text-xs text-slate-400 font-medium tracking-wide">
              Create. Publish. Grow.
            </p>
          </div>
        </div>

        {/* Right: Notification + Settings + Creator Profile Badge */}
        <div className="flex items-center gap-2.5 sm:gap-4">
          
          {/* Notifications Trigger */}
          <div className="relative">
            <button
              onClick={onOpenNotifications}
              aria-label="Notifications"
              className="p-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-amber-400 border border-slate-700/60 transition-all cursor-pointer relative"
            >
              <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-500 text-slate-950 font-black text-[9px] rounded-full flex items-center justify-center border-2 border-[#0a1324] animate-bounce">
                  {unreadCount}
                </span>
              )}
            </button>
          </div>

          {/* Settings Trigger */}
          <button
            onClick={onOpenSettings}
            aria-label="Creator Settings"
            className="p-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/60 transition-all cursor-pointer"
          >
            <Settings className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          {/* Profile Badge Pill */}
          <button
            onClick={onOpenProfile}
            className="flex items-center gap-2.5 pl-1.5 pr-3 py-1.5 rounded-2xl bg-gradient-to-r from-slate-900/90 to-blue-950/80 hover:to-blue-900/90 border border-blue-800/40 hover:border-amber-400/50 transition-all cursor-pointer group text-left"
          >
            <div className="relative">
              <img
                src={profile.avatar}
                alt={profile.name}
                referrerPolicy="no-referrer"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl object-cover ring-2 ring-amber-400/40 group-hover:ring-amber-400 transition-all shadow-sm"
              />
              <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-500 border-2 border-[#0a1324] rounded-full" />
            </div>

            <div className="hidden md:block">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold text-slate-100 group-hover:text-amber-300 transition-colors line-clamp-1">
                  {profile.name}
                </span>
                <ShieldCheck className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              </div>
              <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                <span className="text-amber-400/90 font-semibold">{profile.statusBadge}</span>
                <span>•</span>
                <span className="text-blue-300 font-bold">{profile.revSharePercentage}% Rev Share</span>
              </div>
            </div>

            <ChevronDown className="hidden sm:block w-3.5 h-3.5 text-slate-400 group-hover:text-white transition-colors ml-0.5" />
          </button>

        </div>

      </div>
    </header>
  );
};
