import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BreakingNewsItem, NewsArticle, PortalCategory, StaticPageId } from './types/news';
import { getLiveSheetArticles } from './services/newsDataService';
import {
  INTERNATIONAL_ARTICLES,
  INTERNATIONAL_BREAKING_ITEMS,
} from './data/internationalNewsData';
import {
  formatRelativeTime,
  normalizeToPortalCategory,
  preparePortalArticles,
} from './utils/editorialMedia';
import { applyArticleSeo, applyPageSeo } from './utils/seo';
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

function findNavTabIgnoreCase(slug: string): PortalCategory | null {
  const lower = slug.toLowerCase();
  const match = NAV_TABS.find((tab) => tab.toLowerCase() === lower);
  return match || null;
}

function getCategoryPath(tab: PortalCategory): string {
  return tab === 'Home' ? '/' : `/${tab.toLowerCase()}`;
}

function getArticlePath(id: string): string {
  return `/article/${encodeURIComponent(id)}`;
}

function parseArticleIdFromLocation(): string | null {
  const pathname = window.location.pathname;
  if (pathname.startsWith('/article/')) {
    const raw = pathname.slice('/article/'.length).replace(/\/+$/, '');
    if (raw) return decodeURIComponent(raw);
  }
  const hash = window.location.hash.replace(/^#/, '');
  if (hash.startsWith('article/')) {
    const raw = hash.slice('article/'.length);
    if (raw) return decodeURIComponent(raw);
  }
  return null;
}

function parseIdOrderValue(id: string): number {
  const match = String(id).match(/^(\d+)/);
  return match ? Number(match[1]) : 0;
}

function sortNewestFirst(list: NewsArticle[]): NewsArticle[] {
  return [...list].sort((a, b) => {
    const tsDiff = (b.publishedTimestamp || 0) - (a.publishedTimestamp || 0);
    if (tsDiff !== 0) return tsDiff;
    return parseIdOrderValue(b.id) - parseIdOrderValue(a.id);
  });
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

  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const hasLoadedLiveRef = useRef<boolean>(false);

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

  // Dynamic SEO meta tags, OpenGraph cards, canonical URL & NewsArticle JSON-LD schema
  useEffect(() => {
    if (activeArticle) {
      applyArticleSeo(activeArticle);
    } else if (activeStaticPage) {
      const labelMap: Record<StaticPageId, string> = {
        about: 'About Us',
        contact: 'Contact Us',
        privacy: 'Privacy Policy',
        terms: 'Terms of Use & Editorial Policy',
        'editorial-policy': 'Terms of Use & Editorial Policy',
      };
      const pagePath = `/${activeStaticPage}`;
      applyPageSeo({
        title: labelMap[activeStaticPage],
        description: `${labelMap[activeStaticPage]} for The Wantiva (en.wantiva.in). Contact pathimoram@gmail.com for editorial inquiries.`,
        path: pagePath,
      });
    } else if (activeTab !== 'Home') {
      applyPageSeo({
        title: `${activeTab} News`,
        description: `Latest ${activeTab} news, analysis, and updates from The Wantiva (en.wantiva.in).`,
        path: getCategoryPath(activeTab),
      });
    } else {
      applyPageSeo({ path: '/' });
    }
  }, [activeArticle, activeStaticPage, activeTab]);

  // Fetch live English news dynamically from the Google Apps Script JSON feed;
  // keep existing static articles strictly as fallback only if the live fetch fails.
  const fetchLiveNews = useCallback(async (forceRefresh = false) => {
    setIsLoading(true);
    try {
      const res = await getLiveSheetArticles(forceRefresh);
      if (res.success && res.articles.length > 0) {
        hasLoadedLiveRef.current = true;
        setArticles(sortNewestFirst(res.articles));
      } else if (!hasLoadedLiveRef.current) {
        setArticles(sortNewestFirst(preparePortalArticles(INTERNATIONAL_ARTICLES)));
      }
    } catch (err) {
      console.warn('Live feed fetch failed; using static fallback articles:', err);
      if (!hasLoadedLiveRef.current) {
        setArticles(sortNewestFirst(preparePortalArticles(INTERNATIONAL_ARTICLES)));
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Initial load & periodic silent refresh
  useEffect(() => {
    fetchLiveNews(false);
    const interval = setInterval(() => {
      fetchLiveNews(false);
    }, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, [fetchLiveNews]);

  const articlesRef = useRef<NewsArticle[]>(articles);
  useEffect(() => {
    articlesRef.current = articles;
  }, [articles]);

  // Sync URL path (and legacy hashes) for back/forward navigation & shareable links
  useEffect(() => {
    const syncFromLocation = () => {
      const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
      const hash = window.location.hash.replace(/^#/, '');

      const articleId = parseArticleIdFromLocation();
      if (articleId) {
        const match = articlesRef.current.find((a) => a.id === articleId);
        if (match) {
          setActiveArticle(match);
          setActiveStaticPage(null);
        }
        return;
      }

      const pathSlug = pathname.slice(1);
      if (pathSlug && STATIC_PAGE_IDS.includes(pathSlug as StaticPageId)) {
        setActiveStaticPage(pathSlug as StaticPageId);
        setActiveArticle(null);
        return;
      }
      if (hash && STATIC_PAGE_IDS.includes(hash as StaticPageId)) {
        setActiveStaticPage(hash as StaticPageId);
        setActiveArticle(null);
        return;
      }

      if (pathSlug) {
        const matchedTab = findNavTabIgnoreCase(pathSlug);
        if (matchedTab) {
          setActiveTab(matchedTab);
          setActiveArticle(null);
          setActiveStaticPage(null);
          return;
        }
      }

      if (hash.startsWith('section/')) {
        const sec = decodeURIComponent(hash.slice('section/'.length));
        const matchedTab = findNavTabIgnoreCase(sec);
        if (matchedTab) {
          setActiveTab(matchedTab);
          setActiveArticle(null);
          setActiveStaticPage(null);
          return;
        }
      }

      setActiveArticle(null);
      setActiveStaticPage(null);
      setActiveTab('Home');
    };

    syncFromLocation();
    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, []);

  // Resolve deep-linked /article/:id (or legacy #article/:id) once live articles arrive
  useEffect(() => {
    if (articles.length === 0 || activeArticle) return;
    const articleId = parseArticleIdFromLocation();
    if (!articleId) return;
    const match = articles.find((a) => a.id === articleId);
    if (match) {
      setActiveArticle(match);
      setActiveStaticPage(null);
    }
  }, [articles, activeArticle]);

  // Compute live breaking ticker from newest headlines
  const breakingItems: BreakingNewsItem[] = useMemo(() => {
    if (articles.length > 0) {
      return articles.slice(0, 5).map((art, i) => ({
        id: `live-brk-${art.id}`,
        text: art.title,
        category: art.category,
        timeAgo: formatRelativeTime(art.publishedTimestamp, art.publishedAt),
        linkId: art.id,
        isUrgent: Boolean(art.isLive) || i === 0,
      }));
    }
    return isLoading ? [] : INTERNATIONAL_BREAKING_ITEMS;
  }, [articles, isLoading]);

  // Filter stories for active section & search query, sorted newest-first
  const filteredArticles = useMemo(() => {
    let list = articles;
    if (activeTab !== 'Home') {
      list = list.filter((a) => normalizeToPortalCategory(a.category) === activeTab);
    }
    const q = appliedSearch.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.summary.toLowerCase().includes(q) ||
          (a.content || []).some((p) => p.toLowerCase().includes(q)) ||
          String(a.category).toLowerCase().includes(q)
      );
    }
    return sortNewestFirst(list);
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
    const activeCat = normalizeToPortalCategory(activeArticle.category);
    const sameDesk = articles.filter(
      (a) => a.id !== activeArticle.id && normalizeToPortalCategory(a.category) === activeCat
    );
    const others = articles.filter(
      (a) => a.id !== activeArticle.id && normalizeToPortalCategory(a.category) !== activeCat
    );
    return [...sameDesk, ...others].slice(0, 6);
  }, [activeArticle, articles]);

  const handleSelectTab = (tab: PortalCategory) => {
    setActiveTab(tab);
    setActiveArticle(null);
    setActiveStaticPage(null);
    setAppliedSearch('');
    setSearchInput('');
    window.history.pushState(null, '', getCategoryPath(tab));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenArticle = (article: NewsArticle) => {
    setActiveArticle(article);
    setActiveStaticPage(null);
    window.history.pushState(null, '', getArticlePath(article.id));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToHeadlines = () => {
    setActiveArticle(null);
    setActiveStaticPage(null);
    window.history.pushState(null, '', getCategoryPath(activeTab));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenStaticPage = (page: StaticPageId) => {
    setActiveStaticPage(page);
    setActiveArticle(null);
    window.history.pushState(null, '', `/${page}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitSearch = (query: string) => {
    setAppliedSearch(query);
    setActiveArticle(null);
    setActiveStaticPage(null);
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
      ? isLoading && articles.length === 0
        ? 'Latest News'
        : 'More News'
      : activeTab;

  const showFeedSection =
    Boolean(appliedSearch) ||
    (isLoading && articles.length === 0) ||
    feedArticles.length > 0 ||
    !showHero;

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
                onRefresh={() => fetchLiveNews(true)}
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
