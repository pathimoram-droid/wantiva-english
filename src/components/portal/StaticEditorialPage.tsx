import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { StaticPageId } from '../../types/news';

interface StaticEditorialPageProps {
  pageId: StaticPageId;
  onBack: () => void;
  onNavigatePage: (page: StaticPageId) => void;
}

const PAGE_TITLES: Record<StaticPageId, string> = {
  about: 'About Us',
  'editorial-policy': 'Editorial Policy',
  contact: 'Contact',
  privacy: 'Privacy Policy',
  terms: 'Terms of Use',
};

const PAGE_LIST: StaticPageId[] = ['about', 'editorial-policy', 'contact', 'privacy', 'terms'];

export const StaticEditorialPage: React.FC<StaticEditorialPageProps> = ({
  pageId,
  onBack,
  onNavigatePage,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Editorial Tip / Correction');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState('');

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes('@') || !message.trim()) {
      setFormError('Please enter your name, a valid email address, and your message.');
      return;
    }
    setFormError('');
    setSubmitted(true);
  };

  return (
    <div className="bg-white dark:bg-[#0B0F14] transition-colors">
      <div className="border-b border-neutral-200 dark:border-neutral-800">
        <div className="mx-auto flex max-w-[1040px] items-center justify-between px-4 sm:px-6 lg:px-8 h-12">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-700 dark:text-neutral-300 hover:text-red-700 dark:hover:text-red-400 transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to headlines</span>
          </button>
          <span className="text-xs font-mono-meta text-neutral-500 dark:text-neutral-400">
            en.wantiva.in
          </span>
        </div>
      </div>

      <div className="mx-auto max-w-[1040px] px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-12 gap-10">
        {/* Sidebar Page Switcher */}
        <aside className="md:col-span-3">
          <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-500 dark:text-neutral-400 pb-3 border-b border-neutral-200 dark:border-neutral-800">
            Information
          </h2>
          <nav className="mt-3 flex md:flex-col gap-1 overflow-x-auto no-scrollbar">
            {PAGE_LIST.map((id) => {
              const active = id === pageId;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormError('');
                    onNavigatePage(id);
                  }}
                  className={`px-3 py-2 text-left text-sm rounded-sm whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'font-semibold text-red-700 dark:text-red-500 bg-neutral-100 dark:bg-[#131922]'
                      : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white'
                  }`}
                >
                  {PAGE_TITLES[id]}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <div className="md:col-span-9 max-w-2xl">
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950 dark:text-white">
            {PAGE_TITLES[pageId]}
          </h1>
          <p className="mt-2 text-xs font-mono-meta text-neutral-500 dark:text-neutral-400">
            Last updated: December 2026 · WANTIVA NEWS (en.wantiva.in)
          </p>

          <div className="mt-8 space-y-6 text-[15px] leading-[1.8] text-neutral-700 dark:text-neutral-300">
            {pageId === 'about' && (
              <>
                <p>
                  <strong className="text-neutral-950 dark:text-white">WANTIVA NEWS</strong>{' '}
                  (en.wantiva.in) is an independent, English-language digital news publication
                  focused on clear, authoritative coverage of World affairs, India, AI &amp;
                  Technology, and global Business markets.
                </p>
                <p>
                  Built for international and English-speaking readers who value precision over
                  noise, our editorial desks synthesize verified primary reporting, public policy
                  documents, market disclosures, and attributed international news wires into
                  concise, readable briefings.
                </p>
                <h2 className="pt-2 font-editorial text-2xl font-bold text-neutral-950 dark:text-white">
                  Our Core Desks
                </h2>
                <ul className="space-y-2 list-disc pl-5">
                  <li>
                    <strong>India:</strong> National policy, infrastructure, trade agreements, and
                    economic developments shaping the world’s largest democracy.
                  </li>
                  <li>
                    <strong>World:</strong> Geopolitics, multilateral diplomacy, energy security,
                    and cross-border developments.
                  </li>
                  <li>
                    <strong>AI &amp; Tech:</strong> Artificial intelligence research, cloud and
                    compute infrastructure, semiconductors, and technology governance.
                  </li>
                  <li>
                    <strong>Business:</strong> Central bank policy, global equities, trade lanes,
                    fintech, and corporate earnings.
                  </li>
                </ul>
              </>
            )}

            {pageId === 'editorial-policy' && (
              <>
                <p>
                  Trust is the foundation of journalism. Every report published on WANTIVA NEWS
                  follows clear standards of accuracy, attribution, impartiality, and prompt
                  correction.
                </p>
                <h2 className="pt-2 font-editorial text-2xl font-bold text-neutral-950 dark:text-white">
                  Accuracy &amp; Source Attribution
                </h2>
                <p>
                  We attribute statements, data points, and breaking dispatches clearly to named
                  institutions, public filings, or reputable news wire sources. Rumors, unverified
                  claims, and sensationalist clickbait are excluded from our main feed.
                </p>
                <h2 className="pt-2 font-editorial text-2xl font-bold text-neutral-950 dark:text-white">
                  Independence &amp; Advertising Separation
                </h2>
                <p>
                  Editorial coverage is strictly independent from commercial relationships and
                  programmatic advertising. Display advertisements served through partners such as
                  Google AdSense never influence story selection, headlines, or editorial analysis.
                </p>
                <h2 className="pt-2 font-editorial text-2xl font-bold text-neutral-950 dark:text-white">
                  Corrections &amp; Updates
                </h2>
                <p>
                  When factual errors are identified, we correct them promptly and transparently.
                  Readers who spot an inaccuracy may submit a correction request via our Contact
                  page.
                </p>
              </>
            )}

            {pageId === 'privacy' && (
              <>
                <p>
                  This Privacy Policy explains how WANTIVA NEWS (en.wantiva.in) collects, uses,
                  and safeguards information when you visit our website.
                </p>
                <h2 className="pt-2 font-editorial text-2xl font-bold text-neutral-950 dark:text-white">
                  Information We Collect
                </h2>
                <p>
                  We collect only minimal technical data required to deliver fast, reliable news
                  pages—such as browser preferences (including your light or dark editorial theme,
                  stored locally on your device) and standard anonymized server access logs.
                </p>
                <h2 className="pt-2 font-editorial text-2xl font-bold text-neutral-950 dark:text-white">
                  Cookies &amp; Third-Party Advertising (Google AdSense)
                </h2>
                <p>
                  Third-party vendors, including Google, may use cookies to serve ads based on a
                  user’s prior visits to this website or other websites. Google’s use of
                  advertising cookies enables it and its partners to serve ads to users based on
                  their visit to en.wantiva.in and other sites on the internet.
                </p>
                <p>
                  Users may opt out of personalized advertising by visiting{' '}
                  <a
                    href="https://www.google.com/settings/ads"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-red-700 dark:text-red-500 underline"
                  >
                    Google Ads Settings
                  </a>{' '}
                  or consulting industry opt-out tools.
                </p>
                <h2 className="pt-2 font-editorial text-2xl font-bold text-neutral-950 dark:text-white">
                  External Links
                </h2>
                <p>
                  Articles may link to original attributed news publishers or primary public
                  documents. We are not responsible for the privacy practices of external websites.
                </p>
              </>
            )}

            {pageId === 'terms' && (
              <>
                <p>
                  By accessing or reading WANTIVA NEWS (en.wantiva.in), you agree to abide by
                  these Terms of Use and all applicable laws and regulations.
                </p>
                <h2 className="pt-2 font-editorial text-2xl font-bold text-neutral-950 dark:text-white">
                  Use of Content
                </h2>
                <p>
                  Articles, headlines, summaries, and site design elements published on WANTIVA
                  NEWS are provided for personal, non-commercial informational reading. You may
                  share links and brief excerpts with clear attribution to en.wantiva.in.
                </p>
                <h2 className="pt-2 font-editorial text-2xl font-bold text-neutral-950 dark:text-white">
                  No Financial or Legal Advice
                </h2>
                <p>
                  Business, market, and policy reports are published strictly for informational
                  purposes and do not constitute investment, financial, or legal advice.
                </p>
                <h2 className="pt-2 font-editorial text-2xl font-bold text-neutral-950 dark:text-white">
                  Service Updates
                </h2>
                <p>
                  We reserve the right to update content, refine features, or revise these Terms
                  periodically. Continued use of en.wantiva.in signifies acceptance of updated
                  terms.
                </p>
              </>
            )}

            {pageId === 'contact' && (
              <>
                <p>
                  Reach the WANTIVA NEWS editorial desk for story tips, factual corrections,
                  syndication inquiries, or advertising requests.
                </p>
                <div className="py-4 border-y border-neutral-200 dark:border-neutral-800 text-sm space-y-1">
                  <p>
                    <strong>Editorial Desk:</strong> editorial@wantiva.in
                  </p>
                  <p>
                    <strong>Corrections &amp; Press:</strong> newsroom@wantiva.in
                  </p>
                  <p>
                    <strong>Website:</strong> https://en.wantiva.in
                  </p>
                </div>

                {submitted ? (
                  <div className="p-5 rounded-md border border-emerald-200 dark:border-emerald-900 bg-emerald-50 dark:bg-emerald-950/30 text-neutral-900 dark:text-neutral-100">
                    <div className="flex items-center gap-2 font-semibold text-emerald-800 dark:text-emerald-400">
                      <CheckCircle2 className="h-5 w-5" />
                      <span>Message noted for the newsroom</span>
                    </div>
                    <p className="mt-2 text-sm text-neutral-700 dark:text-neutral-300">
                      Thank you, {name}. You can also email us directly at{' '}
                      <strong>editorial@wantiva.in</strong> for urgent corrections.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="mt-4 text-xs font-semibold text-red-700 dark:text-red-500 hover:underline cursor-pointer"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4 pt-2" noValidate>
                    {formError && (
                      <p className="text-xs font-medium text-red-700 dark:text-red-400">
                        {formError}
                      </p>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5"
                        >
                          Full name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="w-full h-10 px-3 text-sm rounded-md border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#131922] text-neutral-900 dark:text-neutral-100 focus:border-red-700 dark:focus:border-red-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5"
                        >
                          Email address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full h-10 px-3 text-sm rounded-md border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#131922] text-neutral-900 dark:text-neutral-100 focus:border-red-700 dark:focus:border-red-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-topic"
                        className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5"
                      >
                        Subject
                      </label>
                      <select
                        id="contact-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="w-full h-10 px-3 text-sm rounded-md border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#131922] text-neutral-900 dark:text-neutral-100 focus:border-red-700 dark:focus:border-red-500 focus:outline-none"
                      >
                        <option>Editorial Tip / Correction</option>
                        <option>General Feedback</option>
                        <option>Advertising &amp; Partnerships</option>
                        <option>Privacy / Legal Inquiry</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Write your note for our editorial desk..."
                        className="w-full p-3 text-sm rounded-md border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#131922] text-neutral-900 dark:text-neutral-100 focus:border-red-700 dark:focus:border-red-500 focus:outline-none resize-y"
                      />
                    </div>

                    <button
                      type="submit"
                      className="px-5 py-2.5 text-sm font-semibold rounded-md bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 hover:opacity-90 transition-opacity cursor-pointer"
                    >
                      Submit message
                    </button>
                  </form>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
