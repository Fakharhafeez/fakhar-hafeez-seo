import React, { useState } from 'react';
import {
  ArrowUp,
  Check,
  Copy,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  MessageSquare,
  Send,
} from 'lucide-react';
import { siteConfig, socialLinksData } from '../data/portfolioData';

interface ContactSectionProps {
  onNavigate: (path: string, sectionId?: string) => void;
}

const INQUIRY_TOPICS = [
  'SEO Team Leadership',
  'Technical SEO Audit',
  'Organic Growth & Content Strategy',
  'AEO / GEO Strategy',
  'Website Development',
  'Social Media Management',
] as const;

export const ContactSection: React.FC<ContactSectionProps> = ({ onNavigate }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedInquiry, setCopiedInquiry] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [formFeedback, setFormFeedback] = useState<{
    type: 'error' | 'info';
    text: string;
  } | null>(null);

  const linkedInItem = socialLinksData.find((s) => s.id === 'social-linkedin');
  const configuredSocials = socialLinksData.filter((s) => Boolean(s.url));

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  const buildInquirySummary = () => {
    const subjectLine =
      formState.subject.trim() ||
      `SEO & Portfolio Inquiry from ${formState.name.trim() || 'Visitor'}`;
    return `To: ${siteConfig.email}\nSubject: ${subjectLine}\nName: ${formState.name.trim()}\nEmail: ${formState.email.trim()}\n\nMessage:\n${formState.message.trim()}`;
  };

  const validateInquiry = (): boolean => {
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setFormFeedback({
        type: 'error',
        text: 'Please fill in your name, email address, and message.',
      });
      return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim())) {
      setFormFeedback({
        type: 'error',
        text: 'Please enter a valid email address.',
      });
      return false;
    }

    return true;
  };

  const handleCopyInquiry = async () => {
    if (!validateInquiry()) return;

    try {
      await navigator.clipboard.writeText(buildInquirySummary());
      setCopiedInquiry(true);
      setFormFeedback({
        type: 'info',
        text: `Inquiry details copied to clipboard. Paste into your email client addressed to ${siteConfig.email}.`,
      });
      setTimeout(() => setCopiedInquiry(false), 2500);
    } catch {
      setFormFeedback({
        type: 'error',
        text: `Clipboard access was blocked. Please email ${siteConfig.email} directly.`,
      });
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateInquiry()) return;

    const subject = encodeURIComponent(
      formState.subject.trim() || `SEO & Portfolio Inquiry from ${formState.name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${formState.name.trim()}\nEmail: ${formState.email.trim()}\n\nMessage:\n${formState.message.trim()}`
    );

    setFormFeedback({
      type: 'info',
      text: 'Opening your default email client with your message pre-filled. If no mail app opens, use "Copy Inquiry Text" below.',
    });
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  };

  const handleSelectTopic = (topic: string) => {
    setFormState((prev) => ({
      ...prev,
      subject: prev.subject === topic ? '' : topic,
    }));
  };

  return (
    <>
      <section
        id="contact"
        className="py-16 sm:py-24 bg-slate-100/40 dark:bg-[#0D1326]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Column: Direct Channels & Professional Networks */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold tracking-wider uppercase text-[#4D7CFE]">
                  Let&apos;s Connect
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-[#F8FAFC] text-balance">
                  Discuss SEO Strategy, Technical Audits &amp; Organic Growth
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-[#A4AEC0]">
                  Open to SEO Team Lead roles, technical SEO engagements, AEO/GEO search strategy, WordPress site structure optimization, and digital marketing coordination.
                </p>
              </div>

              {siteConfig.availabilityStatus.showIndicator && (
                <div className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/[0.08] px-3.5 py-2 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" aria-hidden="true" />
                  <span>{siteConfig.availabilityStatus.label}</span>
                </div>
              )}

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
                <p className="text-xs text-slate-500 dark:text-[#A4AEC0] inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#4D7CFE] shrink-0" />
                  <span>{siteConfig.location}</span>
                </p>
              </div>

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

                {siteConfig.whatsappPublicNumber && (
                  <a
                    href={`https://wa.me/${siteConfig.whatsappPublicNumber.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#11182B] text-slate-900 dark:text-[#F8FAFC] hover:border-[#39C6D8] text-sm font-semibold transition-colors"
                  >
                    <MessageSquare className="w-4 h-4 text-[#39C6D8]" />
                    <span>WhatsApp</span>
                  </a>
                )}
              </div>

              {/* Professional Social Networks */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Professional Profiles
                </p>

                {configuredSocials.length > 0 ? (
                  <div className="grid grid-cols-2 gap-2.5">
                    {configuredSocials.map((link) => (
                      <a
                        key={link.id}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:border-[#4D7CFE] hover:text-[#4D7CFE] transition-colors"
                      >
                        <span className="truncate">{link.platform}</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                      </a>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2.5">
                    {socialLinksData.map((link) => (
                      <div
                        key={link.id}
                        title={link.placeholderNote}
                        className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-white/60 dark:bg-[#11182B]/60 px-3.5 py-2.5 space-y-0.5"
                      >
                        <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                          {link.platform}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-[#A4AEC0] truncate">
                          URL pending in portfolioData.ts
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Inquiry Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleContactSubmit}
                noValidate
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] p-6 sm:p-8 space-y-5"
              >
                <div className="space-y-1">
                  <h3 className="font-display text-lg font-bold text-slate-950 dark:text-[#F8FAFC]">
                    Send a Direct Message
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-[#A4AEC0]">
                    Opens your email client pre-addressed to{' '}
                    <span className="font-medium text-slate-700 dark:text-slate-300">
                      {siteConfig.email}
                    </span>
                    , or copy the formatted message directly.
                  </p>
                </div>

                {/* Quick Scope Selectors */}
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    Quick Topic Selection (Optional)
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {INQUIRY_TOPICS.map((topic) => {
                      const isSelected = formState.subject === topic;
                      return (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => handleSelectTopic(topic)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-[#4D7CFE] text-white'
                              : 'border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0B1020] text-slate-600 dark:text-[#A4AEC0] hover:border-[#4D7CFE] hover:text-slate-950 dark:hover:text-white'
                          }`}
                        >
                          {topic}
                        </button>
                      );
                    })}
                  </div>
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
                    Subject / Scope
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={formState.subject}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, subject: e.target.value }))
                    }
                    placeholder="SEO Strategy, Technical Audit, Healthcare SEO..."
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
                    placeholder="Share your website URL, organic growth goals, or role details..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0B1020] text-sm text-slate-900 dark:text-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#4D7CFE]"
                  />
                </div>

                {formFeedback && (
                  <p
                    role="status"
                    aria-live="polite"
                    className={`text-xs font-medium ${
                      formFeedback.type === 'error'
                        ? 'text-amber-600 dark:text-amber-400'
                        : 'text-[#4D7CFE]'
                    }`}
                  >
                    {formFeedback.text}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#4D7CFE] hover:bg-[#3B66F5] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Compose Email Inquiry</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyInquiry}
                    className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#0B1020] hover:border-[#4D7CFE] text-slate-800 dark:text-slate-200 text-sm font-medium transition-colors cursor-pointer"
                  >
                    {copiedInquiry ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-500" />
                        <span>Inquiry Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copy Inquiry Text</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Editorial Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#080C18] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1">
              <p className="font-display text-sm font-bold text-slate-950 dark:text-[#F8FAFC]">
                {siteConfig.brandName}
              </p>
              <p className="text-xs text-slate-500 dark:text-[#A4AEC0]">
                SEO Strategist &amp; Organic Growth Specialist · Web Development · Social Media
              </p>
            </div>

            <nav
              aria-label="Footer Navigation"
              className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-600 dark:text-[#A4AEC0]"
            >
              {[
                { label: 'SEO Expertise', sectionId: 'seo-expertise' },
                { label: 'SEO Work', sectionId: 'seo-projects' },
                { label: 'Web Development', sectionId: 'web-development' },
                { label: 'Social Media', sectionId: 'social-media' },
                { label: 'Experience', sectionId: 'experience' },
                { label: 'Education & Skills', sectionId: 'education-skills' },
                { label: 'Contact', sectionId: 'contact' },
              ].map((item) => (
                <a
                  key={item.sectionId}
                  href={`/#${item.sectionId}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/', item.sectionId);
                  }}
                  className="hover:text-[#4D7CFE] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="pt-5 border-t border-slate-100 dark:border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500 dark:text-[#A4AEC0]">
            <p>
              &copy; {new Date().getFullYear()} {siteConfig.fullName}. {siteConfig.location}.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/', 'home')}
              className="inline-flex items-center gap-1.5 font-medium text-slate-600 dark:text-[#A4AEC0] hover:text-[#4D7CFE] transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </footer>
    </>
  );
};
