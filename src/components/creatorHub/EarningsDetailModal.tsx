import React, { useState } from 'react';
import { 
  X, 
  Wallet, 
  Sparkles, 
  ShieldCheck, 
  Download, 
  CheckCircle2, 
  Clock, 
  TrendingUp, 
  ArrowUpRight,
  Receipt,
  Building,
  CreditCard
} from 'lucide-react';
import { CreatorProfile, EarningsRecord } from '../../types/creatorHub';
import { EARNINGS_HISTORY } from '../../data/creatorHubData';

interface EarningsDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: CreatorProfile;
}

export const EarningsDetailModal: React.FC<EarningsDetailModalProps> = ({
  isOpen,
  onClose,
  profile
}) => {
  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleDownloadInvoice = (id: string) => {
    setDownloadSuccess(id);
    setTimeout(() => setDownloadSuccess(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 animate-in fade-in duration-200">
      <div className="bg-[#0b1424] border border-blue-900/50 w-full max-w-3xl rounded-3xl shadow-2xl overflow-hidden flex flex-col text-slate-200 max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-[#08101e] px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
              <Wallet className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white font-display">
                Earnings Statement & Payout Logs
              </h3>
              <p className="text-[11px] text-slate-400">
                Transparent 70% direct revenue split, subscriptions & NEFT settlements
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* Summary Box */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-950/90 to-blue-950/60 border border-blue-800/40">
              <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
                This Month Net Payout
              </span>
              <div className="text-2xl font-black text-amber-400 font-display">
                ₹48,200
              </div>
              <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-0.5 mt-1">
                <ArrowUpRight className="w-2.5 h-2.5" />
                <span>+14.2% vs last month</span>
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
                Lifetime Total Earned
              </span>
              <div className="text-2xl font-black text-white font-display">
                ₹6,42,800
              </div>
              <span className="text-[10px] text-slate-400 mt-1 block">
                Across 48 published stories
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800">
              <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
                Next Payout Date
              </span>
              <div className="text-xl font-black text-blue-300 font-display">
                Sep 05, 2026
              </div>
              <span className="text-[10px] text-amber-400 mt-1 block">
                Auto-NEFT to HDFC Bank
              </span>
            </div>
          </div>

          {/* Revenue Stream Breakdown */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              August 2026 Revenue Composition
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1">
                <span className="text-slate-400">70% Ad Revenue Share</span>
                <div className="text-base font-bold text-white">₹24,600</div>
                <span className="text-[10px] text-slate-500">Based on 842.6K reads</span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1">
                <span className="text-slate-400">Subscriber Premium Desk</span>
                <div className="text-base font-bold text-white">₹18,600</div>
                <span className="text-[10px] text-slate-500">2,140 paid supporters</span>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1">
                <span className="text-slate-400">Quality Editorial Bonus</span>
                <div className="text-base font-bold text-emerald-400">+₹5,000</div>
                <span className="text-[10px] text-slate-500">Front page lead tier</span>
              </div>
            </div>
          </div>

          {/* Payout Logs Table */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Historical Payout Logs
            </h4>

            <div className="rounded-2xl bg-slate-950/80 border border-slate-800 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-900/90 text-slate-400 border-b border-slate-800">
                    <tr>
                      <th className="p-3.5 font-bold">Month</th>
                      <th className="p-3.5 font-bold">Gross Total</th>
                      <th className="p-3.5 font-bold">Net Payout (70%)</th>
                      <th className="p-3.5 font-bold">Status</th>
                      <th className="p-3.5 font-bold">Transaction Ref</th>
                      <th className="p-3.5 font-bold text-right">Invoice</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80">
                    {EARNINGS_HISTORY.map((rec) => (
                      <tr key={rec.id} className="hover:bg-slate-900/40 transition-colors">
                        <td className="p-3.5 font-semibold text-white">{rec.month}</td>
                        <td className="p-3.5 text-slate-400">{rec.grossFormatted}</td>
                        <td className="p-3.5 font-bold text-amber-400">{rec.netFormatted}</td>
                        <td className="p-3.5">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            rec.status === 'Paid'
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                              : 'bg-amber-500/20 text-amber-300 border border-amber-500/30 animate-pulse'
                          }`}>
                            {rec.status}
                          </span>
                        </td>
                        <td className="p-3.5 font-mono text-[11px] text-slate-400">{rec.transactionRef}</td>
                        <td className="p-3.5 text-right">
                          <button
                            onClick={() => handleDownloadInvoice(rec.id)}
                            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
                            title="Download Tax Invoice"
                          >
                            {downloadSuccess === rec.id ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                            ) : (
                              <Download className="w-4 h-4" />
                            )}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Linked Bank Account Card */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-950/40 to-slate-900/60 border border-blue-900/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-blue-500/20 text-blue-400 border border-blue-500/30 shrink-0">
                <Building className="w-5 h-5" />
              </div>
              <div>
                <span className="text-slate-400 block">Registered Bank Account</span>
                <span className="font-bold text-white">{profile.bankDetails.bankName} • {profile.bankDetails.accountNumberMasked}</span>
                <span className="text-[11px] text-slate-400 block mt-0.5">IFSC: {profile.bankDetails.ifsc} • UPI ID: {profile.bankDetails.upiId}</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span className="text-[11px] text-emerald-300 font-semibold">TDS & GST Compliant</span>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="bg-[#08101e] px-6 py-3.5 border-t border-slate-800 flex justify-between items-center text-xs">
          <span className="text-slate-400">
            Automated NEFT settled by 5th of each month
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold cursor-pointer"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
