import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Mail, MapPin } from 'lucide-react';
import { StaticPageId } from '../../types/news';

interface StaticEditorialPageProps {
  pageId: StaticPageId;
  onBack: () => void;
  onNavigatePage: (page: StaticPageId) => void;
}

const CONTACT_EMAIL = 'pathimoram@gmail.com';

const PAGE_TITLES: Record<StaticPageId, string> = {
  about: 'About Us',
  contact: 'Contact Us',
  privacy: 'Privacy Policy',
  terms: 'Terms of Use & Editorial Policy',
  'editorial-policy': 'Terms of Use & Editorial Policy',
};

const SIDEBAR_ITEMS: Array<{ id: StaticPageId; label: string }> = [
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Contact Us' },
  { id: 'privacy', label: 'Privacy Policy' },
  { id: 'terms', label: 'Terms of Use & Editorial Policy' },
];

export const StaticEditorialPage: React.FC<StaticEditorialPageProps> = ({
  pageId,
  onBack,
  onNavigatePage,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Editorial Inquiry / Tip');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [formError, setFormError] = useState('');

  const activeNavId: StaticPageId = pageId === 'editorial-policy' ? 'terms' : pageId;

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (trimmedMessage.length < 10) {
      setFormError('Please enter a message of at least 10 characters.');
      return;
    }

    setFormError('');
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          subject: topic,
          message: trimmedMessage,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setFormError(
          data.error ||
            `Unable to send right now. Please email ${CONTACT_EMAIL} directly.`
        );
        return;
      }
      setSubmittedRef(data.referenceId || 'received');
    } catch {
      setFormError(
        `Network error submitting the form. Please email ${CONTACT_EMAIL} directly.`
      );
    } finally {
      setIsSubmitting(false);
    }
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
            {SIDEBAR_ITEMS.map((item) => {
              const active = item.id === activeNavId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSubmittedRef(null);
                    setFormError('');
                    onNavigatePage(item.id);
                  }}
                  className={`px-3 py-2 text-left text-sm rounded-sm whitespace-nowrap md:whitespace-normal transition-colors cursor-pointer ${
                    active
                      ? 'font-semibold text-red-700 dark:text-red-500 bg-neutral-100 dark:bg-[#131922]'
                      : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <div className="md:col-span-9 max-w-2xl">
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950 dark:text-white headline-balance">
            {PAGE_TITLES[pageId]}
          </h1>
          <p className="mt-2 text-xs font-mono-meta text-neutral-500 dark:text-neutral-400">
            Last updated: December 2026 · WANTIVA NEWS (en.wantiva.in)
          </p>

          <div className="mt-8 space-y-6 text-[15px] leading-[1.8] text-neutral-700 dark:text-neutral-300">
            {activeNavId === 'about' && (
              <>
                <p>
                  <strong className="text-neutral-950 dark:text-white">WANTIVA NEWS</strong>{' '}
                  (en.wantiva.in) is an independent English digital news portal covering India,
                  World, AI &amp; Tech, and Business, operated from{' '}
                  <strong className="text-neutral-950 dark:text-white">Hyderabad, India</strong>.
                </p>
                <p>
                  Built for international and English-speaking readers who value clarity, factual
                  accuracy, and restraint over sensationalism, our editorial team monitors verified
                  international news wires, public policy documents, and market disclosures to
                  deliver concise, readable journalism.
                </p>

                <h2 className="pt-2 font-editorial text-2xl font-bold text-neutral-950 dark:text-white">
                  What We Cover
                </h2>
                <ul className="space-y-2 list-disc pl-5">
                  <li>
                    <strong>India:</strong> National policy, governance, infrastructure, trade,
                    and economic developments across India.
                  </li>
                  <li>
                    <strong>World:</strong> Geopolitics, multilateral diplomacy, energy security,
                    and global affairs.
                  </li>
                  <li>
                    <strong>AI &amp; Tech:</strong> Artificial intelligence research, cloud and
                    compute infrastructure, semiconductors, and technology policy.
                  </li>
                  <li>
                    <strong>Business:</strong> Central bank decisions, global equities, trade
                    corridors, corporate earnings, and macroeconomics.
                  </li>
                </ul>

                <h2 className="pt-2 font-editorial text-2xl font-bold text-neutral-950 dark:text-white">
                  Operations &amp; Editorial Contact
                </h2>
                <p>
                  WANTIVA NEWS is independently edited and managed from Hyderabad, Telangana,
                  India. For editorial inquiries, feedback, or corrections, reach us at{' '}
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-red-700 dark:text-red-500 underline"
                  >
                    {CONTACT_EMAIL}
                  </a>{' '}
                  or visit our{' '}
                  <button
                    type="button"
                    onClick={() => onNavigatePage('contact')}
                    className="text-red-700 dark:text-red-500 underline cursor-pointer"
                  >
                    Contact Us
                  </button>{' '}
                  page.
                </p>
              </>
            )}

            {activeNavId === 'contact' && (
              <>
                <p>
                  For editorial inquiries, news tips, factual corrections, advertising requests,
                  or general feedback regarding WANTIVA NEWS (en.wantiva.in), please reach out
                  using the details or message form below.
                </p>

                <div className="py-5 border-y border-neutral-200 dark:border-neutral-800 space-y-3 text-sm">
                  <div className="flex items-start gap-3">
                    <Mail className="h-4 w-4 mt-0.5 text-red-700 dark:text-red-500 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                        Editorial &amp; Inquiries
                      </div>
                      <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        className="font-semibold text-neutral-950 dark:text-white hover:text-red-700 dark:hover:text-red-400 transition-colors"
                      >
                        {CONTACT_EMAIL}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="h-4 w-4 mt-0.5 text-red-700 dark:text-red-500 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                        Location
                      </div>
                      <div className="font-semibold text-neutral-950 dark:text-white">
                        Hyderabad, Telangana, India
                      </div>
                    </div>
                  </div>
                </div>

                {submittedRef ? (
                  <div className="p-5 rounded-md border border-emerald-200 dark:border-emerald-900 bg-emerald-50 dark:bg-emerald-950/30 text-neutral-900 dark:text-neutral-100 space-y-2">
                    <div className="flex items-center gap-2 font-semibold text-emerald-800 dark:text-emerald-400">
                      <CheckCircle2 className="h-5 w-5" />
                      <span>Message received</span>
                    </div>
                    <p className="text-sm text-neutral-700 dark:text-neutral-300">
                      Thank you, {name}. Your message has been logged for our editorial desk
                      (Reference: <span className="font-mono-meta">{submittedRef}</span>).
                    </p>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400">
                      For urgent corrections or direct correspondence, you can also send this note
                      via email to{' '}
                      <a
                        href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(topic)}&body=${encodeURIComponent(`${message}\n\n— ${name} (${email})`)}`}
                        className="text-red-700 dark:text-red-500 underline"
                      >
                        {CONTACT_EMAIL}
                      </a>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedRef(null);
                        setName('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="pt-1 text-xs font-semibold text-red-700 dark:text-red-500 hover:underline cursor-pointer"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4 pt-2" noValidate>
                    {formError && (
                      <p
                        role="alert"
                        className="text-xs font-medium text-red-700 dark:text-red-400"
                      >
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
                          required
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
                          required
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
                        <option>Editorial Inquiry / Tip</option>
                        <option>Correction Request</option>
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
                        placeholder="Write your message for the WANTIVA NEWS desk..."
                        required
                        className="w-full p-3 text-sm rounded-md border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#131922] text-neutral-900 dark:text-neutral-100 focus:border-red-700 dark:focus:border-red-500 focus:outline-none resize-y"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-5 py-2.5 text-sm font-semibold rounded-md bg-neutral-950 dark:bg-white text-white dark:text-neutral-950 hover:opacity-90 disabled:opacity-60 transition-opacity cursor-pointer"
                    >
                      {isSubmitting ? 'Sending...' : 'Send message'}
                    </button>
                  </form>
                )}
              </>
            )}

            {activeNavId === 'privacy' && (
              <>
                <p>
                  This Privacy Policy describes how WANTIVA NEWS (en.wantiva.in), operated from
                  Hyderabad, Telangana, India, collects, uses, and protects information when you
                  access our website.
                </p>

                <h2 className="pt-2 font-editorial text-2xl font-bold text-neutral-950 dark:text-white">
                  Information We Collect
                </h2>
                <p>
                  We collect only limited information necessary to operate the site reliably:
                  local display preferences (such as your chosen Light or Dark editorial theme),
                  standard anonymized server logs (browser type, referring page, and timestamps),
                  and contact details you voluntarily submit through our Contact Us form.
                </p>

                <h2 className="pt-2 font-editorial text-2xl font-bold text-neutral-950 dark:text-white">
                  Cookies &amp; Analytics
                </h2>
                <p>
                  Cookies are small text files stored on your browser to remember preferences,
                  understand aggregate readership patterns, and support site performance. We may
                  use privacy-respecting analytics tools to measure page visits, section
                  engagement, and technical errors in aggregate form. You may manage or disable
                  cookies at any time through your browser settings.
                </p>

                <h2 className="pt-2 font-editorial text-2xl font-bold text-neutral-950 dark:text-white">
                  Third-Party Advertising Partners (Google AdSense)
                </h2>
                <p>
                  Third-party vendors, including Google, use cookies to serve ads based on your
                  prior visits to en.wantiva.in or other websites. Google’s use of advertising
                  cookies enables it and its partners to display relevant advertisements based on
                  your browsing history across sites.
                </p>
                <p>
                  You can opt out of personalized advertising by visiting{' '}
                  <a
                    href="https://www.google.com/settings/ads"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-red-700 dark:text-red-500 underline"
                  >
                    Google Ads Settings
                  </a>{' '}
                  or by visiting{' '}
                  <a
                    href="https://www.aboutads.info/choices/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-red-700 dark:text-red-500 underline"
                  >
                    www.aboutads.info
                  </a>{' '}
                  to manage third-party advertising cookies.
                </p>

                <h2 className="pt-2 font-editorial text-2xl font-bold text-neutral-950 dark:text-white">
                  User Privacy Rights
                </h2>
                <p>
                  Depending on your jurisdiction, you may have the right to request access to,
                  correction of, or deletion of personal information you have submitted to us, or
                  to object to certain processing activities. To exercise your privacy rights,
                  email{' '}
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-red-700 dark:text-red-500 underline"
                  >
                    {CONTACT_EMAIL}
                  </a>
                  .
                </p>

                <h2 className="pt-2 font-editorial text-2xl font-bold text-neutral-950 dark:text-white">
                  External Links
                </h2>
                <p>
                  Our articles may link to original attributed news publishers or public source
                  documents. WANTIVA NEWS is not responsible for the privacy practices or content
                  of external websites.
                </p>
              </>
            )}

            {activeNavId === 'terms' && (
              <>
                <p>
                  By accessing or reading WANTIVA NEWS (en.wantiva.in), you agree to these Terms
                  of Use and acknowledge our Editorial Policy outlined below.
                </p>

                <h2 className="pt-2 font-editorial text-2xl font-bold text-neutral-950 dark:text-white">
                  Editorial Standards
                </h2>
                <p>
                  Our newsroom prioritizes clarity, fairness, independence, and restraint. We
                  cover India, World, AI &amp; Tech, and Business news without clickbait,
                  sensationalism, or undisclosed commercial influence. Advertising served through
                  third-party networks such as Google AdSense is strictly separated from
                  editorial judgment and story selection.
                </p>

                <h2 className="pt-2 font-editorial text-2xl font-bold text-neutral-950 dark:text-white">
                  Fact-Checking &amp; Corrections Commitment
                </h2>
                <p>
                  Reports published on WANTIVA NEWS are attributed to credible primary sources,
                  official releases, public filings, or established news wires. We verify
                  timestamps and source attribution before publication. If a factual error is
                  identified after publication, we review and correct it promptly—readers may
                  flag inaccuracies via{' '}
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-red-700 dark:text-red-500 underline"
                  >
                    {CONTACT_EMAIL}
                  </a>
                  .
                </p>

                <h2 className="pt-2 font-editorial text-2xl font-bold text-neutral-950 dark:text-white">
                  Content Usage Terms
                </h2>
                <p>
                  All headlines, editorial summaries, layouts, and original reporting on
                  en.wantiva.in are provided for personal, non-commercial informational reading.
                  You may share links and brief excerpts with clear attribution to WANTIVA NEWS
                  (en.wantiva.in). Automated scraping, bulk republication, or commercial
                  redistribution without written permission is prohibited.
                </p>

                <h2 className="pt-2 font-editorial text-2xl font-bold text-neutral-950 dark:text-white">
                  Informational Disclaimer &amp; Governing Updates
                </h2>
                <p>
                  Business, economic, policy, and technology articles are published solely for
                  general information and do not constitute financial, investment, or legal
                  advice. We may update these Terms of Use &amp; Editorial Policy periodically;
                  continued use of en.wantiva.in indicates acceptance of the revised terms.
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
