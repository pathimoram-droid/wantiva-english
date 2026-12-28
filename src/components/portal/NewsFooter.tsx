import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { PortalCategory, StaticPageId } from '../../types/news';

interface NewsFooterProps {
  onSelectTab: (tab: PortalCategory) => void;
  onSelectStaticPage: (page: StaticPageId) => void;
}

const CONTACT_EMAIL = 'pathimoram@gmail.com';

const DESK_LINKS: PortalCategory[] = [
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

const POLICY_LINKS: Array<{ id: StaticPageId; label: string }> = [
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Contact Us' },
  { id: 'privacy', label: 'Privacy Policy' },
  { id: 'terms', label: 'Terms of Use & Editorial Policy' },
];

export const NewsFooter: React.FC<NewsFooterProps> = ({
  onSelectTab,
  onSelectStaticPage,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="mt-auto border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#0F141B] text-neutral-700 dark:text-neutral-300 transition-colors no-print">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-neutral-200 dark:border-neutral-800">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onSelectTab('Home')}
              className="text-left cursor-pointer"
            >
              <div className="font-editorial text-2xl font-bold tracking-tight text-neutral-950 dark:text-white">
                The <span className="text-red-700 dark:text-red-500">Wantiva</span>
              </div>
              <div className="mt-1 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                en.wantiva.in
              </div>
            </button>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
              Independent English digital news covering News, Sport, Business, Technology, Health,
              Culture, World, and India.
            </p>
            <div className="mt-4 flex items-center gap-2 text-sm">
              <Mail className="h-4 w-4 text-neutral-500 dark:text-neutral-400 shrink-0" />
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-medium text-neutral-900 dark:text-neutral-100 hover:text-red-700 dark:hover:text-red-400 transition-colors"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>

          {/* Sections Column */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-900 dark:text-neutral-100">
              Sections
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {DESK_LINKS.map((tab) => (
                <li key={tab}>
                  <button
                    type="button"
                    onClick={() => onSelectTab(tab)}
                    className="text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white transition-colors cursor-pointer"
                  >
                    {tab}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Standards & Legal Column */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-neutral-900 dark:text-neutral-100">
              About &amp; Policies
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {POLICY_LINKS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onSelectStaticPage(item.id)}
                    className="text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white transition-colors cursor-pointer text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-neutral-500 dark:text-neutral-400">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>© {new Date().getFullYear()} The Wantiva. All rights reserved.</span>
            <span aria-hidden="true">·</span>
            <span>en.wantiva.in</span>
            <span aria-hidden="true">·</span>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
            >
              {CONTACT_EMAIL}
            </a>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 font-semibold text-neutral-700 dark:text-neutral-300 hover:text-red-700 dark:hover:text-red-400 transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
