import React, { useState } from 'react';
import { 
  Settings, 
  ArrowLeft, 
  Bell, 
  Globe, 
  Building2, 
  ShieldCheck, 
  Save, 
  CheckCircle2, 
  AlertCircle, 
  Lock, 
  Key, 
  Sliders,
  Sparkles
} from 'lucide-react';
import { CreatorProfile, CreatorHubTab } from '../../../types/creatorHub';

interface SettingsWorkspaceProps {
  profile: CreatorProfile;
  onSelectTab: (tab: CreatorHubTab) => void;
  onUpdateProfile?: (updated: CreatorProfile) => void;
}

export const SettingsWorkspace: React.FC<SettingsWorkspaceProps> = ({
  profile,
  onSelectTab,
  onUpdateProfile
}) => {
  const [activeSection, setActiveSection] = useState<'editorial' | 'notifications' | 'payout' | 'security'>('editorial');

  // Form states
  const [defaultLanguage, setDefaultLanguage] = useState('English');
  const [defaultCategory, setDefaultCategory] = useState(profile.category || 'Science & DeepTech');
  const [autoSaveInterval, setAutoSaveInterval] = useState('30s');
  const [enableAIAssist, setEnableAIAssist] = useState(true);

  const [emailComments, setEmailComments] = useState(true);
  const [pushPayouts, setPushPayouts] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(true);
  const [milestoneAlerts, setMilestoneAlerts] = useState(true);

  const [bankName, setBankName] = useState(profile.bankDetails.bankName);
  const [accountHolder, setAccountHolder] = useState(profile.bankDetails.accountHolder);
  const [ifsc, setIfsc] = useState(profile.bankDetails.ifsc);
  const [upiId, setUpiId] = useState(profile.bankDetails.upiId);

  const [publicProfile, setPublicProfile] = useState(true);
  const [allowTips, setAllowTips] = useState(true);

  const [saveToast, setSaveToast] = useState<string | null>(null);

  const handleSaveSettings = () => {
    if (onUpdateProfile) {
      onUpdateProfile({
        ...profile,
        category: defaultCategory,
        bankDetails: {
          ...profile.bankDetails,
          bankName,
          accountHolder,
          ifsc,
          upiId
        }
      });
    }
    setSaveToast('Creator Desk settings updated and saved successfully.');
    setTimeout(() => setSaveToast(null), 3000);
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
          <span className="text-amber-300 font-bold">Creator Desk Settings</span>
        </div>

        <button
          onClick={handleSaveSettings}
          className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-xs shadow-xs transition-all cursor-pointer flex items-center gap-1.5"
        >
          <Save className="w-3.5 h-3.5" />
          <span>Save Changes</span>
        </button>
      </div>

      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-400">
          <Settings className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white font-display tracking-tight">
            Creator Desk & Studio Settings
          </h2>
          <p className="text-xs text-slate-400">
            Configure writing automation defaults, payout routing, notification webhooks, and public privacy preferences.
          </p>
        </div>
      </div>

      {/* Feedback Alert */}
      {saveToast && (
        <div className="p-3.5 rounded-2xl bg-emerald-500/20 border border-emerald-500/50 text-emerald-200 text-xs font-semibold flex items-center gap-2.5">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{saveToast}</span>
        </div>
      )}

      {/* Section Navigation Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-800 pb-2">
        <button
          onClick={() => setActiveSection('editorial')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
            activeSection === 'editorial'
              ? 'bg-blue-600 text-white shadow-md'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
          }`}
        >
          <Sliders className="w-3.5 h-3.5" />
          <span>Editorial & Studio</span>
        </button>

        <button
          onClick={() => setActiveSection('notifications')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
            activeSection === 'notifications'
              ? 'bg-blue-600 text-white shadow-md'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
          }`}
        >
          <Bell className="w-3.5 h-3.5" />
          <span>Notifications & Alerts</span>
        </button>

        <button
          onClick={() => setActiveSection('payout')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
            activeSection === 'payout'
              ? 'bg-blue-600 text-white shadow-md'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
          }`}
        >
          <Building2 className="w-3.5 h-3.5" />
          <span>Payout & Bank Account</span>
        </button>

        <button
          onClick={() => setActiveSection('security')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
            activeSection === 'security'
              ? 'bg-blue-600 text-white shadow-md'
              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
          }`}
        >
          <Lock className="w-3.5 h-3.5" />
          <span>Privacy & Security</span>
        </button>
      </div>

      {/* Main Settings Form Panels */}
      <div className="max-w-3xl space-y-6">
        
        {/* 1. Editorial & Studio Defaults */}
        {activeSection === 'editorial' && (
          <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-5">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Sliders className="w-4 h-4 text-amber-400" />
              <span>Editorial Workspace Defaults</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Default Writing Language</label>
                <select
                  value={defaultLanguage}
                  onChange={(e) => setDefaultLanguage(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-slate-200 text-xs focus:outline-hidden focus:border-amber-400"
                >
                  <option value="English">English</option>
                  <option value="Telugu">Telugu (తెలుగు)</option>
                  <option value="Hindi">Hindi (हिन्दी)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-300">Default Editorial Category</label>
                <select
                  value={defaultCategory}
                  onChange={(e) => setDefaultCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-slate-200 text-xs focus:outline-hidden focus:border-amber-400"
                >
                  <option value="Science & DeepTech">Science & DeepTech</option>
                  <option value="AI & Technology">AI & Technology</option>
                  <option value="Health & Medicine">Health & Medicine</option>
                  <option value="Telangana & Andhra News">Telangana & Andhra News</option>
                  <option value="National Governance">National Governance</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Draft Auto-Save Frequency</label>
              <select
                value={autoSaveInterval}
                onChange={(e) => setAutoSaveInterval(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-slate-200 text-xs focus:outline-hidden focus:border-amber-400"
              >
                <option value="15s">Every 15 seconds (High Frequency)</option>
                <option value="30s">Every 30 seconds (Recommended)</option>
                <option value="60s">Every 60 seconds</option>
              </select>
            </div>

            <div className="pt-2 border-t border-slate-800">
              <label className="flex items-center justify-between p-3 rounded-2xl bg-slate-950 border border-slate-800 cursor-pointer">
                <div>
                  <div className="text-xs font-bold text-white">Enable AI Writing & Grammar Assist</div>
                  <div className="text-[10px] text-slate-400">Suggest headlines, deks, and regional translations in real-time</div>
                </div>
                <input
                  type="checkbox"
                  checked={enableAIAssist}
                  onChange={(e) => setEnableAIAssist(e.target.checked)}
                  className="w-4 h-4 rounded-sm text-amber-500 border-slate-700 focus:ring-amber-400"
                />
              </label>
            </div>
          </div>
        )}

        {/* 2. Notifications & Alerts */}
        {activeSection === 'notifications' && (
          <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Bell className="w-4 h-4 text-blue-400" />
              <span>Notification Preferences</span>
            </h3>

            <div className="space-y-2.5">
              <label className="flex items-center justify-between p-3 rounded-2xl bg-slate-950 border border-slate-800 cursor-pointer">
                <div>
                  <div className="text-xs font-bold text-white">Reader Comment & Discussion Alerts</div>
                  <div className="text-[10px] text-slate-400">Get notified when readers post comments or questions on your stories</div>
                </div>
                <input
                  type="checkbox"
                  checked={emailComments}
                  onChange={(e) => setEmailComments(e.target.checked)}
                  className="w-4 h-4 rounded-sm text-amber-500 border-slate-700"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-2xl bg-slate-950 border border-slate-800 cursor-pointer">
                <div>
                  <div className="text-xs font-bold text-white">Payout & Bank Settlement Push Notifications</div>
                  <div className="text-[10px] text-slate-400">Instant alert when your monthly 70% rev-share is disbursed</div>
                </div>
                <input
                  type="checkbox"
                  checked={pushPayouts}
                  onChange={(e) => setPushPayouts(e.target.checked)}
                  className="w-4 h-4 rounded-sm text-amber-500 border-slate-700"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-2xl bg-slate-950 border border-slate-800 cursor-pointer">
                <div>
                  <div className="text-xs font-bold text-white">Weekly Readership Performance Digest</div>
                  <div className="text-[10px] text-slate-400">Receive weekly summary of reads, top stories, and new subscriber growth</div>
                </div>
                <input
                  type="checkbox"
                  checked={weeklyDigest}
                  onChange={(e) => setWeeklyDigest(e.target.checked)}
                  className="w-4 h-4 rounded-sm text-amber-500 border-slate-700"
                />
              </label>
            </div>
          </div>
        )}

        {/* 3. Payout & Bank Account */}
        {activeSection === 'payout' && (
          <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Building2 className="w-4 h-4 text-emerald-400" />
              <span>Direct Bank & UPI Settlement</span>
            </h3>

            <div className="space-y-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">Account Holder Name</label>
                <input
                  type="text"
                  value={accountHolder}
                  onChange={(e) => setAccountHolder(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs focus:outline-hidden focus:border-amber-400"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300">Bank & Branch Name</label>
                <input
                  type="text"
                  value={bankName}
                  onChange={(e) => setBankName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs focus:outline-hidden focus:border-amber-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300">IFSC Code</label>
                  <input
                    type="text"
                    value={ifsc}
                    onChange={(e) => setIfsc(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs font-mono focus:outline-hidden focus:border-amber-400"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300">Primary UPI ID (VPA)</label>
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs font-mono focus:outline-hidden focus:border-amber-400"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 4. Privacy & Security */}
        {activeSection === 'security' && (
          <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Lock className="w-4 h-4 text-purple-400" />
              <span>Privacy & Reader Access</span>
            </h3>

            <div className="space-y-2.5">
              <label className="flex items-center justify-between p-3 rounded-2xl bg-slate-950 border border-slate-800 cursor-pointer">
                <div>
                  <div className="text-xs font-bold text-white">Public Creator Profile Visibility</div>
                  <div className="text-[10px] text-slate-400">Allow readers and wire partners to browse your published archive and bio</div>
                </div>
                <input
                  type="checkbox"
                  checked={publicProfile}
                  onChange={(e) => setPublicProfile(e.target.checked)}
                  className="w-4 h-4 rounded-sm text-amber-500 border-slate-700"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-2xl bg-slate-950 border border-slate-800 cursor-pointer">
                <div>
                  <div className="text-xs font-bold text-white">Direct Reader Tips & Micro-Grants</div>
                  <div className="text-[10px] text-slate-400">Enable voluntary tips via UPI directly attached to your published articles</div>
                </div>
                <input
                  type="checkbox"
                  checked={allowTips}
                  onChange={(e) => setAllowTips(e.target.checked)}
                  className="w-4 h-4 rounded-sm text-amber-500 border-slate-700"
                />
              </label>
            </div>
          </div>
        )}

        {/* Bottom Save Action */}
        <div className="pt-2">
          <button
            onClick={handleSaveSettings}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-xs shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>Save All Desk Settings</span>
          </button>
        </div>

      </div>

    </div>
  );
};
