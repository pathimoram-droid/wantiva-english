import React, { useState } from 'react';
import { 
  X, 
  Settings, 
  Sparkles, 
  ShieldCheck, 
  Globe, 
  Bell, 
  Wallet, 
  Key, 
  CheckCircle2,
  Save,
  Radio
} from 'lucide-react';
import { CreatorProfile } from '../../types/creatorHub';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: CreatorProfile;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  profile
}) => {
  const [autoDubbing, setAutoDubbing] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [payoutDigest, setPayoutDigest] = useState(true);
  const [seoCopilot, setSeoCopilot] = useState(true);
  const [saved, setSaved] = useState(false);

  if (!isOpen) return null;

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 animate-in fade-in duration-200">
      <div className="bg-[#0b1424] border border-blue-900/50 w-full max-w-xl rounded-3xl shadow-2xl overflow-hidden flex flex-col text-slate-200">
        
        {/* Header */}
        <div className="bg-[#08101e] px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-blue-500/20 text-blue-400 border border-blue-500/30">
              <Settings className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white font-display">
                Creator Hub Settings & Automation
              </h3>
              <p className="text-[11px] text-slate-400">
                Configure regional translation, notifications, and settlement parameters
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
        <div className="p-6 space-y-4 text-xs">
          
          {saved ? (
            <div className="py-8 text-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className="text-base font-bold text-white">Settings Saved!</h4>
            </div>
          ) : (
            <>
              {/* Toggles */}
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800">
                  <div className="space-y-0.5">
                    <span className="font-bold text-white block">Automated Telugu & Hindi AI Dubbing</span>
                    <span className="text-[11px] text-slate-400">Auto-generate regional audio briefs when publishing stories.</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setAutoDubbing(!autoDubbing)}
                    className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${
                      autoDubbing ? 'bg-amber-400' : 'bg-slate-700'
                    }`}
                  >
                    <span
                      className={`w-4 h-4 rounded-full bg-slate-950 absolute top-1 transition-transform ${
                        autoDubbing ? 'right-1' : 'left-1'
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800">
                  <div className="space-y-0.5">
                    <span className="font-bold text-white block">AI SEO & Fact-Checking Radar</span>
                    <span className="text-[11px] text-slate-400">Run background multi-source verification and optimize keywords.</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSeoCopilot(!seoCopilot)}
                    className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${
                      seoCopilot ? 'bg-amber-400' : 'bg-slate-700'
                    }`}
                  >
                    <span
                      className={`w-4 h-4 rounded-full bg-slate-950 absolute top-1 transition-transform ${
                        seoCopilot ? 'right-1' : 'left-1'
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800">
                  <div className="space-y-0.5">
                    <span className="font-bold text-white block">Monthly Payout Statement Alerts</span>
                    <span className="text-[11px] text-slate-400">Receive WhatsApp and email invoice breakdown on the 5th.</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPayoutDigest(!payoutDigest)}
                    className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${
                      payoutDigest ? 'bg-amber-400' : 'bg-slate-700'
                    }`}
                  >
                    <span
                      className={`w-4 h-4 rounded-full bg-slate-950 absolute top-1 transition-transform ${
                        payoutDigest ? 'right-1' : 'left-1'
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* Settlement info */}
              <div className="p-3.5 rounded-2xl bg-blue-950/30 border border-blue-900/40 space-y-1">
                <div className="flex items-center gap-2 text-amber-300 font-bold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Verified 70% Revenue Share Protocol</span>
                </div>
                <p className="text-[11px] text-slate-300">
                  Your creator desk is linked to <strong className="text-white">{profile.bankDetails.bankName}</strong>. Revenue splits are cryptographically reconciled against verified reader sessions.
                </p>
              </div>
            </>
          )}

        </div>

        {/* Footer */}
        <div className="bg-[#08101e] px-6 py-3.5 border-t border-slate-800 flex justify-end gap-2.5">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-bold text-slate-400 hover:text-white"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md transition-colors cursor-pointer"
          >
            Save Settings
          </button>
        </div>

      </div>
    </div>
  );
};
