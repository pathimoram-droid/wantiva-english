import React from 'react';
import { 
  Wallet, 
  ArrowUpRight, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  ArrowRight,
  TrendingUp,
  Banknote,
  DollarSign
} from 'lucide-react';
import { CreatorProfile } from '../../types/creatorHub';

interface EarningsPreviewCardProps {
  profile: CreatorProfile;
  onOpenEarningsModal: () => void;
}

export const EarningsPreviewCard: React.FC<EarningsPreviewCardProps> = ({
  profile,
  onOpenEarningsModal
}) => {
  return (
    <div className="w-full rounded-3xl bg-gradient-to-b from-[#0c182d]/95 via-[#0a1426]/95 to-slate-950/95 border border-blue-900/50 p-5 sm:p-7 shadow-xl space-y-6 relative overflow-hidden group">
      
      {/* Background ambient gold & blue glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between relative z-10">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
            <Wallet className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight font-display">
              Earnings & Direct Settlement
            </h3>
            <p className="text-xs text-slate-400">
              70% direct revenue share model with auto-NEFT
            </p>
          </div>
        </div>

        <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-xs font-bold">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
          <span>Auto-Payout Active</span>
        </span>
      </div>

      {/* Primary Highlight Earnings Metric Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 relative z-10">
        
        {/* Estimated Earnings */}
        <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-950/90 to-blue-950/60 border border-blue-800/40">
          <span className="text-[11px] font-semibold text-slate-400 block mb-1">
            Estimated Earnings
          </span>
          <div className="text-xl sm:text-2xl font-black text-amber-400 font-display">
            ₹1,85,420
          </div>
          <span className="text-[10px] text-amber-300/80 font-medium block mt-1">
            Q3 Projected Total
          </span>
        </div>

        {/* This Month */}
        <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-950/90 to-slate-900/90 border border-slate-800">
          <span className="text-[11px] font-semibold text-slate-400 block mb-1">
            This Month (Aug)
          </span>
          <div className="text-xl sm:text-2xl font-black text-white font-display">
            ₹48,200
          </div>
          <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-0.5 mt-1">
            <ArrowUpRight className="w-2.5 h-2.5" />
            <span>+14.2% vs July</span>
          </span>
        </div>

        {/* Total Earnings */}
        <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-950/90 to-slate-900/90 border border-slate-800">
          <span className="text-[11px] font-semibold text-slate-400 block mb-1">
            Total Earnings
          </span>
          <div className="text-xl sm:text-2xl font-black text-white font-display">
            ₹6,42,800
          </div>
          <span className="text-[10px] text-slate-400 font-medium block mt-1">
            Lifetime Net Payouts
          </span>
        </div>

        {/* Pending Clearance */}
        <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-950/90 to-slate-900/90 border border-slate-800">
          <span className="text-[11px] font-semibold text-slate-400 block mb-1">
            Pending Clearance
          </span>
          <div className="text-xl sm:text-2xl font-black text-blue-300 font-display">
            ₹14,500
          </div>
          <span className="text-[10px] text-blue-300/80 font-medium block mt-1">
            Processing in 48h
          </span>
        </div>

      </div>

      {/* Settlement Info & Action Button */}
      <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
        
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Primary Account: <strong className="text-white font-bold">{profile.bankDetails.bankName}</strong> ({profile.bankDetails.accountNumberMasked})</span>
          </div>
          <p className="text-[11px] text-slate-400">
            Next scheduled NEFT settlement: <strong className="text-amber-400">{profile.bankDetails.nextPayoutDate}</strong> (UPI Ref: {profile.bankDetails.upiId})
          </p>
        </div>

        <button
          onClick={onOpenEarningsModal}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-xs shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 shrink-0 transform active:scale-95"
        >
          <span>View Earnings Breakdown</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>

      </div>

    </div>
  );
};
