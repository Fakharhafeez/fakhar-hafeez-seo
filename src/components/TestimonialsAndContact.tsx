import React, { useState } from 'react';
import {
  Mail,
  Download,
  ExternalLink,
  Copy,
  Check,
  MessageSquare,
  Send,
  FileCode2,
  X,
  AlertCircle,
} from 'lucide-react';
import {
  siteConfig,
  socialLinksData,
  testimonialsData,
} from '../data/portfolioData';

interface TestimonialsAndContactProps {
  onNavigate: (path: string, sectionId?: string) => void;
}

export const TestimonialsAndContact: React.FC<TestimonialsAndContactProps> = ({
  onNavigate,
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [formFeedback, setFormFeedback] = useState<string | null>(null);
  const [showContentGuide, setShowContentGuide] = useState(false);

  const linkedInItem = socialLinksData.find((s) => s.id === 'social-linkedin');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setFormFeedback('Please fill in your name, email address, and message.');
      return;
    }

    const subject = encodeURIComponent(
      formState.subject.trim() || `Portfolio Inquiry from ${formState.name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${formState.name.trim()}\nEmail: ${formState.email.trim()}\n\nMessage:\n${formState.message.trim()}`
    );

    setFormFeedback(
      'Opening your default email client with this inquiry pre-filled (no backend server is configured).'
    );
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      {/* SECTION 14 — TESTIMONIALS (PLACEHOLDER ONLY) */}
      <section
        id="testimonials"
        className="py-16 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/80"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#4D7CFE]">
                11. Endorsements &amp; Testimonials
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-[#F8FAFC]">
                Client &amp; Team Recommendations
              </h2>
              <p className="text-sm text-slate-600 dark:text-[#A4AEC0]">
                Structured testimonial slots ready for verified feedback. No fabricated endorsements or quotes are published here.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonialsData.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white/70 dark:bg-[#11182B]/70 p-6 flex flex-col justify-between gap-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-amber-600 dark:text-amber-400 font-medium">
                    <span>{item.isPlaceholder ? 'Editable Placeholder' : 'Verified'}</span>
                    <AlertCircle className="w-3.5 h-3.5" />
                  </div>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-[#A4AEC0] italic">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800 space-y-1">
                  <p className="font-display text-sm font-bold text-slate-900 dark:text-[#F8FAFC]">
                    {item.authorName}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-[#A4AEC0]">
                    {item.authorRole} · {item.company}
                  </p>
                  <p className="text-[11px] text-slate-400 dark:text-slate-500 pt-1">
                    {item.publishStatusNote}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 15 — SOCIAL LINKS */}
      <section
        id="social-links"
        className="py-16 sm:py-20 border-b border-slate-200/80 dark:border-slate-800/80 bg-slate-100/50 dark:bg-[#0D1326]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#4D7CFE]">
              12. Social Profiles
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-[#F8FAFC]">
              Professional Networks
            </h2>
            <p className="text-sm text-slate-600 dark:text-[#A4AEC0]">
              Configure your exact LinkedIn, GitHub, Instagram, and Facebook URLs inside{' '}
              <code className="font-mono-tabular text-xs">src/data/portfolioData.ts</code>.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {socialLinksData.map((link) =>
              link.url ? (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] p-5 flex items-center justify-between gap-3 hover:border-[#4D7CFE] transition-colors"
                >
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold text-slate-950 dark:text-[#F8FAFC]">
                      {link.platform}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-[#A4AEC0] truncate mt-0.5">
                      {link.handleOrLabel}
                    </p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[#4D7CFE] shrink-0" />
                </a>
              ) : (
                <div
                  key={link.id}
                  className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-white/60 dark:bg-[#11182B]/60 p-5 space-y-1"
                >
                  <p className="font-display text-sm font-bold text-slate-900 dark:text-[#F8FAFC]">
                    {link.platform}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-[#A4AEC0]">
                    {link.placeholderNote}
                  </p>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* SECTION 16 — CONTACT */}
      <section id="contact" className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Info & Direct CTAs */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold tracking-wider uppercase text-[#4D7CFE]">
                  13. Contact
                </p>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-950 dark:text-[#F8FAFC] text-balance">
                  Let&apos;s Grow Your Organic Visibility &amp; Web Presence
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-[#A4AEC0]">
                  Available to discuss SEO leadership roles, technical audits, AEO/GEO strategy, WordPress website structure, and multi-brand digital marketing coordination.
                </p>
              </div>

              {/* Direct Email Card */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] p-5 space-y-3">
                <p className="text-xs font-medium text-slate-500 dark:text-[#A4AEC0]">
                  Direct Email
                </p>
                <div className="flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="font-display text-sm sm:text-base font-semibold text-slate-950 dark:text-[#F8FAFC] hover:text-[#4D7CFE] truncate"
                  >
                    {siteConfig.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-[#4D7CFE] inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="text-xs text-slate-500 dark:text-[#A4AEC0]">
                  Location: {siteConfig.location}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#4D7CFE] hover:bg-[#3B66F5] text-white text-sm font-semibold transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Email Me</span>
                </a>

                <a
                  href={siteConfig.cvPdfPath}
                  download={siteConfig.cvFileName}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#11182B] text-slate-900 dark:text-[#F8FAFC] hover:border-[#4D7CFE] text-sm font-semibold transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Download CV</span>
                </a>

                {linkedInItem?.url && (
                  <a
                    href={linkedInItem.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#11182B] text-slate-900 dark:text-[#F8FAFC] hover:border-[#4D7CFE] text-sm font-semibold transition-colors"
                  >
                    <span>LinkedIn</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}

                {siteConfig.whatsappPublicNumber ? (
                  <a
                    href={`https://wa.me/${siteConfig.whatsappPublicNumber.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#11182B] text-slate-900 dark:text-[#F8FAFC] hover:border-[#39C6D8] text-sm font-semibold transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 text-[#39C6D8]" />
                    <span>WhatsApp</span>
                  </a>
                ) : (
                  <div className="w-full text-xs text-slate-500 dark:text-[#A4AEC0] pt-1">
                    WhatsApp CTA hidden until a public contact number is confirmed in{' '}
                    <code className="font-mono-tabular">siteConfig.whatsappPublicNumber</code>.
                  </div>
                )}
              </div>
            </div>

            {/* Right Contact Form (Honest mailto fallback) */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleContactSubmit}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] p-6 sm:p-8 space-y-5"
              >
                <div className="space-y-1">
                  <h3 className="font-display text-lg font-bold text-slate-950 dark:text-[#F8FAFC]">
                    Send an Inquiry
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-[#A4AEC0]">
                    This static portfolio uses a direct mailto handoff to{' '}
                    <span className="font-medium text-slate-700 dark:text-slate-300">
                      {siteConfig.email}
                    </span>{' '}
                    (no server-side form endpoint is attached).
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder="Full name"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0B1020] text-sm text-slate-900 dark:text-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#4D7CFE]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="you@company.com"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0B1020] text-sm text-slate-900 dark:text-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#4D7CFE]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Subject / Project Scope
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={formState.subject}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, subject: e.target.value }))
                    }
                    placeholder="SEO Strategy, Website Audit, Digital Marketing..."
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0B1020] text-sm text-slate-900 dark:text-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#4D7CFE]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={formState.message}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder="Share your website URL, goals, or role details..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0B1020] text-sm text-slate-900 dark:text-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#4D7CFE]"
                  />
                </div>

                {formFeedback && (
                  <p className="text-xs font-medium text-[#4D7CFE]">{formFeedback}</p>
                )}

                <button
                  type="submit"
                  className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#4D7CFE] hover:bg-[#3B66F5] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Compose Email Inquiry</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Editorial Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#080C18] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="font-display text-sm font-bold text-slate-950 dark:text-[#F8FAFC]">
              {siteConfig.brandName}
            </p>
            <p className="text-xs text-slate-500 dark:text-[#A4AEC0]">
              SEO Strategist · Web Developer · Digital Marketing Professional
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-600 dark:text-[#A4AEC0]">
            <a
              href="/#about"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/', 'about');
              }}
              className="hover:text-[#4D7CFE]"
            >
              About
            </a>
            <a
              href="/#projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/', 'projects');
              }}
              className="hover:text-[#4D7CFE]"
            >
              Projects
            </a>
            <a
              href="/#case-studies"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/', 'case-studies');
              }}
              className="hover:text-[#4D7CFE]"
            >
              Case Studies
            </a>
            <a
              href="/#social-media"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/', 'social-media');
              }}
              className="hover:text-[#4D7CFE]"
            >
              Social Media
            </a>
            <button
              type="button"
              onClick={() => setShowContentGuide(true)}
              className="inline-flex items-center gap-1.5 text-[#4D7CFE] hover:underline font-medium cursor-pointer"
            >
              <FileCode2 className="w-3.5 h-3.5" />
              <span>Content Update Guide</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Content Update Guide Modal (Zero database/auth required) */}
      {showContentGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="content-guide-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
          onClick={() => setShowContentGuide(false)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] p-6 sm:p-8 space-y-5 max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-3 border-b border-slate-200 dark:border-slate-800">
              <div>
                <h3
                  id="content-guide-title"
                  className="font-display text-xl font-bold text-slate-950 dark:text-[#F8FAFC]"
                >
                  Easy Portfolio Content Management
                </h3>
                <p className="text-xs text-slate-500 dark:text-[#A4AEC0] mt-0.5">
                  All portfolio sections read from one central TypeScript configuration file.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowContentGuide(false)}
                aria-label="Close guide"
                className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 hover:text-slate-950 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4 text-xs sm:text-sm text-slate-600 dark:text-[#A4AEC0]">
              <p>
                Open <code className="font-mono-tabular text-[#4D7CFE]">src/data/portfolioData.ts</code> to update any content in seconds without editing UI components:
              </p>
              <ul className="space-y-2 list-disc pl-5">
                <li>
                  <strong className="text-slate-900 dark:text-[#F8FAFC]">Portrait &amp; CV PDF:</strong> Update{' '}
                  <code className="font-mono-tabular">siteConfig.portraitImageUrl</code> or{' '}
                  <code className="font-mono-tabular">siteConfig.cvPdfPath</code>.
                </li>
                <li>
                  <strong className="text-slate-900 dark:text-[#F8FAFC]">Projects &amp; Website URLs:</strong> Edit or append items in{' '}
                  <code className="font-mono-tabular">projectsData</code>.
                </li>
                <li>
                  <strong className="text-slate-900 dark:text-[#F8FAFC]">Case Studies &amp; GSC/GA4 Proof:</strong> Update{' '}
                  <code className="font-mono-tabular">caseStudiesData</code> with verified metrics and screenshot paths.
                </li>
                <li>
                  <strong className="text-slate-900 dark:text-[#F8FAFC]">Social Brands &amp; 1080×1080 Posts:</strong> Add profile URLs, logos, and post images inside{' '}
                  <code className="font-mono-tabular">socialBrandsData</code> and{' '}
                  <code className="font-mono-tabular">socialPostsData</code>.
                </li>
                <li>
                  <strong className="text-slate-900 dark:text-[#F8FAFC]">Experience Dates &amp; Testimonials:</strong> Resolve CV date verification notes in{' '}
                  <code className="font-mono-tabular">experienceData</code> and replace placeholder entries in{' '}
                  <code className="font-mono-tabular">testimonialsData</code>.
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
