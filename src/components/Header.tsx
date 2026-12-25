import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  Bookmark, 
  Sparkles, 
  TrendingUp, 
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Menu, 
  X, 
  Sun, 
  Moon, 
  Volume2, 
  Globe, 
  Radio, 
  ArrowRight,
  ShieldCheck,
  Award,
  Flame,
  Clock,
  Compass,
  CloudSun,
  Activity
} from 'lucide-react';
import { MARKET_DATA, CATEGORIES_LIST } from '../data/newsData';
import { CategoryType, MarketIndex, LiveWeatherResponse } from '../types/news';
import { getLiveWeather } from '../services/newsDataService';

export type EditionOption = 
  | 'India (National)' 
  | 'Telangana' 
  | 'Andhra Pradesh' 
  | 'Global Edition' 
  | 'తెలుగు (Telugu)';

interface HeaderProps {
  currentView: 'home' | 'news' | 'ai-studio' | 'creator-hub';
  onNavigate: (view: 'home' | 'news' | 'ai-studio' | 'creator-hub') => void;
  selectedCategory: CategoryType;
  onSelectCategory: (category: CategoryType) => void;
  savedArticlesCount: number;
  onOpenBookmarks: () => void;
  onOpenSearch: () => void;
  onOpenAudioBrief: () => void;
  onOpenCreatorApplyModal?: () => void;
  marketData?: MarketIndex[];
  selectedEdition?: string;
  onSelectEdition?: (edition: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigate,
  selectedCategory,
  onSelectCategory,
  savedArticlesCount,
  onOpenBookmarks,
  onOpenSearch,
  onOpenAudioBrief,
  onOpenCreatorApplyModal,
  marketData = MARKET_DATA,
  selectedEdition = 'India (National)',
  onSelectEdition
}) => {
  const activeMarkets = marketData && marketData.length > 0 ? marketData : MARKET_DATA;
  const [currentDate, setCurrentDate] = useState<string>('');
  const [currentIstTime, setCurrentIstTime] = useState<string>('');
  const [currentEdition, setCurrentEdition] = useState<string>(selectedEdition);
  const [isEditionDropdownOpen, setIsEditionDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMarketIndex, setActiveMarketIndex] = useState(0);
  
  // Live Weather State for Hyderabad & Delhi
  const [weatherData, setWeatherData] = useState<LiveWeatherResponse>({
    hyderabad: { city: 'Hyderabad', temperature: 29, condition: 'Partly Cloudy', humidity: 55 },
    delhi: { city: 'Delhi', temperature: 27, condition: 'Clear', humidity: 50 },
    status: 'live'
  });

  const categoriesScrollRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Sync external selectedEdition prop
  useEffect(() => {
    if (selectedEdition && selectedEdition !== currentEdition) {
      setCurrentEdition(selectedEdition);
    }
  }, [selectedEdition]);

  // Close dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsEditionDropdownOpen(false);
      }
    };
    if (isEditionDropdownOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [isEditionDropdownOpen]);

  // Scroll active category into view
  useEffect(() => {
    if (selectedCategory && categoriesScrollRef.current) {
      const activeEl = document.getElementById(
        `cat-btn-${selectedCategory.toLowerCase().replace(/[^a-z0-9]/g, '-')}`
      );
      if (activeEl) {
        activeEl.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
      }
    }
  }, [selectedCategory]);

  // 1. LIVE IST Time & Dynamic Date (Asia/Kolkata timezone)
  useEffect(() => {
    const updateDateTime = () => {
      const now = new Date();
      
      // Dynamic Date in IST
      const dateOptions: Intl.DateTimeFormatOptions = { 
        timeZone: 'Asia/Kolkata',
        weekday: 'long', 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
      };
      setCurrentDate(now.toLocaleDateString('en-IN', dateOptions));

      // Dynamic Clock in IST (HH:MM:SS AM/PM)
      const timeOptions: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      };
      setCurrentIstTime(now.toLocaleTimeString('en-IN', timeOptions));
    };

    updateDateTime();
    const timeInterval = setInterval(updateDateTime, 1000);

    return () => clearInterval(timeInterval);
  }, []);

  // 2. Fetch Live Weather for Hyderabad and Delhi
  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const data = await getLiveWeather();
        if (data && data.hyderabad && data.delhi) {
          setWeatherData(data);
        }
      } catch (err) {
        console.warn('Weather fetch warning:', err);
      }
    };

    fetchWeather();
    // Re-fetch weather every 3 minutes
    const weatherInterval = setInterval(fetchWeather, 3 * 60 * 1000);
    return () => clearInterval(weatherInterval);
  }, []);

  // 3. Markets Ticker Rotation
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveMarketIndex((prev) => (prev + 1) % activeMarkets.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [activeMarkets.length]);

  const scrollCategories = (direction: 'left' | 'right') => {
    if (categoriesScrollRef.current) {
      categoriesScrollRef.current.scrollBy({
        left: direction === 'left' ? -200 : 200,
        behavior: 'smooth'
      });
    }
  };

  const handleEditionChange = (edition: EditionOption) => {
    setCurrentEdition(edition);
    setIsEditionDropdownOpen(false);

    if (onSelectEdition) {
      onSelectEdition(edition);
    }

    // Automatically update news context based on selected region/edition
    if (edition === 'Telangana') {
      onSelectCategory('Telangana');
      onNavigate('news');
    } else if (edition === 'Andhra Pradesh') {
      onSelectCategory('Andhra Pradesh');
      onNavigate('news');
    } else if (edition === 'India (National)') {
      onSelectCategory('India');
      onNavigate('news');
    } else if (edition === 'Global Edition') {
      onSelectCategory('World');
      onNavigate('news');
    } else if (edition === 'తెలుగు (Telugu)') {
      onSelectCategory('Telangana');
      onOpenAudioBrief();
    }
  };

  const navItems = [
    { id: 'home', label: 'Home', badge: null },
    { id: 'news', label: 'News', badge: 'Live' },
    { id: 'ai-studio', label: 'AI Studio', badge: 'v2.4' },
    { id: 'creator-hub', label: 'Creator Hub', badge: 'Earn' },
  ] as const;

  const editions: EditionOption[] = [
    'India (National)',
    'Telangana',
    'Andhra Pradesh',
    'Global Edition',
    'తెలుగు (Telugu)'
  ];

  // Derive market status label
  const primaryMarket = activeMarkets[0];
  const marketStatusLabel = primaryMarket?.marketStatus 
    ? `Markets (${primaryMarket.marketStatus === 'LIVE' ? 'Live' : primaryMarket.marketStatus === 'CLOSED' ? 'Closed' : 'Delayed 15m'})`
    : 'Markets (Delayed 15m)';

  return (
    <header className="w-full bg-white border-b border-slate-200 sticky top-0 z-40 shadow-xs">
      {/* 1. Ultra-Top Utility & Market Bar */}
      <div className="bg-[#0b192e] text-slate-300 text-xs py-1.5 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          
          {/* Left: Dynamic Live IST + Date + Live Weather */}
          <div className="flex items-center gap-2.5 sm:gap-3 font-medium text-[11px] sm:text-xs">
            {/* LIVE IST Indicator with Dynamic Clock */}
            <div className="flex items-center gap-1.5 text-amber-400 font-semibold tracking-wide" title="Indian Standard Time (UTC+5:30)">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
              </span>
              <span>LIVE IST</span>
              {currentIstTime && (
                <span className="text-amber-300 font-mono text-[11px] font-bold">
                  {currentIstTime}
                </span>
              )}
            </div>

            <span className="hidden sm:inline text-slate-600">|</span>

            {/* Dynamic Date */}
            <span className="text-slate-200 hidden md:inline font-medium">
              {currentDate || 'Loading IST date...'}
            </span>

            <span className="hidden sm:inline text-slate-600">|</span>

            {/* Live Weather for Hyderabad & Delhi */}
            <div className="flex items-center gap-1.5 text-slate-300" title="Live Meteorological Feeds">
              <span className="flex items-center gap-1">
                <span>Hyderabad</span>
                <span className="font-semibold text-slate-100">{weatherData.hyderabad.temperature}°C</span>
              </span>
              <span className="text-slate-600">•</span>
              <span className="hidden lg:flex items-center gap-1">
                <span>Delhi</span>
                <span className="font-semibold text-slate-100">{weatherData.delhi.temperature}°C</span>
              </span>
            </div>
          </div>

          {/* Center: Live Financial Markets Ticker (SENSEX, NIFTY 50, NIFTY IT) */}
          <div className="hidden lg:flex items-center gap-3.5 bg-slate-900/90 px-3 py-0.5 rounded-full border border-slate-800 shadow-xs">
            <div className="flex items-center gap-1 text-[10px] uppercase font-bold text-amber-400 tracking-wider">
              <Activity className="w-3 h-3 text-amber-400" />
              <span>{marketStatusLabel}</span>
            </div>
            <div className="flex items-center gap-3">
              {activeMarkets.slice(0, 3).map((item, idx) => {
                const isItemPositive = item.isPositive;
                return (
                  <div key={item.symbol} className="flex items-center gap-1 text-[11px]">
                    <span className="font-semibold text-slate-300">{item.symbol}:</span>
                    <span className="text-slate-100 font-mono font-medium">{item.value}</span>
                    <span className={`font-semibold text-[10px] ${isItemPositive ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {item.change.split(' ')[0]}
                    </span>
                    {idx < 2 && <span className="text-slate-700 ml-1.5">|</span>}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Edition Switcher & Quick Audio News Brief */}
          <div className="flex items-center gap-2.5 sm:gap-3 ml-auto sm:ml-0">
            {/* 60s Audio Brief Button */}
            <button 
              id="header-audio-brief-btn"
              onClick={onOpenAudioBrief}
              className="flex items-center gap-1.5 bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border border-amber-500/30 transition-all cursor-pointer shadow-xs active:scale-95"
              title="Click to play 60-second AI Audio News Radar"
            >
              <Volume2 className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
              <span className="hidden sm:inline">60s Audio Brief</span>
              <span className="sm:hidden">Audio</span>
            </button>

            {/* Functional Edition Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                id="header-edition-switcher"
                onClick={() => setIsEditionDropdownOpen(!isEditionDropdownOpen)}
                className="flex items-center gap-1 text-slate-300 hover:text-white transition-colors py-0.5 px-2 rounded hover:bg-slate-800 text-[11px] font-medium cursor-pointer"
                aria-expanded={isEditionDropdownOpen}
                aria-haspopup="true"
                title="Switch Regional Edition"
              >
                <Globe className="w-3.5 h-3.5 text-blue-400" />
                <span>{currentEdition}</span>
                <ChevronDown className={`w-3 h-3 text-slate-400 transition-transform duration-150 ${isEditionDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {isEditionDropdownOpen && (
                <div className="absolute right-0 mt-1 w-52 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl py-1.5 z-50 text-slate-200 animate-in fade-in zoom-in-95 duration-150">
                  <div className="px-3 py-1.5 text-[10px] uppercase font-bold text-slate-400 border-b border-slate-800 flex items-center justify-between">
                    <span>Select Edition</span>
                    <span className="text-[9px] bg-slate-800 text-amber-400 px-1 py-0.2 rounded font-mono">Live</span>
                  </div>
                  {editions.map((edition) => {
                    const isSelected = currentEdition === edition;
                    return (
                      <button
                        key={edition}
                        id={`edition-opt-${edition.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                        onClick={() => handleEditionChange(edition)}
                        className={`w-full text-left px-3 py-2 text-xs hover:bg-slate-800 transition-colors flex items-center justify-between cursor-pointer ${
                          isSelected ? 'text-amber-400 font-semibold bg-slate-800/60' : 'text-slate-300'
                        }`}
                      >
                        <span className="flex items-center gap-1.5">
                          {edition === 'Telangana' && <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>}
                          {edition === 'Andhra Pradesh' && <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>}
                          {edition === 'India (National)' && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>}
                          <span>{edition}</span>
                        </span>
                        {isSelected && <span className="text-[11px] text-amber-400 font-bold">✓</span>}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* 2. Main Brand & Master Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
        
        {/* Left: Mobile Menu Toggle + Brand Logo */}
        <div className="flex items-center gap-3">
          <button 
            id="mobile-menu-toggle-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 cursor-pointer"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* WANTIVA.IN Brand Logo */}
          <div 
            onClick={() => onNavigate('home')} 
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="relative">
              {/* Logo Emblem Icon */}
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0f2744] via-[#1e3a8a] to-[#0a192f] flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform duration-200 border border-blue-900/40">
                <span className="font-extrabold text-xl tracking-tight text-white font-display">W</span>
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-amber-400 rounded-full border-2 border-white"></span>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-2xl font-black tracking-tight text-[#0f2744] font-display">
                  WANTIVA<span className="text-amber-500">.IN</span>
                </span>
                <span className="hidden sm:inline-flex items-center gap-0.5 bg-blue-50 text-blue-800 text-[10px] font-bold px-1.5 py-0.5 rounded border border-blue-200">
                  <Sparkles className="w-2.5 h-2.5 text-amber-500" />
                  AI MEDIA
                </span>
              </div>
              <p className="text-[11px] font-medium text-slate-500 hidden sm:block tracking-tight">
                AI-Powered News & Creator Platform
              </p>
            </div>
          </div>
        </div>

        {/* Center: Desktop Navigation Bar */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-100/80 p-1 rounded-xl border border-slate-200">
          {navItems.map((item) => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                id={`nav-link-${item.id}`}
                onClick={() => onNavigate(item.id)}
                className={`relative px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-150 cursor-pointer flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-[#0f2744] text-white shadow-xs'
                    : 'text-slate-700 hover:text-slate-950 hover:bg-slate-200/70'
                }`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded-full ${
                    isActive 
                      ? 'bg-amber-400 text-slate-950' 
                      : 'bg-blue-100 text-blue-700'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Search, Bookmarks, and Join Creator Button */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Instant Search Button */}
          <button
            id="header-search-btn"
            onClick={onOpenSearch}
            className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200/90 text-slate-600 hover:text-slate-900 px-3 py-2 rounded-lg text-xs font-medium border border-slate-200 transition-colors cursor-pointer"
            title="Search news, topics, creators (Ctrl+K)"
          >
            <Search className="w-4 h-4 text-slate-500" />
            <span className="hidden lg:inline text-slate-400">Search news & AI...</span>
            <kbd className="hidden lg:inline text-[10px] bg-white text-slate-400 px-1.5 py-0.5 rounded border border-slate-300 font-mono">⌘K</kbd>
          </button>

          {/* Bookmarks / Reading List */}
          <button
            id="header-bookmarks-btn"
            onClick={onOpenBookmarks}
            className="relative p-2 text-slate-700 hover:text-slate-950 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            title="Saved Reading List"
          >
            <Bookmark className="w-5 h-5" />
            {savedArticlesCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-amber-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-xs">
                {savedArticlesCount}
              </span>
            )}
          </button>

          {/* Creator Hub CTA Button */}
          <button
            id="header-creator-cta-btn"
            onClick={() => {
              if (onOpenCreatorApplyModal) {
                onOpenCreatorApplyModal();
              } else {
                onNavigate('creator-hub');
              }
            }}
            className="hidden sm:inline-flex items-center gap-1.5 bg-gradient-to-r from-[#0f2744] to-[#1e3a8a] hover:from-[#0a192f] hover:to-[#172554] text-white px-3.5 py-2 rounded-lg text-xs font-bold shadow-xs transition-all cursor-pointer border border-blue-900"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Join Creators</span>
          </button>
        </div>

      </div>

      {/* 3. News Categories Bar (Horizontally scrollable with smooth indicators) */}
      <div className="bg-slate-900 border-t border-slate-800 text-slate-200">
        <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8 flex items-center justify-between gap-1">
          <div className="flex items-center gap-1 shrink-0 pr-1.5 border-r border-slate-700">
            <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1">
              <Compass className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">Sections</span>
            </span>
          </div>

          {/* Left Scroll Navigation Button */}
          <button
            type="button"
            aria-label="Scroll categories left"
            onClick={() => scrollCategories('left')}
            className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800 shrink-0 transition-colors cursor-pointer"
            title="Scroll sections left"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div
            ref={categoriesScrollRef}
            onWheel={(e) => {
              if (categoriesScrollRef.current && e.deltaY !== 0) {
                categoriesScrollRef.current.scrollLeft += e.deltaY;
              }
            }}
            className="flex-1 min-w-0 flex items-center gap-1 overflow-x-auto no-scrollbar py-2 text-xs font-semibold scroll-smooth"
          >
            {CATEGORIES_LIST.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  id={`cat-btn-${cat.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                  onClick={() => {
                    onSelectCategory(cat as CategoryType);
                    onNavigate('news');
                  }}
                  className={`px-2.5 sm:px-3 py-1 rounded-md shrink-0 whitespace-nowrap transition-all duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-amber-400 text-slate-950 font-bold shadow-xs'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800'
                  } ${cat === 'Telangana' || cat === 'Andhra Pradesh' ? 'border-b-2 border-amber-400/60' : ''} ${cat === 'AI' ? 'text-amber-300 font-bold' : ''}`}
                >
                  {cat === 'AI' && <span className="mr-1">✨</span>}
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Right Scroll Navigation Button */}
          <button
            type="button"
            aria-label="Scroll categories right"
            onClick={() => scrollCategories('right')}
            className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800 shrink-0 transition-colors cursor-pointer"
            title="Scroll sections right"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <div className="hidden xl:flex items-center gap-2 pl-3 border-l border-slate-800 text-slate-400 text-xs shrink-0">
            <span className="flex items-center gap-1 text-emerald-400 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              24x7 News Desk
            </span>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 px-4 py-4 space-y-4 animate-in slide-in-from-top duration-200">
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`p-3 rounded-lg text-sm font-semibold flex items-center justify-between ${
                  currentView === item.id
                    ? 'bg-amber-400 text-slate-950 font-bold'
                    : 'bg-slate-800 text-slate-200'
                }`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-900/30 text-white font-bold">
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-800">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">Regional Hubs</p>
            <div className="flex flex-wrap gap-1.5">
              {['Telangana', 'Andhra Pradesh', 'Hyderabad IT', 'Amaravati', 'India AI', 'Tollywood'].map((tag) => (
                <button
                  key={tag}
                  onClick={() => {
                    if (tag === 'Telangana' || tag === 'Andhra Pradesh') {
                      onSelectCategory(tag as CategoryType);
                    }
                    onNavigate('news');
                    setIsMobileMenuOpen(false);
                  }}
                  className="px-2.5 py-1 rounded bg-slate-800 text-slate-300 text-xs font-medium hover:bg-slate-700"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => {
              if (onOpenCreatorApplyModal) {
                onOpenCreatorApplyModal();
              } else {
                onNavigate('creator-hub');
              }
              setIsMobileMenuOpen(false);
            }}
            className="w-full py-2.5 rounded-lg bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 shadow-md cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-slate-900" />
            Join Creators
          </button>
        </div>
      )}
    </header>
  );
};
