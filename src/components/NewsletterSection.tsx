import React, { useState } from 'react';
import { Mail, CheckCircle2, Sparkles, Send, ShieldCheck, Bell } from 'lucide-react';

export const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [selectedTopics, setSelectedTopics] = useState<string[]>([
    'Daily Morning Brief',
    'AI & Deep Tech Intelligence',
    'Telangana & AP Pulse'
  ]);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const availableTopics = [
    'Daily Morning Brief',
    'AI & Deep Tech Intelligence',
    'Telangana & AP Pulse',
    'Indian Markets & Economy',
    'Tollywood & Culture',
    'Creator Weekly'
  ];

  const toggleTopic = (topic: string) => {
    if (selectedTopics.includes(topic)) {
      setSelectedTopics(selectedTopics.filter((t) => t !== topic));
    } else {
      setSelectedTopics([...selectedTopics, topic]);
    }
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    setIsSubscribed(true);
  };

  return (
    <section className="w-full bg-[#0b192e] text-white py-12 border-b border-slate-800 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-gradient-to-br from-slate-900 via-[#0f2744] to-[#0a192f] border border-slate-700/80 rounded-3xl p-6 sm:p-10 shadow-2xl relative">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Info Column (7 Cols) */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 bg-amber-400/10 border border-amber-400/30 text-amber-400 px-3 py-1 rounded-full text-xs font-bold">
                <Bell className="w-3.5 h-3.5" />
                <span>WANTIVA DIRECT • 7:00 AM IST DISPATCH</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-white font-display leading-tight">
                Stay Ahead of India’s News, AI Revolution & Regional Dynamics
              </h2>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Join over <strong className="text-white">180,000+</strong> leaders, technologists, journalists, and civic citizens. Curated by expert editors with AI fact verification and zero spam.
              </p>

              {/* Topic Pills Selection */}
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">
                  Select your preferred briefing editions:
                </span>
                <div className="flex flex-wrap gap-2">
                  {availableTopics.map((topic) => {
                    const isChecked = selectedTopics.includes(topic);
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => toggleTopic(topic)}
                        className={`text-xs font-semibold px-3 py-1.5 rounded-lg border transition-all cursor-pointer flex items-center gap-1.5 ${
                          isChecked
                            ? 'bg-amber-400 text-slate-950 border-amber-400 font-bold'
                            : 'bg-slate-950/60 text-slate-300 border-slate-700 hover:bg-slate-900'
                        }`}
                      >
                        {isChecked && <CheckCircle2 className="w-3.5 h-3.5" />}
                        <span>{topic}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Form Column (5 Cols) */}
            <div className="lg:col-span-5">
              {isSubscribed ? (
                <div className="bg-emerald-950/80 border border-emerald-500/50 rounded-2xl p-6 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white">You're Subscribed!</h3>
                  <p className="text-xs text-slate-200">
                    A welcome dispatch is on its way to <strong className="text-emerald-300">{email}</strong> with today's Top 5 news briefings.
                  </p>
                  <button
                    onClick={() => {
                      setIsSubscribed(false);
                      setEmail('');
                    }}
                    className="text-xs text-amber-400 hover:underline font-semibold"
                  >
                    Subscribe another email address
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="bg-slate-950/90 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                      Your Email Address:
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@organization.com or gmail"
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 font-sans"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-sm shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>Get Daily News & AI Dispatch</span>
                    <Send className="w-4 h-4 text-slate-950" />
                  </button>

                  <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1">
                    <span className="flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                      100% Privacy Protected
                    </span>
                    <span>1-click unsubscribe anytime</span>
                  </div>
                </form>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
