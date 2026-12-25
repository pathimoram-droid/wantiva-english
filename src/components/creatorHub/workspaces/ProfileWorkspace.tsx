import React, { useState } from 'react';
import { 
  User, 
  ArrowLeft, 
  Edit3, 
  ShieldCheck, 
  MapPin, 
  Globe, 
  Twitter, 
  Linkedin, 
  Award, 
  Sparkles, 
  Eye, 
  CheckCircle2, 
  FileText, 
  TrendingUp, 
  Share2,
  Calendar,
  Layers,
  Heart
} from 'lucide-react';
import { CreatorProfile, CreatorHubTab, CreatorItem } from '../../../types/creatorHub';

interface ProfileWorkspaceProps {
  profile: CreatorProfile;
  items: CreatorItem[];
  onSelectTab: (tab: CreatorHubTab) => void;
  onEditProfile: () => void;
  onViewItem: (item: CreatorItem) => void;
}

export const ProfileWorkspace: React.FC<ProfileWorkspaceProps> = ({
  profile,
  items,
  onSelectTab,
  onEditProfile,
  onViewItem
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'published' | 'about'>('published');
  const [copiedProfile, setCopiedProfile] = useState(false);

  const publishedItems = items.filter(i => i.status === 'Published');

  const handleShareProfile = () => {
    navigator.clipboard?.writeText(profile.website || `https://wantiva.in/creators/${profile.handle.replace('@', '')}`);
    setCopiedProfile(true);
    setTimeout(() => setCopiedProfile(false), 2500);
  };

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
          <span className="text-amber-300 font-bold">Public Creator Profile</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleShareProfile}
            className="px-3 py-1.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/60 text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5"
          >
            <Share2 className="w-3.5 h-3.5 text-blue-400" />
            <span>{copiedProfile ? 'Copied!' : 'Share Profile'}</span>
          </button>

          <button
            onClick={onEditProfile}
            className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-xs shadow-xs transition-all cursor-pointer flex items-center gap-1.5"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Edit Profile</span>
          </button>
        </div>
      </div>

      {/* Header Profile Hero Card */}
      <div className="rounded-3xl bg-[#0a1324]/90 border border-slate-800 overflow-hidden shadow-xl">
        
        {/* Cover Image */}
        <div className="relative h-44 sm:h-56 w-full bg-slate-950">
          <img
            src={profile.coverImage}
            alt="Cover"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a1324] via-transparent to-transparent" />
        </div>

        {/* Profile Details Container */}
        <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-0 relative space-y-5">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-16 sm:-mt-20">
            {/* Avatar */}
            <div className="relative">
              <img
                src={profile.avatar}
                alt={profile.name}
                referrerPolicy="no-referrer"
                className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl object-cover ring-4 ring-[#0a1324] border-2 border-amber-400/80 shadow-2xl bg-slate-900"
              />
              {profile.verified && (
                <div className="absolute bottom-1 right-1 p-1.5 rounded-xl bg-amber-500 text-slate-950 shadow-md">
                  <ShieldCheck className="w-4 h-4" />
                </div>
              )}
            </div>

            {/* Top Stat Pills */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="px-3.5 py-1.5 rounded-2xl bg-slate-900/90 border border-slate-700/80 text-center">
                <div className="text-base font-black text-white">{profile.followersFormatted}</div>
                <div className="text-[10px] text-slate-400 font-medium uppercase">Followers</div>
              </div>
              <div className="px-3.5 py-1.5 rounded-2xl bg-slate-900/90 border border-slate-700/80 text-center">
                <div className="text-base font-black text-white">{profile.totalArticlesCount}</div>
                <div className="text-[10px] text-slate-400 font-medium uppercase">Stories</div>
              </div>
              <div className="px-3.5 py-1.5 rounded-2xl bg-slate-900/90 border border-slate-700/80 text-center">
                <div className="text-base font-black text-blue-300">{profile.totalViewsFormatted}</div>
                <div className="text-[10px] text-slate-400 font-medium uppercase">Total Views</div>
              </div>
              <div className="px-3.5 py-1.5 rounded-2xl bg-slate-900/90 border border-slate-700/80 text-center">
                <div className="text-base font-black text-emerald-400">{profile.revSharePercentage}%</div>
                <div className="text-[10px] text-slate-400 font-medium uppercase">Rev Share</div>
              </div>
            </div>
          </div>

          {/* Name, Role & Badges */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl sm:text-2xl font-black text-white font-display">
                {profile.name}
              </h2>
              <span className="text-xs text-amber-400 font-mono font-medium">
                {profile.handle}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-bold">
                {profile.statusBadge}
              </span>
            </div>

            <p className="text-xs sm:text-sm font-medium text-slate-300">
              {profile.role} • <span className="text-blue-300 font-semibold">{profile.category}</span>
            </p>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl pt-1">
              {profile.bio}
            </p>

            {/* Meta Tags: Location, Joined, Links */}
            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-slate-400">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-500" />
                {profile.location}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-slate-500" />
                {profile.joinedDate}
              </span>
              <a
                href={profile.website}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1 text-amber-400 hover:underline"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>{profile.website.replace('https://', '')}</span>
              </a>
              <span className="flex items-center gap-1 text-blue-400">
                <Twitter className="w-3.5 h-3.5" />
                {profile.twitterHandle}
              </span>
              <span className="flex items-center gap-1 text-blue-300">
                <Linkedin className="w-3.5 h-3.5" />
                {profile.linkedinHandle}
              </span>
            </div>

          </div>

        </div>

      </div>

      {/* Sub-Tabs: Published Stories vs Credential Dossier */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
        <button
          onClick={() => setActiveSubTab('published')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeSubTab === 'published'
              ? 'bg-blue-600 text-white shadow-md'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
          }`}
        >
          Published Stories ({publishedItems.length})
        </button>

        <button
          onClick={() => setActiveSubTab('about')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeSubTab === 'about'
              ? 'bg-blue-600 text-white shadow-md'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
          }`}
        >
          Editorial Credentials & Beats
        </button>
      </div>

      {/* Published Stories Tab */}
      {activeSubTab === 'published' && (
        <div className="space-y-4">
          {publishedItems.length === 0 ? (
            <div className="rounded-3xl bg-slate-900/60 border border-slate-800 p-8 text-center text-slate-400 text-xs">
              No published stories to display on your public profile yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {publishedItems.map((item) => (
                <div
                  key={item.id}
                  onClick={() => onViewItem(item)}
                  className="p-4 rounded-3xl bg-slate-900/80 border border-slate-800 hover:border-blue-500/40 transition-all cursor-pointer flex gap-3.5 group"
                >
                  <img
                    src={item.thumbnailUrl}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="w-24 h-20 rounded-2xl object-cover bg-slate-950 shrink-0"
                  />
                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
                      <span className="text-amber-400 font-semibold">{item.category}</span>
                      <span>•</span>
                      <span>{item.publishedDate}</span>
                    </div>
                    <h4 className="text-xs font-bold text-white group-hover:text-amber-300 transition-colors line-clamp-2">
                      {item.title}
                    </h4>
                    <div className="flex items-center gap-3 text-[10px] text-slate-400 pt-1">
                      <span className="flex items-center gap-1 text-slate-200 font-semibold">
                        <Eye className="w-3 h-3 text-blue-400" />
                        {item.viewsFormatted}
                      </span>
                      <span className="flex items-center gap-1 text-rose-400">
                        <Heart className="w-3 h-3" />
                        {item.likes}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Editorial Credentials & Beats Tab */}
      {activeSubTab === 'about' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          
          <div className="p-5 sm:p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-400" />
              <span>Editorial Beats & Specializations</span>
            </h3>
            
            <div className="flex flex-wrap gap-2 pt-1">
              {['Quantum Systems', 'AI Diagnostics', 'Telangana DeepTech', 'Genomic Sovereignty', 'Bio-Semiconductors', 'Clinical Radiology'].map((b) => (
                <span
                  key={b}
                  className="px-3 py-1.5 rounded-xl bg-blue-950/70 border border-blue-800/60 text-blue-300 text-xs font-medium"
                >
                  #{b}
                </span>
              ))}
            </div>
          </div>

          <div className="p-5 sm:p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Verification Credentials</span>
            </h3>

            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between py-1 border-b border-slate-800">
                <span className="text-slate-400">Press Accreditation</span>
                <span className="font-bold text-emerald-400">Verified Press Fellow</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800">
                <span className="text-slate-400">Tier Status</span>
                <span className="font-bold text-amber-300">Level 4 Top Voice</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800">
                <span className="text-slate-400">Copyright Compliance</span>
                <span className="font-bold text-white">100% Clean Record</span>
              </div>
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
