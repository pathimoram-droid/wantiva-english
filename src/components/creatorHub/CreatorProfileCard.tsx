import React from 'react';
import { 
  User, 
  ShieldCheck, 
  Edit3, 
  MapPin, 
  Globe, 
  Twitter, 
  Linkedin, 
  FileText, 
  Users, 
  Calendar,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { CreatorProfile } from '../../types/creatorHub';

interface CreatorProfileCardProps {
  profile: CreatorProfile;
  onEditProfile: () => void;
}

export const CreatorProfileCard: React.FC<CreatorProfileCardProps> = ({
  profile,
  onEditProfile
}) => {
  return (
    <div className="w-full rounded-3xl bg-gradient-to-b from-slate-900/95 via-[#0b1424]/95 to-slate-950/95 border border-slate-800/80 shadow-xl overflow-hidden group">
      
      {/* Cover Image */}
      <div className="relative h-28 sm:h-36 w-full bg-slate-950 overflow-hidden">
        <img
          src={profile.coverImage}
          alt="Creator banner cover"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

        {/* Top Badges */}
        <div className="absolute top-3 right-3 flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-[10px] font-bold text-amber-300 border border-amber-400/30 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-amber-400" />
            <span>{profile.statusBadge}</span>
          </span>
        </div>
      </div>

      {/* Profile Body */}
      <div className="p-5 sm:p-7 pt-0 relative space-y-4">
        
        {/* Avatar + Action Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-12 sm:-mt-14 mb-2">
          <div className="relative inline-block">
            <img
              src={profile.avatar}
              alt={profile.name}
              referrerPolicy="no-referrer"
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover ring-4 ring-slate-900 border-2 border-amber-400 shadow-xl bg-slate-900"
            />
            <div className="absolute -bottom-1 -right-1 p-1 bg-amber-400 rounded-lg text-slate-950 shadow-md">
              <ShieldCheck className="w-4 h-4 fill-slate-950 text-amber-400" />
            </div>
          </div>

          <button
            onClick={onEditProfile}
            className="self-start sm:self-auto px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white font-bold text-xs border border-slate-700 transition-colors cursor-pointer flex items-center gap-1.5 shadow-sm"
          >
            <Edit3 className="w-3.5 h-3.5 text-amber-400" />
            <span>Edit Profile</span>
          </button>
        </div>

        {/* Name, Handle, and Category */}
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-xl font-bold text-white font-display tracking-tight">
              {profile.name}
            </h3>
            <span className="text-xs text-amber-400 font-mono font-medium">
              {profile.handle}
            </span>
          </div>

          <p className="text-xs font-semibold text-blue-400 mt-0.5">
            {profile.role}
          </p>

          <div className="flex items-center gap-2 mt-2">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-950 text-blue-300 border border-blue-800/60">
              {profile.category}
            </span>
            <span className="text-[11px] text-slate-400 flex items-center gap-1">
              <MapPin className="w-3 h-3 text-slate-400" />
              {profile.location}
            </span>
          </div>
        </div>

        {/* Bio */}
        <p className="text-xs text-slate-300 leading-relaxed">
          {profile.bio}
        </p>

        {/* Stats Row: Followers, Content count */}
        <div className="grid grid-cols-3 gap-2.5 py-3 border-y border-slate-800/80 text-center">
          <div className="p-2 rounded-xl bg-slate-950/60 border border-slate-800">
            <span className="text-[10px] text-slate-400 block mb-0.5">Followers</span>
            <span className="text-base font-black text-white font-display">{profile.followersFormatted}</span>
          </div>
          <div className="p-2 rounded-xl bg-slate-950/60 border border-slate-800">
            <span className="text-[10px] text-slate-400 block mb-0.5">Content Count</span>
            <span className="text-base font-black text-amber-300 font-display">{profile.totalArticlesCount}</span>
          </div>
          <div className="p-2 rounded-xl bg-slate-950/60 border border-slate-800">
            <span className="text-[10px] text-slate-400 block mb-0.5">Avg Engagement</span>
            <span className="text-base font-black text-emerald-400 font-display">{profile.avgEngagementRate}</span>
          </div>
        </div>

        {/* Social Links Footer */}
        <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
          <div className="flex items-center gap-3">
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-slate-800/80 hover:bg-blue-600 hover:text-white transition-colors"
            >
              <Twitter className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-slate-800/80 hover:bg-blue-700 hover:text-white transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
            </a>
            <a
              href={profile.website}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-slate-800/80 hover:bg-amber-500 hover:text-slate-950 transition-colors"
            >
              <Globe className="w-3.5 h-3.5" />
            </a>
          </div>

          <span className="text-[11px] text-slate-400 flex items-center gap-1">
            <Calendar className="w-3 h-3 text-slate-400" />
            {profile.joinedDate}
          </span>
        </div>

      </div>

    </div>
  );
};
