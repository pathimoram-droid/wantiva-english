import React, { useEffect, useState } from 'react';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { BreakingNewsItem, PortalCategory } from '../../types/news';

export const NAV_TABS: PortalCategory[] = [
  'Home',
  'News',
  'Sport',
  'Business',
  'Technology',
  'Health',
  'Culture',
  'World',
  'India',
];

interface NewsHeaderProps {
  activeTab: PortalCategory;
  onSelectTab: (tab: PortalCategory) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSubmitSearch: (q: string) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  breakingItems: BreakingNewsItem[];
  onSelectBreakingItem: (item: BreakingNewsItem) => void;
  onLogoClick: () => void;
}

export const NewsHeader: React.FC<NewsHeaderProps> = ({
  activeTab,
  onSelectTab,
  searchQuery,
  onSearchChange,
  onSubmitSearch,
  isDark,
  onToggleTheme,
  breakingItems,
  onSelectBreakingItem,
  onLogoClick,
}) => {
  const [now, setNow] = useState<Date>(() => new Date());
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(timer);
  }, []);

  const formattedDate = new Intl.DateTimeFormat('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(now);

  const istTime = new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'Asia/Kolkata',
  }).format(now);

  const utcTime = new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'UTC',
  }).format(now);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitSearch(searchQuery.trim());
    setIsMobileMenuOpen(false);
  };

  const tickerItems = breakingItems.length > 0 ? [...breakingItems, ...breakingItems] : [];

  return (
    <div className="w-full bg-white dark:bg-[#0B0F14] transition-colors">
      {/* Subtle Top Utility Ribbon */}
      <div className="border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#0F141B]">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 h-8 text-xs text-neutral-600 dark:text-neutral-400">
          <div className="flex items-center gap-3 shrink-0 font-mono-meta whitespace-nowrap">
            <span className="font-medium text-neutral-800 dark:text-neutral-200">{formattedDate}</span>
            <span aria-hidden="true" className="hidden sm:inline text-neutral-300 dark:text-neutral-700">|</span>
            <span className="hidden sm:inline">IST {istTime}</span>
            <span aria-hidden="true" className="hidden md:inline text-neutral-300 dark:text-neutral-700">·</span>
            <span className="hidden md:inline">UTC {utcTime}</span>
          </div>

          {tickerItems.length > 0 && (
            <div className="flex min-w-0 flex-1 items-center gap-2.5 overflow-hidden justify-end">
              <span className="shrink-0 text-[11px] font-bold uppercase tracking-wider text-red-700 dark:text-red-500 whitespace-nowrap">
                Breaking
              </span>
              <div className="relative min-w-0 flex-1 overflow-hidden">
                <div className="animate-news-ticker items-center gap-8">
                  {tickerItems.map((item, idx) => (
                    <button
                      key={`${item.id}-${idx}`}
                      type="button"
                      onClick={() => onSelectBreakingItem(item)}
                      className="inline-flex items-center gap-2 text-xs text-neutral-700 dark:text-neutral-300 hover:text-red-700 dark:hover:text-red-400 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <span>{item.text}</span>
                      <span aria-hidden="true" className="text-neutral-300 dark:text-neutral-700">·</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Centered Masthead Row */}
      <div className="border-b border-neutral-200 dark:border-neutral-800">
        <div className="mx-auto grid max-w-[1280px] grid-cols-12 items-center gap-3 px-4 sm:px-6 lg:px-8 h-16 sm:h-20">
          {/* Left: Mobile Menu + Light/Dark Toggle */}
          <div className="col-span-3 sm:col-span-4 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-sm text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              title={isDark ? 'Light mode' : 'Dark mode'}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>

          {/* Center: Bold BBC-Inspired "The Wantiva" Brand Mark */}
          <div className="col-span-6 sm:col-span-4 flex justify-center">
            <button
              type="button"
              onClick={onLogoClick}
              className="flex flex-col items-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 rounded-sm"
            >
              <div className="flex items-center gap-1.5 sm:gap-2 whitespace-nowrap">
                <span
                  aria-hidden="true"
                  className="inline-flex items-center gap-1"
                >
                  <span className="inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 font-sans text-sm sm:text-base font-extrabold tracking-tight">
                    T
                  </span>
                  <span className="inline-flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 font-sans text-sm sm:text-base font-extrabold tracking-tight">
                    W
                  </span>
                </span>
                <span className="font-editorial text-xl sm:text-[28px] font-extrabold tracking-tight text-neutral-950 dark:text-white leading-none">
                  The Wantiva
                </span>
              </div>
              <span className="hidden sm:block mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400">
                en.wantiva.in
              </span>
            </button>
          </div>

          {/* Right: ONE Clean Search Bar */}
          <div className="col-span-3 sm:col-span-4 flex items-center justify-end">
            <form onSubmit={handleFormSubmit} role="search" className="relative flex items-center w-full max-w-[230px]">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-2.5 h-4 w-4 text-neutral-500 dark:text-neutral-400"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search The Wantiva"
                aria-label="Search The Wantiva"
                className="h-9 w-full rounded-sm border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-[#131922] pl-8 pr-7 text-xs sm:text-sm text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-500 dark:placeholder:text-neutral-400 focus:border-neutral-950 dark:focus:border-white focus:bg-white dark:focus:bg-[#0F141B] focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    onSearchChange('');
                    onSubmitSearch('');
                  }}
                  aria-label="Clear search"
                  className="absolute right-2 p-0.5 text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Horizontal Category Bar (Sticky) */}
      <nav
        aria-label="News sections"
        className="sticky top-0 z-40 border-b border-neutral-200 dark:border-neutral-800 bg-white/95 dark:bg-[#0B0F14]/95 backdrop-blur-sm"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="hidden lg:flex items-center justify-center gap-1 h-11 overflow-x-auto no-scrollbar">
            {NAV_TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => onSelectTab(tab)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative inline-flex h-full items-center px-3.5 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-red-700 ${
                    isActive
                      ? 'text-neutral-950 dark:text-white'
                      : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white'
                  }`}
                >
                  {tab}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 right-0 h-[3px] bg-red-700 dark:bg-red-500"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Compact horizontal strip on mobile/tablet */}
          <div className="flex lg:hidden items-center gap-1 h-11 overflow-x-auto no-scrollbar">
            {NAV_TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => onSelectTab(tab)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative inline-flex h-full items-center px-3 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-neutral-950 dark:text-white'
                      : 'text-neutral-600 dark:text-neutral-400'
                  }`}
                >
                  {tab}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 right-0 h-[3px] bg-red-700 dark:bg-red-500"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Expanded Mobile Menu Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0B0F14] px-4 py-3">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1">
              {NAV_TABS.map((tab) => {
                const isActive = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => {
                      onSelectTab(tab);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`px-3 py-2.5 text-left text-sm font-semibold rounded-sm transition-colors ${
                      isActive
                        ? 'bg-neutral-950 text-white dark:bg-white dark:text-neutral-950'
                        : 'text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
            <div className="mt-3 pt-2.5 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between text-xs font-mono-meta text-neutral-500 dark:text-neutral-400">
              <span>IST {istTime}</span>
              <span>UTC {utcTime}</span>
            </div>
          </div>
        )}
      </nav>
    </div>
  );
};
