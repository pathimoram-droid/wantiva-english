import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { BreakingNewsItem, NewsArticle, PortalCategory, StaticPageId } from './types/news';
import { getNewsFromApi } from './services/newsDataService';
import {
  INTERNATIONAL_ARTICLES,
  INTERNATIONAL_BREAKING_ITEMS,
} from './data/internationalNewsData';
import {
  formatRelativeTime,
  preparePortalArticles,
} from './utils/editorialMedia';
import { NavTabId, NewsHeader } from './components/portal/NewsHeader';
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

function tabToCategory(tab: NavTabId): PortalCategory {
  return tab === 'Home' ? 'All' : tab;
}

function categoryToTab(cat: PortalCategory): NavTabId {
  return cat === 'All' ? 'Home' : cat;
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('wantiva_theme') === 'dark';
    } catch {
      return false;
    }
  });

  const [activeTab, setActiveTab] = useState<NavTabId>('Home');
  const [selectedCategory, setSelectedCategory] = useState<PortalCategory>('All');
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
      document.title = `${activeArticle.title} | WANTIVA NEWS`;
    } else if (activeStaticPage) {
      const labelMap: Record<StaticPageId, string> = {
        about: 'About Us',
        contact: 'Contact Us',
        privacy: 'Privacy Policy',
        terms: 'Terms of Use & Editorial Policy',
        'editorial-policy': 'Terms of Use & Editorial Policy',
      };
      document.title = `${labelMap[activeStaticPage]} | WANTIVA NEWS`;
    } else if (activeTab !== 'Home') {
      document.title = `${activeTab} News | WANTIVA NEWS`;
    } else {
      document.title = 'WANTIVA NEWS – Global, India, AI & Tech and Business News';
    }
  }, [activeArticle, activeStaticPage, activeTab]);

  // Fetch live English news across the 4 international desks
  const fetchPortalNews = useCallback(
    async (category: PortalCategory = 'All', query: string = '', forceRefresh = false) => {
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
              setArticles((prev) => {
                const map = new Map<string, NewsArticle>();
                for (const a of [...prepared, ...prev]) {
                  if (!map.has(a.id)) map.set(a.id, a);
                }
                return Array.from(map.values()).sort(
                  (a, b) => (b.publishedTimestamp || 0) - (a.publishedTimestamp || 0)
                );
              });
            }
          }
          return;
        }

        if (category === 'All') {
          const desks: Array<Exclude<PortalCategory, 'All'>> = [
            'World',
            'India',
            'AI & Tech',
            'Business',
          ];
          const responses = await Promise.allSettled(
            desks.map((desk) =>
              getNewsFromApi({ category: desk, limit: 6, forceRefresh })
            )
          );

          const liveItems: NewsArticle[] = [];
          responses.forEach((r, idx) => {
            if (
              r.status === 'fulfilled' &&
              r.value.success &&
              Array.isArray(r.value.articles)
            ) {
              const deskLabel = desks[idx];
              for (const item of r.value.articles) {
                liveItems.push({ ...item, category: deskLabel as any });
              }
            }
          });

          const preparedLive = preparePortalArticles(liveItems);
          if (preparedLive.length > 0) {
            setArticles(preparedLive);
          } else {
            setArticles(INTERNATIONAL_ARTICLES);
          }
        } else {
          const res = await getNewsFromApi({
            category,
            limit: 12,
            forceRefresh,
          });
          if (res.success && Array.isArray(res.articles) && res.articles.length > 0) {
            const tagged = res.articles.map((a) => ({ ...a, category: category as any }));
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
    fetchPortalNews('All', '', false);
    const interval = setInterval(() => {
      fetchPortalNews('All', '', false);
    }, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, [fetchPortalNews]);

  const articlesRef = React.useRef<NewsArticle[]>(articles);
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
        setSelectedCategory('All');
        return;
      }
      if (hash.startsWith('section/')) {
        const sec = decodeURIComponent(hash.slice('section/'.length));
        if (sec === 'India' || sec === 'World' || sec === 'AI & Tech' || sec === 'Business') {
          setActiveTab(sec);
          setSelectedCategory(sec);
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

  // Compute live breaking ticker from latest headlines (falling back cleanly)
  const breakingItems: BreakingNewsItem[] = useMemo(() => {
    if (articles.length >= 4) {
      return articles.slice(0, 5).map((art, i) => ({
        id: `live-brk-${art.id}`,
        text: art.title,
        category: art.category,
        timeAgo: formatRelativeTime(art.publishedTimestamp, art.publishedAt),
        linkId: art.id,
        isUrgent: i === 0,
      }));
    }
    return INTERNATIONAL_BREAKING_ITEMS;
  }, [articles]);

  // Filter stories for active category & search query, sorted Latest first
  const filteredArticles = useMemo(() => {
    let list = [...articles];
    if (selectedCategory !== 'All') {
      list = list.filter((a) => a.category === selectedCategory);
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
  }, [articles, selectedCategory, appliedSearch]);

  // Hero shows on Home (or when browsing a section without an active search query)
  const showHero = !activeArticle && !activeStaticPage && !appliedSearch && activeTab === 'Home';
  const leadArticle = showHero ? articles[0] || null : null;
  const topStories = showHero ? articles.slice(1, 4) : [];

  const feedArticles = useMemo(() => {
    if (showHero && selectedCategory === 'All') {
      return filteredArticles.slice(4);
    }
    return filteredArticles;
  }, [showHero, selectedCategory, filteredArticles]);

  const relatedArticles = useMemo(() => {
    if (!activeArticle) return [];
    const sameDesk = articles.filter(
      (a) => a.id !== activeArticle.id && a.category === activeArticle.category
    );
    const others = articles.filter(
      (a) => a.id !== activeArticle.id && a.category !== activeArticle.category
    );
    return [...sameDesk, ...others].slice(0, 3);
  }, [activeArticle, articles]);

  const handleSelectTab = (tab: NavTabId) => {
    setActiveTab(tab);
    const nextCat = tabToCategory(tab);
    setSelectedCategory(nextCat);
    setActiveArticle(null);
    setActiveStaticPage(null);
    setAppliedSearch('');
    setSearchInput('');
    window.history.pushState(null, '', tab === 'Home' ? '#' : `#section/${encodeURIComponent(tab)}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    fetchPortalNews(nextCat, '', false);
  };

  const handleSelectFilterCategory = (cat: PortalCategory) => {
    setSelectedCategory(cat);
    const tab = categoryToTab(cat);
    setActiveTab(tab);
    window.history.pushState(null, '', tab === 'Home' ? '#' : `#section/${encodeURIComponent(tab)}`);
    if (cat !== 'All') {
      fetchPortalNews(cat, appliedSearch, false);
    }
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
    window.history.pushState(null, '', '#');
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
      fetchPortalNews('All', query, false);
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
    : selectedCategory === 'All'
      ? 'Latest News'
      : `${selectedCategory} News`;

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
              const normalized =
                cat === 'India' || cat === 'World' || cat === 'AI & Tech' || cat === 'Business'
                  ? cat
                  : 'Home';
              handleSelectTab(normalized as NavTabId);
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
                topStories={topStories}
                onSelectArticle={handleOpenArticle}
              />
            )}

            <NewsFeedSection
              title={feedTitle}
              articles={feedArticles}
              selectedCategory={selectedCategory}
              onSelectCategory={handleSelectFilterCategory}
              sortOrder="latest"
              onSelectArticle={handleOpenArticle}
              isLoading={isLoading}
              searchQuery={appliedSearch}
              onClearSearch={handleClearSearch}
              onRefresh={() => fetchPortalNews(selectedCategory, appliedSearch, true)}
            />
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
