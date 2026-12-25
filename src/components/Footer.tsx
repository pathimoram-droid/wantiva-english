import React from 'react';
import { 
  Sparkles, 
  MapPin, 
  Mail, 
  ShieldCheck, 
  Globe2, 
  FileText, 
  Award, 
  ArrowUp,
  Radio,
  Share2
} from 'lucide-react';
import { CATEGORIES_LIST } from '../data/newsData';
import { CategoryType } from '../types/news';

interface FooterProps {
  onNavigate: (view: 'home' | 'news' | 'ai-studio' | 'creator-hub') => void;
  onSelectCategory: (category: CategoryType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onSelectCategory }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const bureaus = [
    { city: 'Hyderabad Bureau', state: 'Telangana', address: 'HITEC City Phase 2, Hyderabad 500081' },
    { city: 'Amaravati Bureau', state: 'Andhra Pradesh', address: 'MG Road, Vijayawada 520010' },
    { city: 'New Delhi National Bureau', state: 'National', address: 'Press Enclave, New Delhi 110017' },
    { city: 'Bengaluru Tech Desk', state: 'Karnataka', address: 'Indiranagar 100ft Rd, Bengaluru 560038' },
    { city: 'Mumbai Financial Bureau', state: 'Maharashtra', address: 'BKC Bandra East, Mumbai 400051' },
  ];

  return (
    <footer className="w-full bg-[#071324] text-slate-300 border-t border-slate-800">
      
      {/* 1. Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 mb-12">
          
          {/* Col 1 (4 Cols): Brand & Mission */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => onNavigate('home')}>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-900 to-slate-900 flex items-center justify-center text-white font-extrabold text-xl shadow-md border border-blue-800">
                <span className="font-display">W</span>
              </div>
              <span className="text-2xl font-black tracking-tight text-white font-display">
                WANTIVA<span className="text-amber-400">.IN</span>
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              WANTIVA.IN is India’s independent, AI-powered digital news and creator platform. Combining rigorous ground reporting across Telangana, Andhra Pradesh, and National desks with next-generation AI fact verification.
            </p>

            <div className="pt-2 flex flex-wrap gap-2 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1 bg-slate-900 px-2.5 py-1 rounded border border-slate-800 text-emerald-400">
                <ShieldCheck className="w-3.5 h-3.5" />
                Zero Fake News Protocol
              </span>
              <span className="inline-flex items-center gap-1 bg-slate-900 px-2.5 py-1 rounded border border-slate-800 text-amber-400">
                <Sparkles className="w-3.5 h-3.5" />
                Indic AI Powered
              </span>
            </div>
          </div>

          {/* Col 2 (2 Cols): Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">Platform</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-white transition-colors cursor-pointer">
                  Home Overview
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('news')} className="hover:text-white transition-colors cursor-pointer">
                  All News Feed
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('ai-studio')} className="hover:text-white transition-colors cursor-pointer text-amber-300 font-semibold">
                  ✨ WANTIVA AI Studio
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('creator-hub')} className="hover:text-white transition-colors cursor-pointer">
                  Creator Hub & Revenue
                </button>
              </li>
              <li>
                <span className="text-slate-500">Audio Briefing Desk</span>
              </li>
              <li>
                <span className="text-slate-500">Fact-Check Registry</span>
              </li>
            </ul>
          </div>

          {/* Col 3 (3 Cols): Categories Hub */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">Key News Desks</h4>
            <div className="grid grid-cols-2 gap-2 text-xs text-slate-400">
              {['Telangana', 'Andhra Pradesh', 'Technology', 'AI', 'India', 'World', 'Business', 'Science', 'Sports', 'Entertainment', 'Health', 'Yoga'].map((c) => (
                <button
                  key={c}
                  onClick={() => {
                    onSelectCategory(c as CategoryType);
                    onNavigate('news');
                  }}
                  className="text-left hover:text-white transition-colors cursor-pointer truncate"
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Col 4 (3 Cols): Editorial Compliance & Grievance */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">Editorial & Compliance</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Compliant with the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021.
            </p>
            <div className="bg-slate-900 p-3 rounded-lg border border-slate-800 text-[11px] space-y-1">
              <span className="font-bold text-slate-200 block">Resident Grievance Officer:</span>
              <span className="text-slate-400 block">grievance-officer@wantiva.in</span>
              <span className="text-slate-500 block">HITEC City, Hyderabad, Telangana</span>
            </div>
          </div>

        </div>

        {/* 2. Regional Bureaus Bar */}
        <div className="pt-8 border-t border-slate-800">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-amber-400" />
            WANTIVA Regional News Bureaus & Newsrooms
          </h4>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {bureaus.map((b) => (
              <div key={b.city} className="bg-slate-900/60 p-3 rounded-lg border border-slate-800/80 text-xs">
                <span className="font-bold text-slate-200 block">{b.city}</span>
                <span className="text-[11px] text-amber-400/90 font-medium block">{b.state}</span>
                <span className="text-[10px] text-slate-400 block mt-1">{b.address}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Bottom Legal & Back to Top */}
        <div className="pt-8 mt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © 2026 WANTIVA.IN Media Network Pvt. Ltd. All Rights Reserved. Made for Indian Journalism & Creator Empowerment.
          </div>

          <div className="flex items-center gap-4">
            <span className="hover:text-slate-300 cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-slate-300 cursor-pointer">Terms of Service</span>
            <span>•</span>
            <span className="hover:text-slate-300 cursor-pointer">Fact Check Policy</span>
            <span>•</span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 text-amber-400 hover:text-amber-300 font-bold ml-2 cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
