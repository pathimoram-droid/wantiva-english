import React, { useEffect, useState } from 'react';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { BreakingNewsItem } from '../../types/news';

export type NavTabId = 'Home' | 'India' | 'World' | 'AI & Tech' | 'Business';

const NAV_TABS: NavTabId[] = ['Home', 'India', 'World', 'AI & Tech', 'Business'];

interface NewsHeaderProps {
  activeTab: NavTabId;
  onSelectTab: (tab: NavTabId) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSubmitSearch: (q: string) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  breakingItems: BreakingNewsItem[];
  onSelectBreakingItem: (item: BreakingNewsItem) => void;
  onLogoClick: () => void;
  resultCount?: number;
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
    const timer = setInterval(() => {
      setNow(new Date());
    }, 30000);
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
    <div className="w-full bg-white dark:bg-[#0B0F14] border-b border-neutral-200 dark:border-neutral-800 transition-colors">
      {/* Top Utility Bar (scrolls naturally to preserve mobile viewport space) */}
      <div className="border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#0F141B]">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 h-9 text-xs text-neutral-600 dark:text-neutral-400">
          {/* Date & Live Clocks */}
          <div className="flex items-center gap-3 shrink-0 font-mono-meta whitespace-nowrap">
            <span className="font-medium text-neutral-800 dark:text-neutral-200">{formattedDate}</span>
            <span aria-hidden="true" className="hidden sm:inline text-neutral-300 dark:text-neutral-700">|</span>
            <span className="hidden sm:inline">IST {istTime}</span>
            <span aria-hidden="true" className="hidden md:inline text-neutral-300 dark:text-neutral-700">·</span>
            <span className="hidden md:inline">UTC {utcTime}</span>
          </div>

          {/* Subtle Breaking News Ticker */}
          {tickerItems.length > 0 && (
            <div className="flex min-w-0 flex-1 items-center gap-2.5 overflow-hidden justify-end">
              <span className="shrink-0 font-semibold tracking-wider text-red-700 dark:text-red-500 text-[11px] uppercase whitespace-nowrap">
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

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-[#0B0F14]/95 backdrop-blur-sm border-b border-neutral-200 dark:border-neutral-800">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 lg:gap-6 px-4 sm:px-6 lg:px-8 h-16">
          {/* Zone 1: Brand Wordmark + Requested Tagline */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-md text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            <button
              type="button"
              onClick={onLogoClick}
              className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 rounded-sm cursor-pointer group shrink-0"
            >
              <div className="font-editorial text-2xl sm:text-[26px] font-bold tracking-tight leading-none text-neutral-950 dark:text-white whitespace-nowrap">
                The <span className="text-red-700 dark:text-red-500">Wantiva</span>
              </div>
              <div className="mt-1 text-[11px] font-medium tracking-wide text-neutral-500 dark:text-neutral-400 leading-none whitespace-nowrap">
                Global &amp; India News
              </div>
            </button>
          </div>

          {/* Zone 2: Exactly 5 Navigation Tabs */}
          <nav
            aria-label="Primary sections"
            className="hidden lg:flex items-center gap-6 h-full"
          >
            {NAV_TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => onSelectTab(tab)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative inline-flex items-center h-full px-1 text-sm font-semibold tracking-normal whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 ${
                    isActive
                      ? 'text-red-700 dark:text-red-500'
                      : 'text-neutral-700 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white'
                  }`}
                >
                  {tab}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-red-700 dark:bg-red-500"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: ONE Clean Search Bar + Theme Toggle */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0 min-w-0">
            <form
              onSubmit={handleFormSubmit}
              role="search"
              className="relative flex items-center"
            >
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3 h-4 w-4 text-neutral-400 dark:text-neutral-500"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search news..."
                aria-label="Search news articles"
                className="h-9 w-36 sm:w-48 lg:w-56 rounded-md border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-[#131922] pl-9 pr-7 text-sm text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-500 dark:placeholder:text-neutral-400 focus:border-red-700 dark:focus:border-red-500 focus:bg-white dark:focus:bg-[#0F141B] focus:outline-none transition-colors"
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

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light editorial theme' : 'Switch to dark editorial theme'}
              title={isDark ? 'Light mode' : 'Dark mode'}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#131922] text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700"
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <nav
            aria-label="Mobile sections"
            className="lg:hidden border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#0B0F14] px-4 py-3"
          >
            <div className="flex flex-col divide-y divide-neutral-100 dark:divide-neutral-800/80">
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
                    className={`flex items-center justify-between py-3 text-left text-sm font-semibold transition-colors ${
                      isActive
                        ? 'text-red-700 dark:text-red-500'
                        : 'text-neutral-800 dark:text-neutral-200'
                    }`}
                  >
                    <span>{tab}</span>
                    {isActive && (
                      <span className="text-xs font-medium text-red-700 dark:text-red-500">
                        Active
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            <div className="mt-3 pt-3 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between text-xs font-mono-meta text-neutral-500 dark:text-neutral-400">
              <span>IST {istTime}</span>
              <span>UTC {utcTime}</span>
            </div>
          </nav>
        )}
      </header>
    </div>
  );
};
