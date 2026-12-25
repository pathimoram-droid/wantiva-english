import React, { useState } from 'react';
import { 
  Wallet, 
  ArrowLeft, 
  DollarSign, 
  TrendingUp, 
  CheckCircle2, 
  Download, 
  Building2, 
  ShieldCheck, 
  Zap, 
  Calendar, 
  Clock, 
  FileText,
  AlertCircle,
  Sparkles
} from 'lucide-react';
import { CreatorProfile, CreatorHubTab, EarningsRecord } from '../../../types/creatorHub';
import { EARNINGS_HISTORY } from '../../../data/creatorHubData';

interface EarningsWorkspaceProps {
  profile: CreatorProfile;
  onSelectTab: (tab: CreatorHubTab) => void;
  onOpenEarningsModal?: () => void;
}

export const EarningsWorkspace: React.FC<EarningsWorkspaceProps> = ({
  profile,
  onSelectTab,
  onOpenEarningsModal
}) => {
  const [earningsList, setEarningsList] = useState<EarningsRecord[]>(EARNINGS_HISTORY);
  const [downloadNotice, setDownloadNotice] = useState<string | null>(null);

  const handleDownloadInvoice = (item: EarningsRecord) => {
    setDownloadNotice(`Downloading official tax statement for ${item.month} (Ref: ${item.transactionRef})...`);
    setTimeout(() => setDownloadNotice(null), 3000);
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
          <span className="text-amber-300 font-bold">Earnings & Payouts</span>
        </div>

        {onOpenEarningsModal && (
          <button
            onClick={onOpenEarningsModal}
            className="px-3.5 py-1.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/60 text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5"
          >
            <FileText className="w-3.5 h-3.5 text-blue-400" />
            <span>Tax Statement Summary</span>
          </button>
        )}
      </div>

      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
          <Wallet className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white font-display tracking-tight">
            Creator Monetization & Direct Payouts
          </h2>
          <p className="text-xs text-slate-400">
            Transparent 70% revenue share tracking, ad impressions, subscriber bonus pool, and automated bank settlements.
          </p>
        </div>
      </div>

      {/* Feedback notice */}
      {downloadNotice && (
        <div className="p-3.5 rounded-2xl bg-emerald-500/20 border border-emerald-500/50 text-emerald-200 text-xs font-semibold flex items-center gap-2.5">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{downloadNotice}</span>
        </div>
      )}

      {/* Top Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Next Payout Card */}
        <div className="p-5 rounded-3xl bg-gradient-to-br from-[#0e2246] to-[#0a162e] border border-blue-800/60 space-y-2 relative overflow-hidden shadow-lg">
          <div className="flex items-center justify-between text-xs text-blue-200 font-semibold">
            <span>Current Balance (Pending Payout)</span>
            <span className="p-1.5 rounded-lg bg-amber-500/20 text-amber-400">
              <Zap className="w-3.5 h-3.5" />
            </span>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-amber-400 font-display">
            ₹48,200
          </div>
          <div className="flex items-center gap-1.5 text-xs text-blue-300">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            <span>Auto-NEFT on {profile.bankDetails.nextPayoutDate}</span>
          </div>
        </div>

        {/* Lifetime Disbursed */}
        <div className="p-5 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
            <span>Lifetime Disbursed</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white font-display">
            ₹2,16,420
          </div>
          <div className="text-xs text-emerald-400 font-bold flex items-center gap-1">
            <span>4 Cycles Successfully Settled</span>
          </div>
        </div>

        {/* Rev Share Rate */}
        <div className="p-5 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
            <span>Revenue Share Model</span>
            <ShieldCheck className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-blue-300 font-display">
            {profile.revSharePercentage}%
          </div>
          <div className="text-xs text-slate-400">
            Verified Pro Tier creator split
          </div>
        </div>

        {/* Quality Bonus */}
        <div className="p-5 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold">
            <span>Avg Revenue / 10K Views</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-black text-white font-display">
            ₹3,400
          </div>
          <div className="text-xs text-emerald-400 font-bold">
            Top 5% creator benchmark
          </div>
        </div>

      </div>

      {/* Middle Grid: Revenue Streams & Bank Settlement Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Revenue Streams Breakdown (7 Cols) */}
        <div className="lg:col-span-7 p-5 sm:p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Current Cycle Revenue Breakdown (August 2026)</span>
            </h3>
            <span className="text-xs font-bold text-emerald-400">Gross ₹68,857</span>
          </div>

          <div className="space-y-3 pt-1">
            <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800/80 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-200 font-semibold">Ad Impression Revenue Share (70%)</span>
                <span className="font-bold text-white">₹24,600 (51%)</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                <div className="h-full bg-blue-500 rounded-full w-[51%]" />
              </div>
              <p className="text-[10px] text-slate-400">Calculated from 842.6K verified page impressions</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800/80 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-200 font-semibold">Subscriber Pool & Member Reads</span>
                <span className="font-bold text-white">₹18,600 (39%)</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                <div className="h-full bg-purple-500 rounded-full w-[39%]" />
              </div>
              <p className="text-[10px] text-slate-400">Weighted by premium WANTIVA reader reading time</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800/80 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-200 font-semibold">Quality & Speed Editorial Bonus</span>
                <span className="font-bold text-emerald-400">₹5,000 (10%)</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full w-[10%]" />
              </div>
              <p className="text-[10px] text-slate-400">Front page featured story bonus for Quantum Processor scoop</p>
            </div>
          </div>
        </div>

        {/* Bank & Settlement Details (5 Cols) */}
        <div className="lg:col-span-5 p-5 sm:p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Building2 className="w-4 h-4 text-blue-400" />
                <span>Connected Bank Account</span>
              </h3>
              <span className="px-2 py-0.5 rounded-md bg-emerald-950 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold">
                Verified
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Bank Name</span>
                <span className="font-semibold text-white">{profile.bankDetails.bankName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Account Holder</span>
                <span className="font-semibold text-white">{profile.bankDetails.accountHolder}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Account Number</span>
                <span className="font-mono text-slate-200">{profile.bankDetails.accountNumberMasked}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">IFSC Code</span>
                <span className="font-mono text-slate-200">{profile.bankDetails.ifsc}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Primary UPI ID</span>
                <span className="font-mono text-amber-400">{profile.bankDetails.upiId}</span>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={() => onSelectTab('settings')}
              className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              Update Bank / UPI Details
            </button>
          </div>
        </div>

      </div>

      {/* Payout History & Tax Invoices Table */}
      <div className="rounded-3xl bg-slate-900/80 border border-slate-800 overflow-hidden space-y-0">
        <div className="p-5 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Calendar className="w-4 h-4 text-amber-400" />
              <span>Historical Payout Records & Tax Invoices</span>
            </h3>
            <p className="text-xs text-slate-400">Complete records of monthly disbursements with downloadable statements</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950/90 text-slate-400 font-bold uppercase tracking-wider text-[10px] border-b border-slate-800">
              <tr>
                <th className="py-3.5 px-4">Billing Cycle</th>
                <th className="py-3.5 px-3">Gross Earnings</th>
                <th className="py-3.5 px-3">Net Disbursed</th>
                <th className="py-3.5 px-3">Payout Status</th>
                <th className="py-3.5 px-3">Disbursement Date</th>
                <th className="py-3.5 px-4 text-right">Tax Invoice</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 text-slate-300">
              {earningsList.map((record) => (
                <tr key={record.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-white">
                    {record.month}
                    <div className="text-[10px] text-slate-400 font-mono font-normal">
                      Ref: {record.transactionRef}
                    </div>
                  </td>

                  <td className="py-3.5 px-3 text-slate-300">
                    {record.grossFormatted}
                  </td>

                  <td className="py-3.5 px-3 font-bold text-amber-300">
                    {record.netFormatted}
                  </td>

                  <td className="py-3.5 px-3">
                    <span
                      className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold border ${
                        record.status === 'Paid'
                          ? 'bg-emerald-950 text-emerald-300 border-emerald-500/40'
                          : 'bg-blue-950 text-blue-300 border-blue-500/40'
                      }`}
                    >
                      {record.status}
                    </span>
                  </td>

                  <td className="py-3.5 px-3 text-slate-300">
                    {record.payoutDate}
                  </td>

                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => handleDownloadInvoice(record)}
                      className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Download className="w-3 h-3 text-blue-400" />
                      <span>PDF</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
