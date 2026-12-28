import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BreakingNewsItem, NewsArticle, PortalCategory, StaticPageId } from './types/news';
import { getNewsFromApi } from './services/newsDataService';
import {
  INTERNATIONAL_ARTICLES,
  INTERNATIONAL_BREAKING_ITEMS,
} from './data/internationalNewsData';
import {
  DESK_CATEGORIES,
  formatRelativeTime,
  preparePortalArticles,
} from './utils/editorialMedia';
import { NAV_TABS, NewsHeader } from './components/portal/NewsHeader';
import { NewsHeroSection } from './components/portal/NewsHeroSection';
import { NewsFeedSection } from './components/portal/NewsFeedSection';
import { ArticleReaderView } from './components/portal/ArticleReaderView';
import { StaticEditorialPage } from './components/portal/StaticEditorialPage';
import { NewsFooter } from './components/portal/NewsFooter';

const STATIC_PAGE_IDS: StaticPageId[] = [
  'about',
  'editorial-policy',
  'contact',
  'privacy',
  'terms',
];

function isNavTab(value: string): value is PortalCategory {
  return (NAV_TABS as string[]).includes(value);
}

function mergeArticles(incoming: NewsArticle[], existing: NewsArticle[]): NewsArticle[] {
  const map = new Map<string, NewsArticle>();
  for (const item of [...incoming, ...existing]) {
    if (!map.has(item.id)) {
      map.set(item.id, item);
    }
  }
  return Array.from(map.values()).sort(
    (a, b) => (b.publishedTimestamp || 0) - (a.publishedTimestamp || 0)
  );
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('wantiva_theme') === 'dark';
    } catch {
      return false;
    }
  });

  const [activeTab, setActiveTab] = useState<PortalCategory>('Home');
  const [searchInput, setSearchInput] = useState<string>('');
  const [appliedSearch, setAppliedSearch] = useState<string>('');
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);
  const [activeStaticPage, setActiveStaticPage] = useState<StaticPageId | null>(null);

  const [articles, setArticles] = useState<NewsArticle[]>(INTERNATIONAL_ARTICLES);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Sync light/dark editorial theme with <html> and localStorage
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('wantiva_theme', isDark ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  // Dynamic page <title> for SEO & clarity
  useEffect(() => {
    if (activeArticle) {
      document.title = `${activeArticle.title} | The Wantiva`;
    } else if (activeStaticPage) {
      const labelMap: Record<StaticPageId, string> = {
        about: 'About Us',
        contact: 'Contact Us',
        privacy: 'Privacy Policy',
        terms: 'Terms of Use & Editorial Policy',
        'editorial-policy': 'Terms of Use & Editorial Policy',
      };
      document.title = `${labelMap[activeStaticPage]} | The Wantiva`;
    } else if (activeTab !== 'Home') {
      document.title = `${activeTab} | The Wantiva`;
    } else {
      document.title =
        'The Wantiva – News, Sport, Business, Technology, Health, Culture, World & India';
    }
  }, [activeArticle, activeStaticPage, activeTab]);

  // Fetch live English news across the 8 editorial desks
  const fetchPortalNews = useCallback(
    async (category: PortalCategory = 'Home', query: string = '', forceRefresh = false) => {
      setIsLoading(true);
      try {
        if (query.trim()) {
          const res = await getNewsFromApi({
            search: query.trim(),
            limit: 12,
            forceRefresh,
          });
          if (res.success && Array.isArray(res.articles) && res.articles.length > 0) {
            const prepared = preparePortalArticles(res.articles);
            if (prepared.length > 0) {
              setArticles((prev) => mergeArticles(prepared, prev));
            }
          }
          return;
        }

        if (category === 'Home') {
          const responses = await Promise.allSettled(
            DESK_CATEGORIES.map((desk) =>
              getNewsFromApi({ category: desk, limit: 4, forceRefresh })
            )
          );

          const liveItems: NewsArticle[] = [];
          responses.forEach((r, idx) => {
            if (
              r.status === 'fulfilled' &&
              r.value.success &&
              Array.isArray(r.value.articles)
            ) {
              const deskLabel = DESK_CATEGORIES[idx];
              for (const item of r.value.articles) {
                liveItems.push({ ...item, category: deskLabel as NewsArticle['category'] });
              }
            }
          });

          const preparedLive = preparePortalArticles(liveItems);
          if (preparedLive.length > 0) {
            setArticles((prev) => mergeArticles(preparedLive, prev));
          }
        } else {
          const res = await getNewsFromApi({
            category,
            limit: 12,
            forceRefresh,
          });
          if (res.success && Array.isArray(res.articles) && res.articles.length > 0) {
            const tagged = res.articles.map((a) => ({
              ...a,
              category: category as NewsArticle['category'],
            }));
            const prepared = preparePortalArticles(tagged);
            if (prepared.length > 0) {
              setArticles((prev) => {
                const others = prev.filter((p) => p.category !== category);
                return [...prepared, ...others].sort(
                  (a, b) => (b.publishedTimestamp || 0) - (a.publishedTimestamp || 0)
                );
              });
            }
          }
        }
      } catch (err) {
        console.warn('Live news fetch skipped, retaining loaded stories:', err);
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  // Initial load & periodic silent refresh
  useEffect(() => {
    fetchPortalNews('Home', '', false);
    const interval = setInterval(() => {
      fetchPortalNews('Home', '', false);
    }, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, [fetchPortalNews]);

  const articlesRef = useRef<NewsArticle[]>(articles);
  useEffect(() => {
    articlesRef.current = articles;
  }, [articles]);

  // Sync URL hash for back/forward navigation & shareable article links
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace(/^#/, '');
      if (!hash) {
        setActiveArticle(null);
        setActiveStaticPage(null);
        setActiveTab('Home');
        return;
      }
      if (hash.startsWith('section/')) {
        const sec = decodeURIComponent(hash.slice('section/'.length));
        if (isNavTab(sec)) {
          setActiveTab(sec);
          setActiveArticle(null);
          setActiveStaticPage(null);
          return;
        }
      }
      if (STATIC_PAGE_IDS.includes(hash as StaticPageId)) {
        setActiveStaticPage(hash as StaticPageId);
        setActiveArticle(null);
        return;
      }
      if (hash.startsWith('article/')) {
        const id = decodeURIComponent(hash.slice('article/'.length));
        const match = articlesRef.current.find((a) => a.id === id);
        if (match) {
          setActiveArticle(match);
          setActiveStaticPage(null);
        }
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  // Compute live breaking ticker from latest headlines
  const breakingItems: BreakingNewsItem[] = useMemo(() => {
    if (articles.length >= 4) {
      return articles.slice(0, 5).map((art, i) => ({
        id: `live-brk-${art.id}`,
        text: art.title,
        category: art.category,
        timeAgo: formatRelativeTime(art.publishedTimestamp, art.publishedAt),
        linkId: art.id,
        isUrgent: Boolean(art.isLive) || i === 0,
      }));
    }
    return INTERNATIONAL_BREAKING_ITEMS;
  }, [articles]);

  // Filter stories for active section & search query, sorted Latest first
  const filteredArticles = useMemo(() => {
    let list = [...articles];
    if (activeTab !== 'Home') {
      list = list.filter((a) => a.category === activeTab);
    }
    const q = appliedSearch.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.summary.toLowerCase().includes(q) ||
          (a.sourceName || '').toLowerCase().includes(q) ||
          String(a.category).toLowerCase().includes(q)
      );
    }
    return list.sort((a, b) => (b.publishedTimestamp || 0) - (a.publishedTimestamp || 0));
  }, [articles, activeTab, appliedSearch]);

  // BBC-inspired 3-column hero shows on Home and section pages when not searching
  const showHero =
    !activeArticle && !activeStaticPage && !appliedSearch && filteredArticles.length > 0;
  const leadArticle = showHero ? filteredArticles[0] || null : null;
  const secondaryLead = showHero ? filteredArticles[1] || null : null;
  const railStories = showHero ? filteredArticles.slice(2, 6) : [];
  const feedArticles = useMemo(() => {
    if (showHero) {
      return filteredArticles.slice(6);
    }
    return filteredArticles;
  }, [showHero, filteredArticles]);

  // Up to 6 diverse stories for the horizontal photo strip in ArticleReaderView
  const relatedArticles = useMemo(() => {
    if (!activeArticle) return [];
    const sameDesk = articles.filter(
      (a) => a.id !== activeArticle.id && a.category === activeArticle.category
    );
    const others = articles.filter(
      (a) => a.id !== activeArticle.id && a.category !== activeArticle.category
    );
    return [...sameDesk, ...others].slice(0, 6);
  }, [activeArticle, articles]);

  const handleSelectTab = (tab: PortalCategory) => {
    setActiveTab(tab);
    setActiveArticle(null);
    setActiveStaticPage(null);
    setAppliedSearch('');
    setSearchInput('');
    window.history.pushState(
      null,
      '',
      tab === 'Home' ? '#' : `#section/${encodeURIComponent(tab)}`
    );
    window.scrollTo({ top: 0, behavior: 'smooth' });
    fetchPortalNews(tab, '', false);
  };

  const handleOpenArticle = (article: NewsArticle) => {
    setActiveArticle(article);
    setActiveStaticPage(null);
    window.history.pushState(null, '', `#article/${encodeURIComponent(article.id)}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToHeadlines = () => {
    setActiveArticle(null);
    setActiveStaticPage(null);
    window.history.pushState(
      null,
      '',
      activeTab === 'Home' ? '#' : `#section/${encodeURIComponent(activeTab)}`
    );
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenStaticPage = (page: StaticPageId) => {
    setActiveStaticPage(page);
    setActiveArticle(null);
    window.history.pushState(null, '', `#${page}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitSearch = (query: string) => {
    setAppliedSearch(query);
    setActiveArticle(null);
    setActiveStaticPage(null);
    if (query) {
      fetchPortalNews('Home', query, false);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleClearSearch = () => {
    setSearchInput('');
    setAppliedSearch('');
  };

  const handleSelectBreakingItem = (item: BreakingNewsItem) => {
    const found = articles.find((a) => a.id === item.linkId);
    if (found) {
      handleOpenArticle(found);
    }
  };

  const feedTitle = appliedSearch
    ? 'Search Results'
    : activeTab === 'Home'
      ? 'More News'
      : `More in ${activeTab}`;

  const showFeedSection =
    Boolean(appliedSearch) || isLoading || feedArticles.length > 0 || !showHero;

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#0B0F14] text-neutral-900 dark:text-neutral-100 transition-colors">
      <NewsHeader
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        searchQuery={searchInput}
        onSearchChange={(q) => {
          setSearchInput(q);
          if (q === '') setAppliedSearch('');
        }}
        onSubmitSearch={handleSubmitSearch}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        breakingItems={breakingItems}
        onSelectBreakingItem={handleSelectBreakingItem}
        onLogoClick={() => handleSelectTab('Home')}
      />

      <main className="flex-1">
        {activeArticle ? (
          <ArticleReaderView
            article={activeArticle}
            relatedArticles={relatedArticles}
            onBack={handleBackToHeadlines}
            onSelectArticle={handleOpenArticle}
            onSelectCategory={(cat) => {
              handleSelectTab(isNavTab(String(cat)) ? (cat as PortalCategory) : 'Home');
            }}
          />
        ) : activeStaticPage ? (
          <StaticEditorialPage
            pageId={activeStaticPage}
            onBack={handleBackToHeadlines}
            onNavigatePage={handleOpenStaticPage}
          />
        ) : (
          <>
            {showHero && (
              <NewsHeroSection
                leadArticle={leadArticle}
                secondaryLead={secondaryLead}
                railStories={railStories}
                onSelectArticle={handleOpenArticle}
                sectionLabel={activeTab}
              />
            )}

            {showFeedSection && (
              <NewsFeedSection
                title={feedTitle}
                articles={feedArticles}
                onSelectArticle={handleOpenArticle}
                isLoading={isLoading}
                searchQuery={appliedSearch}
                onClearSearch={handleClearSearch}
                onRefresh={() => fetchPortalNews(activeTab, appliedSearch, true)}
                onResetHome={() => handleSelectTab('Home')}
                activeCategory={activeTab}
              />
            )}
          </>
        )}
      </main>

      <NewsFooter
        onSelectTab={handleSelectTab}
        onSelectStaticPage={handleOpenStaticPage}
      />
    </div>
  );
}
