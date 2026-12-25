import React from 'react';
import { 
  LayoutDashboard, 
  PenTool, 
  UploadCloud, 
  FolderArchive, 
  FileEdit, 
  CheckCircle2, 
  BarChart3, 
  Wallet, 
  Bookmark, 
  User, 
  Settings, 
  Sparkles,
  Zap,
  ArrowUpRight,
  TrendingUp,
  X
} from 'lucide-react';
import { CreatorHubTab, CreatorProfile } from '../../types/creatorHub';

interface CreatorSidebarProps {
  activeTab: CreatorHubTab;
  onSelectTab: (tab: CreatorHubTab) => void;
  profile: CreatorProfile;
  draftsCount: number;
  publishedCount: number;
  onOpenCreateModal: () => void;
  onOpenUploadModal: () => void;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

export const CreatorSidebar: React.FC<CreatorSidebarProps> = ({
  activeTab,
  onSelectTab,
  profile,
  draftsCount,
  publishedCount,
  onOpenCreateModal,
  onOpenUploadModal,
  isMobileOpen,
  onCloseMobile
}) => {
  const navItems: {
    id: CreatorHubTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: string | number;
    badgeColor?: string;
  }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'create', label: 'Create Content', icon: PenTool },
    { id: 'upload', label: 'Upload Content', icon: UploadCloud },
    { id: 'my-content', label: 'My Content', icon: FolderArchive, badge: draftsCount + publishedCount },
    { id: 'drafts', label: 'Drafts', icon: FileEdit, badge: draftsCount, badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/40' },
    { id: 'published', label: 'Published', icon: CheckCircle2, badge: publishedCount, badgeColor: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'earnings', label: 'Earnings', icon: Wallet, badge: '₹48.2K', badgeColor: 'bg-blue-500/20 text-blue-300 border-blue-500/40' },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const handleItemClick = (item: typeof navItems[0]) => {
    onSelectTab(item.id);
    onCloseMobile();
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#08101e] border-r border-blue-950/70 p-4 sm:p-5 text-slate-300 overflow-y-auto">
      
      {/* Top Mobile Close Bar */}
      <div className="lg:hidden flex items-center justify-between pb-4 mb-3 border-b border-slate-800/80">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span className="font-bold text-sm text-white font-display">Creator Studio Menu</span>
        </div>
        <button
          onClick={onCloseMobile}
          className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Primary Action Buttons */}
      <div className="space-y-2 mb-6">
        <button
          onClick={() => {
            onSelectTab('create');
            onCloseMobile();
          }}
          className="w-full py-2.5 px-3.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-300 hover:to-amber-500 text-slate-950 font-bold text-xs shadow-[0_0_15px_rgba(245,158,11,0.3)] transition-all cursor-pointer flex items-center justify-center gap-2 group"
        >
          <PenTool className="w-4 h-4 group-hover:rotate-12 transition-transform" />
          <span>+ Create Content</span>
        </button>

        <button
          onClick={() => {
            onSelectTab('upload');
            onCloseMobile();
          }}
          className="w-full py-2 px-3 rounded-xl bg-slate-900/90 hover:bg-slate-800/90 text-slate-200 hover:text-white font-semibold text-xs border border-slate-700/60 transition-colors cursor-pointer flex items-center justify-center gap-2"
        >
          <UploadCloud className="w-4 h-4 text-blue-400" />
          <span>Upload Content</span>
        </button>
      </div>

      {/* Main Navigation List */}
      <div className="space-y-1 flex-1">
        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-3 py-1">
          Workspace
        </div>

        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleItemClick(item)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer group ${
                isActive
                  ? 'bg-gradient-to-r from-blue-900/60 to-blue-950/40 text-amber-300 border border-blue-700/50 shadow-xs'
                  : 'text-slate-300 hover:text-white hover:bg-slate-900/60'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon
                  className={`w-4 h-4 transition-colors ${
                    isActive ? 'text-amber-400' : 'text-slate-400 group-hover:text-blue-400'
                  }`}
                />
                <span>{item.label}</span>
              </div>

              {item.badge !== undefined && (
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                    item.badgeColor || 'bg-slate-800/80 text-slate-300 border-slate-700/60'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Creator Status Mini Card */}
      <div className="mt-6 pt-4 border-t border-slate-800/80">
        <div className="p-3.5 rounded-2xl bg-gradient-to-br from-[#0c1830] to-[#0a1222] border border-blue-900/50 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-400 flex items-center gap-1">
              <Zap className="w-3 h-3 text-amber-400 fill-amber-400" />
              Pro Tier
            </span>
            <span className="text-[10px] font-bold text-emerald-400">70% Split</span>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-[11px] text-slate-300 font-medium">
              <span>Next Payout</span>
              <span className="font-bold text-amber-300">Sep 5, 2026</span>
            </div>
            <div className="w-full bg-slate-800/90 h-1.5 rounded-full overflow-hidden">
              <div className="bg-gradient-to-r from-blue-500 to-amber-400 h-full w-[84%]" />
            </div>
          </div>

          <p className="text-[10px] text-slate-400 leading-tight">
            Direct UPI & NEFT Settlement to HDFC Bank.
          </p>
        </div>
      </div>

    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 min-h-[calc(100vh-65px)] sticky top-[65px] self-start z-20">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {isMobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs transition-opacity"
            onClick={onCloseMobile}
          />
          <div className="relative w-72 max-w-full h-full shadow-2xl z-10 animate-in slide-in-from-left duration-200">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};
